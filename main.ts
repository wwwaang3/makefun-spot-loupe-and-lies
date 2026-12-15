// Loupe & Lies — make.fun entry hand-in script (Node 22+, standard library only).
// Copies game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (or /output) and builds
// a deterministic dossier.json via the unchanged vendored makefun-game library.

import {
  closeSync,
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  readSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stageStaticSubmissionTree(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true });
  cpSync(join(srcDir, 'game'), join(dstDir, 'game'), { recursive: true });
  mkdirSync(join(dstDir, 'screenshots'), { recursive: true });
  if (existsSync(join(srcDir, 'screenshots'))) {
    cpSync(join(srcDir, 'screenshots'), join(dstDir, 'screenshots'), { recursive: true });
  }
}

function collectDossierRefusals(dir: string, root: 'game' | 'app', caps: DossierCaps): string[] {
  const issues: string[] = [];
  const fmt = (n: number): string => n.toLocaleString('en-US');
  const readCap = (k: 'max_files' | 'max_bytes' | 'path_max_bytes'): number | undefined =>
    (caps as unknown as Record<string, number | undefined>)[`${root}_${k}`];
  const isDir = (p: string): boolean => {
    try {
      return lstatSync(p).isDirectory();
    } catch {
      return false;
    }
  };
  const readEntries = (p: string, label: string) => {
    try {
      return readdirSync(p, { withFileTypes: true });
    } catch {
      issues.push(`dossier: ${label} cannot be read`);
      return [];
    }
  };

  const treeDir = join(dir, root);
  const maxEntries = readCap('max_files') ?? Infinity;
  const maxBytes = readCap('max_bytes') ?? Infinity;
  const maxPathBytes = readCap('path_max_bytes') ?? GAME_PATH_MAX_BYTES;
  if (!isDir(treeDir)) {
    issues.push(`dossier: ${root}/ is missing or not a directory`);
  } else {
    const files: { path: string; bytes: number }[] = [];
    const dirs: string[] = [];
    const longPaths: string[] = [];
    let count = 0;
    const stack = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      const curPath = rel === '' ? treeDir : join(treeDir, rel);
      const curLabel = rel === '' ? `${root}/` : `${root}/${rel}/`;
      for (const entry of readEntries(curPath, curLabel)) {
        const relPath = rel === '' ? entry.name : `${rel}/${entry.name}`;
        const pBytes = Buffer.byteLength(relPath);
        if (pBytes > maxPathBytes) {
          longPaths.push(`dossier cap: ${root}/${relPath} is ${fmt(pBytes)} bytes (max ${fmt(maxPathBytes)})`);
        }
        count++;
        const st = lstatSync(join(treeDir, relPath));
        if (st.isDirectory()) {
          dirs.push(relPath);
          stack.push(relPath);
        } else if (st.isFile()) {
          files.push({ path: relPath, bytes: st.size });
        } else {
          issues.push(`dossier: ${root}/${relPath} is a symbolic link or special file`);
        }
      }
    }
    issues.push(...longPaths.slice(0, 5));
    if (count > maxEntries) issues.push(`dossier cap: ${root}/ has ${fmt(count)} entries (max ${fmt(maxEntries)})`);
    const totalBytes = files.reduce((acc, f) => acc + f.bytes, 0);
    if (totalBytes > maxBytes) issues.push(`dossier cap: ${root}/ total is ${fmt(totalBytes)} bytes (max ${fmt(maxBytes)})`);
    const idx = files.find((f) => f.path === 'index.html');
    if (dirs.includes('index.html')) issues.push(`dossier: ${root}/index.html is a directory`);
    else if (!idx) issues.push(`dossier: ${root}/index.html is missing`);
    else if (idx.bytes > INDEX_HTML_MAX_BYTES) issues.push(`dossier cap: ${root}/index.html is ${fmt(idx.bytes)} bytes`);
  }

  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDir(shotsDir)) {
    issues.push('dossier: screenshots/ directory is missing');
  } else {
    const names = readEntries(shotsDir, 'screenshots/')
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (names.length === 0) issues.push('dossier: screenshots/ contains no images');
    if (names.length > maxShots) issues.push(`dossier cap: screenshots/ has ${fmt(names.length)} files (max ${fmt(maxShots)})`);
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of names) {
      const p = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        issues.push(`dossier: screenshots/${name} has an invalid filename`);
      }
      const size = lstatSync(p).size;
      if (size > maxShotBytes) issues.push(`dossier cap: screenshots/${name} is ${fmt(size)} bytes (max ${fmt(maxShotBytes)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(p, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(pngSig) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        issues.push(`dossier: screenshots/${name} is neither PNG nor JPEG`);
      }
    }
  }
  return issues;
}

stageStaticSubmissionTree(repoRoot, outputDir);

try {
  const dossierBytes = buildDossier(outputDir, GATE_CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  const details = collectDossierRefusals(outputDir, 'game', GATE_CAPS);
  console.error(
    details.length === 0
      ? `main.ts: failed to write dossier.json: ${err.message}`
      : [`main.ts: buildDossier refused entry:`, ...details.map((d) => `  ${d}`), `(${err.message})`].join('\n'),
  );
  process.exitCode = 1;
}
