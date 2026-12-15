// Loupe & Lies — Catalogue of 12 Museum Diorama Rooms & 120 Semantic Differences
// Logical diorama art dimensions: 600 x 590 per panel (rendered at 2x supersampling).

export const ART_W = 600;
export const ART_H = 590;

export const SETS = [
{ id: 1, key: 'SET I', label: 'NOVICE GUILD', diffCount: 8, timeLimit: 120, color: '#6fd08c' },
{ id: 2, key: 'SET II', label: 'ARCHIVIST', diffCount: 10, timeLimit: 135, color: '#f0b85b' },
{ id: 3, key: 'SET III', label: 'MASTER FORGER', diffCount: 12, timeLimit: 150, color: '#e66c5c' },
];

export const MODES = [
{ id: 'campaign', key: '1', label: 'CAMPAIGN', desc: '12 curated cases across 3 tiers with star ratings' },
{ id: 'endless', key: '2', label: 'ENDLESS', desc: 'Escalating rooms with streak score carry-over' },
{ id: 'blitz', key: '3', label: 'BLITZ 60s', desc: '60s sprint: +4s per find, -5s per false tap' },
{ id: 'zen', key: '4', label: 'ZEN CURATOR', desc: 'Untimed inspection with unlimited lantern hints' },
];

export function hashSeed(seed, roomIndex, diffIndex) {
  let h = (seed ^ ((roomIndex + 1) * 0x9e3779b1) ^ ((diffIndex + 1) * 0x85ebca6b)) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d) >>> 0;
  h ^= h >>> 12;
  return h >>> 0;
}

export function resolveLieFlag(isForgery, seed, roomIndex, diffIndex) {
  if (seed === 1) return isForgery;
  return ((hashSeed(seed, roomIndex, diffIndex) & 1) === 1) ? !isForgery : isForgery;
}

const toDiffs = (rows) => rows.map(([id, x, y, r, title, badge, note, sector]) => ({ id, x, y, r, title, badge, note, sector }));

export const ROOM_CATALOGUE = [
{
  id: 'watchmaker', num: '01', title: "Watchmaker's Bench", subtitle: 'Guild Workshop · Geneva, 1894', setId: 1,
  diffs: toDiffs([
  ['wm_pocket', 300, 382, 28, 'Pocket Watch Hands', 'Watch 3:15', 'Hands set to 3:15 instead of 9:45', 'Center Velvet Pad'],
  ['wm_wallclock', 150, 122, 28, 'Regulator Numeral', 'Clock XII/IX', 'Top numeral altered from XII to IX', 'Upper-Left Wall'],
  ['wm_gear', 422, 360, 27, 'Escapement Jewel', 'Ruby Gear', 'Center jewel swapped ruby to sapphire', 'Right Brass Tray'],
  ['wm_drivers', 170, 468, 27, 'Missing Brass Screw', 'Screw Tray', 'Middle slot screw missing in tray', 'Lower-Left Bench'],
  ['wm_lamp', 468, 215, 28, "Banker's Lamp Tassel", 'Lamp Finial', 'Brass pull chain finial removed', 'Upper-Right Desk'],
  ['wm_scroll', 132, 326, 27, 'Blueprint Ring Count', 'Gear 3 vs 2', 'Schematic shows 2 gear rings not 3', 'Left Blueprint'],
  ['wm_oilcan', 492, 465, 26, 'Oil Can Spout & Band', 'Oil Spout', 'Spout tilted opposite with cobalt band', 'Lower-Right Bench'],
  ['wm_moth', 312, 162, 26, 'Window Sill Moth', 'Sill Moth', 'Monarch orange wing changed to pale teal', 'Arched Window Sill'],
]),
},
{
  id: 'conservatory', num: '02', title: 'Botanical Conservatory', subtitle: 'Iron & Glass Pavilion · Kew', setId: 1,
  diffs: toDiffs([
  ['bc_stained', 300, 106, 28, 'Apex Glass Diamond', 'Apex Glass', 'Rose diamond pane replaced by teal glass', 'Glasshouse Apex'],
  ['bc_orchid', 294, 312, 28, 'Orchid Bloom Petals', 'Orchid 5/6', 'Extra 6th petal and purple lip spot', 'Center Marble Table'],
  ['bc_can', 162, 412, 28, 'Brass Watering Rose', 'Water Rose', 'Spout rose head stripped to plain pipe', 'Lower-Left Tile'],
  ['bc_cage', 472, 158, 28, 'Finch & Cage Bell', 'Finch Bell', 'Finch faces opposite and brass bell gone', 'Upper-Right Arch'],
  ['bc_pot', 446, 448, 27, 'Terracotta Rim Band', 'Pot Trim', 'Chevron trim smoothed and sprout added', 'Lower-Right Floor'],
  ['bc_cloche', 174, 286, 27, 'Beetle Cloche Specimen', 'Scarab Gem', 'Emerald scarab swapped for amber beetle', 'Left Side Stand'],
  ['bc_sundial', 310, 486, 26, 'Sundial Plinth Glyph', 'Plinth IV', 'Carved Roman IV forged into VI', 'Center Plinth Base'],
  ['bc_fern', 108, 176, 27, 'Fern Ladybug Spot', 'Fern Bug', 'Golden beetle resting on frond tip removed', 'Upper-Left Ferns'],
]),
},
{
  id: 'patisserie', num: '03', title: 'Corner Patisserie', subtitle: 'Sunlit Boulevard · Lyon', setId: 1,
  diffs: toDiffs([
  ['cp_chalk', 130, 158, 28, 'Menu Chalkboard Price', 'Menu 4€/9€', 'Brioche price altered from 4€ to 9€', 'Upper-Left Wall'],
  ['cp_cake', 300, 272, 28, 'Tiered Cake Macaron', 'Cake Top', 'Top macaron & cherry garnish recolored', 'Center Counter'],
  ['cp_awning', 300, 74, 27, 'Awning Scallop Stripe', 'Awning Band', 'Center awning stripe order inverted', 'Top Canopy'],
  ['cp_cloche', 170, 344, 27, 'Croissant Dome Count', '3 Croissants', 'Only 2 croissants under cloche instead of 3', 'Left Display Case'],
  ['cp_espresso', 468, 302, 28, 'Espresso Gauge Dial', 'Gauge Dial', 'Pressure needle swung from 10 to 2', 'Right Counter'],
  ['cp_pans', 454, 128, 27, 'Copper Skillet Hook', 'Skillet Row', 'Middle hanging copper pan missing', 'Upper-Right Rack'],
  ['cp_teapot', 346, 452, 26, 'Porcelain Saucer Trim', 'Saucer Rim', 'Cobalt rim dots changed to solid gold band', 'Lower Marble Table'],
  ['cp_flour', 126, 492, 27, 'Flour Sack Crest', 'Flour Crest', 'Wheat sheaf emblem replaced with star', 'Lower-Left Floor'],
]),
},
{
  id: 'lighthouse', num: '04', title: 'Harbor Lighthouse', subtitle: 'Lantern Gallery · Brittany', setId: 1,
  diffs: toDiffs([
  ['hl_fresnel', 300, 144, 30, 'Fresnel Lens Rings', 'Lens Rings', 'Center bullseye prism ring count altered', 'Upper Lantern Room'],
  ['hl_flags', 472, 146, 27, 'Signal Pennant Flags', 'Signal Flag', 'Pennant triangle flipped and band solid', 'Right Sea Window'],
  ['hl_chart', 280, 392, 28, 'Nautical Compass Rose', 'Compass N', 'North pointer swapped crimson to cobalt', 'Center Chart Table'],
  ['hl_telegraph', 130, 332, 27, "Ship's Telegraph Dial", 'Telegraph', 'Brass order handle moved from Ahead to Stop', 'Left Pedestal'],
  ['hl_gull', 136, 158, 27, 'Parapet Seagull', 'Sill Gull', 'Gull turned opposite with dark wing bar', 'Left Window Ledge'],
  ['hl_rope', 486, 472, 27, 'Rope Coil Brass Shackle', 'Rope Pin', 'Iron shackle pin beside coil removed', 'Lower-Right Deck'],
  ['hl_barometer', 432, 294, 26, 'Wall Brass Barometer', 'Barometer', 'Indicator needle shifted to Storm sector', 'Right Stone Wall'],
  ['hl_lantern', 148, 486, 26, 'Storm Deck Lantern', 'Deck Lamp', 'Cage bar missing and glass tinted sea-green', 'Lower-Left Deck'],
]),
},
{
  id: 'diningcar', num: '05', title: 'Orient Dining Car', subtitle: 'Sleeper Express · Simplon Pass', setId: 2,
  diffs: toDiffs([
  ['od_sconce', 120, 162, 25, 'Art-Deco Sconce Rays', 'Sconce 5/7', 'Frosted glass fan has 7 rays instead of 5', 'Left Mahogany Pier'],
  ['od_bridge', 300, 142, 27, 'Viaduct Bridge Arches', 'Viaduct 2/3', 'Distant viaduct shows 2 arches not 3', 'Moonlit Window'],
  ['od_vase', 300, 314, 25, 'Crystal Rose Vase', 'Rose Color', 'Single white rose swapped among crimson', 'Center Linen Table'],
  ['od_decanter', 214, 382, 25, 'Crystal Wine Decanter', 'Decanter', 'Decanter liquid level dropped to half', 'Left Table Setting'],
  ['od_ticket', 392, 446, 25, 'Express Timetable', 'Time 19:40', 'Departure printed 19:10 instead of 19:40', 'Right Linen Cloth'],
  ['od_cloche', 300, 438, 25, 'Silver Cloche Monogram', 'Crest O.E.', 'Engraved crest altered from O.E. to O.X.', 'Center Plate Dome'],
  ['od_rack', 470, 112, 26, 'Luggage Rack Valise', 'Strap Count', 'Leather suitcase missing right brass strap', 'Upper-Right Rack'],
  ['od_tuft', 126, 356, 26, 'Velvet Booth Tufting', 'Booth Studs', 'Cushion button count changed from 4 to 3', 'Left Velvet Seat'],
  ['od_lamp', 486, 294, 25, 'Fringed Table Lamp', 'Lamp Tassel', 'Center brass tassel dropped from shade', 'Right Booth Sill'],
  ['od_domino', 174, 472, 24, 'Ivory Domino Tile', 'Domino Pips', 'Lower pips forged from 4 to 1', 'Lower-Left Table'],
]),
},
{
  id: 'bookshop', num: '06', title: 'Canal Bookshop', subtitle: 'Old Quayside · Amsterdam', setId: 2,
  diffs: toDiffs([
  ['cb_spines', 142, 86, 26, 'Folio Spine Striping', 'Spine Foil', 'Gold bands reduced from 3 to 1 on crimson tome', 'Upper-Left Shelf'],
  ['cb_ladder', 446, 208, 26, 'Rolling Brass Ladder', 'Ladder Rung', 'Missing upper rung and brass rail hook', 'Right Bookcase'],
  ['cb_cat', 204, 356, 25, 'Sleeping Tabby Cat', 'Cat Collar', 'Red ribbon replaced by brass collar bell', 'Left Counter End'],
  ['cb_quill', 396, 366, 24, 'Brass Inkwell & Quill', 'Quill Ink', 'Feather notch cut and ink blot mirrored', 'Right Counter'],
  ['cb_canal', 300, 146, 27, 'Canal Window Skiff', 'Skiff Glow', 'Boat lantern switched from gold to blue', 'Center Arch Window'],
  ['cb_folio', 300, 406, 25, 'Illuminated Initial', 'Drop Cap A', 'Drop-cap letter swapped from A to R', 'Center Lectern'],
  ['cb_globe', 492, 342, 25, 'Meridian Desk Globe', 'Globe Tilt', 'Brass meridian ring tilted opposite way', 'Right Alcove Desk'],
  ['cb_sign', 112, 252, 24, 'Shop Key Escutcheon', 'Sign Key', 'Hanging gilt key emblem inverted', 'Left Pilaster'],
  ['cb_ribbon', 146, 486, 25, 'Floor Stack Bookmark', 'Bookmark', 'Emerald silk ribbon swapped to crimson', 'Lower-Left Floor'],
  ['cb_pendulum', 488, 472, 24, 'Cabinet Keyhole Plate', 'Keyhole', 'Brass keyhole escutcheon omitted', 'Lower-Right Cabinet'],
]),
},
{
  id: 'cartographer', num: '07', title: "Cartographer's Study", subtitle: 'Admiralty Loft · Greenwich', setId: 2,
  diffs: toDiffs([
  ['cs_map', 300, 148, 28, 'Mappa Mundi Compass', 'Map Star', '8-point star reduced to 4 cardinal points', 'Center Hanging Map'],
  ['cs_armillary', 132, 294, 26, 'Brass Armillary Sphere', 'Armillary', 'Center globe painted crimson instead of lapis', 'Left Side Stand'],
  ['cs_hourglass', 468, 314, 25, 'Brass Sand Hourglass', 'Hourglass', 'Upper chamber sand mostly drained', 'Right Desk Shelf'],
  ['cs_sextant', 244, 408, 25, 'Mariner Brass Sextant', 'Sextant Cap', 'Index mirror cap switched silver to gold', 'Center Drafting Desk'],
  ['cs_cubbies', 136, 134, 26, 'Rolled Chart Cubbies', 'Scroll Tie', 'Bottom cubby scroll ribbon changed to blue', 'Upper-Left Rack'],
  ['cs_seal', 356, 432, 24, 'Wax Dispatch Seal', 'Wax Crest', 'Crown stamp forged into six-point star', 'Right Desk Corner'],
  ['cs_dividers', 162, 446, 24, 'Brass Caliper Dividers', 'Dividers', 'Leg span opened wide with missing hinge stud', 'Lower-Left Desk'],
  ['cs_candle', 488, 196, 25, 'Tallow Candle Holder', 'Wax Drip', 'Wax drip trail removed and halo cooled', 'Upper-Right Bracket'],
  ['cs_spyglass', 454, 468, 25, 'Tripod Brass Spyglass', 'Lens Cap', 'Objective lens cap closed over brass tube', 'Lower-Right Floor'],
  ['cs_rug', 300, 526, 26, 'Woven Carpet Medallion', 'Rug Tile', 'Center diamond rotated into square tile', 'Bottom Floor Rug'],
]),
},
{
  id: 'planetarium', num: '08', title: 'Celestial Planetarium', subtitle: 'Midnight Dome · Vienna', setId: 2,
  diffs: toDiffs([
  ['cp_orion', 240, 98, 26, 'Orion Belt Stars', 'Orion Belt', 'Center belt star omitted and line broken', 'Upper-Left Dome'],
  ['cp_orrery', 300, 318, 27, 'Mechanical Orrery Rings', 'Orrery Ring', 'Saturn ring tilted opposite with extra moon', 'Center Pedestal'],
  ['cp_scope', 132, 296, 27, 'Brass Refractor Scope', 'Finder Tube', 'Finder scope moved below main barrel', 'Left Tripod Platform'],
  ['cp_moon', 382, 98, 25, 'Zodiac Lunar Frieze', 'Moon Phase', 'Waxing crescent flipped to waning phase', 'Upper-Right Dome'],
  ['cp_lectern', 472, 334, 25, 'Ephemeris Dial Plate', 'Dial Hand', 'Dial ticks reduced to 8 with green hand', 'Right Star Lectern'],
  ['cp_astrolabe', 482, 176, 25, 'Hanging Brass Astrolabe', 'Astrolabe', 'Rete star pointer reversed upside down', 'Right Arch Hook'],
  ['cp_drape', 86, 172, 25, 'Velvet Curtain Tieback', 'Drapery Tie', 'Gold cord tassel hung lower with double knot', 'Left Proscenium'],
  ['cp_mosaic', 300, 506, 27, 'Floor Compass Star', 'Floor Star', 'Lapis and gold star points swapped', 'Bottom Marble Inlay'],
  ['cp_stool', 162, 472, 24, 'Observatory Step Stool', 'Stool Cap', 'Right brass corner bracket omitted', 'Lower-Left Floor'],
  ['cp_slate', 454, 472, 25, 'Chalk Orbit Slate', 'Orbit Chalk', 'Elliptical orbit replaced by twin circles', 'Lower-Right Easel'],
]),
},
{
  id: 'teapavilion', num: '09', title: 'Royal Tea Pavilion', subtitle: 'Lotus Garden · Kyoto', setId: 3,
  diffs: toDiffs([
  ['tp_lantern', 132, 102, 23, 'Silk Paper Lantern', 'Lantern', 'Seal stamp altered and tassel bead dropped', 'Upper-Left Eave'],
  ['tp_screen', 300, 172, 25, 'Crane Folding Screen', 'Crane Beak', 'Red-crowned crane beak turned right', 'Center Back Screen'],
  ['tp_teapot', 256, 368, 23, 'Porcelain Teapot Lid', 'Teapot Lid', 'Gold finial knob replaced with cobalt wave', 'Center Low Table'],
  ['tp_cups', 344, 388, 23, 'Lacquer Cup Saucer', 'Cup Petals', 'Plum saucer reduced from 6 to 5 petals', 'Right Low Table'],
  ['tp_bonsai', 478, 276, 24, 'Pine Bonsai Crown', 'Bonsai Top', 'Top needle tuft clipped and lantern cap flat', 'Right Alcove Shelf'],
  ['tp_koi', 146, 512, 24, 'Koi Pond Ripples', '3rd Koi', 'Third calico koi missing near lotus pad', 'Lower-Left Pond'],
  ['tp_lattice', 456, 112, 24, 'Carved Lattice Fretwork', 'Lattice', 'Corner diamond joinery turned vertical', 'Upper-Right Window'],
  ['tp_bamboo', 214, 92, 23, 'Bamboo Blind Cord', 'Blind Knot', 'Braided knot omitted on left blind cleat', 'Upper-Left Frame'],
  ['tp_wagashi', 296, 446, 22, 'Wagashi Sweet Tray', 'Wagashi', 'Sakura sweet stamped with pine emblem', 'Table Front Edge'],
  ['tp_censer', 120, 326, 23, 'Bronze Incense Censer', 'Censer Dots', 'Lid vents reduced from 5 to 3 dots', 'Left Cedar Stand'],
  ['tp_stone', 454, 516, 24, 'Garden Stepping Stone', 'Lotus Stone', 'Carved lotus glyph swapped with moss ring', 'Lower-Right Path'],
  ['tp_pillar', 536, 392, 22, 'Pillar Bronze Medallion', 'Dragon Ring', 'Dragon ring clasp opened at bottom', 'Right Pillar Post'],
]),
},
{
  id: 'apothecary', num: '10', title: "Alchemist's Apothecary", subtitle: 'Secret Vault · Prague', setId: 3,
  diffs: toDiffs([
  ['aa_drawer', 122, 178, 27, 'Herb Drawer Brass Tag', 'Herb Tag', 'Label swapped BELLADONNA to MANDRAKE', 'Upper-Left Cabinet'],
  ['aa_alembic', 300, 312, 26, 'Emerald Alembic Coil', 'Alembic', 'Glass condenser has 3 coils instead of 4', 'Center Bench'],
  ['aa_rack', 472, 138, 24, 'Top Phial Sequence', 'Phials', 'Crimson triangle phial swapped with amber', 'Upper-Right Shelf'],
  ['aa_scale', 184, 342, 24, 'Brass Balance Scale', 'Scale', 'Beam tilted right with 2 weights not 3', 'Left Workbench'],
  ['aa_mortar', 432, 382, 23, 'Marble Mortar & Pestle', 'Mortar', 'Pestle angled left over crushed violet dust', 'Right Workbench'],
  ['aa_grimoire', 300, 452, 25, 'Alchemical Grimoire', 'Grimoire', 'Transmutation hexagon changed to triangle', 'Center Front Ledger'],
  ['aa_herbs', 228, 122, 24, 'Dried Lavender Bundles', 'Herbs', 'Fourth hanging bundle added on twine hook', 'Top Ceiling Beam'],
  ['aa_owl', 112, 448, 23, 'Brass Owl Paperweight', 'Owl Eye', 'Owl ruby eye gem swapped to emerald', 'Lower-Left Bench'],
  ['aa_keys', 496, 266, 23, 'Iron Ward Key Rack', 'Ward Key', 'Second key ward bit notched upside down', 'Right Wall Hook'],
  ['aa_alcove', 316, 128, 25, 'Stained-Glass Alcove', 'Sun/Moon', 'Sun and crescent moon medallions swapped', 'Center Back Alcove'],
  ['aa_crate', 158, 534, 23, 'Elixir Crate Stencil', 'Crate XII', 'Roman numeral XII altered to VII', 'Lower-Left Floor'],
  ['aa_valve', 498, 506, 24, 'Copper Still Valve', 'Valve', 'Valve handwheel spokes reduced from 6 to 4', 'Lower-Right Still'],
]),
},
{
  id: 'operastage', num: '11', title: 'Grand Opera Stage', subtitle: 'Palais Garnier · Paris', setId: 3,
  diffs: toDiffs([
  ['os_chandelier', 300, 116, 26, 'Crystal Chandelier', 'Chandelier', 'Tier candle flames reduced from 7 to 5', 'Upper Center Flies'],
  ['os_lyre', 300, 212, 23, 'Proscenium Gilt Lyre', 'Gilt Lyre', 'Lyre string count altered from 4 to 3', 'Center Arch Crest'],
  ['os_curtain', 96, 204, 25, 'Crimson Velvet Swag', 'Velvet Swag', 'Gold rosette tieback lifted higher on left', 'Left Curtain Wing'],
  ['os_piano', 208, 392, 28, 'Grand Piano Pedals', 'Piano Pedal', 'Brass lyre holds 2 pedals instead of 3', 'Center-Left Stage'],
  ['os_music', 368, 344, 23, 'Conductor Music Stand', 'Music Score', 'Treble score beam swapped for bass note', 'Center-Right Stage'],
  ['os_masks', 506, 218, 24, 'Comedy & Tragedy Masks', 'Stage Masks', 'Tragedy mask ribbon changed to emerald', 'Right Wing Bracket'],
  ['os_footlights', 300, 532, 24, 'Brass Stage Footlights', 'Footlight', 'Fourth brass shell bulb dark and unlit', 'Stage Apron Edge'],
  ['os_violin', 468, 416, 24, 'Open Velvet Violin Case', 'Violin Case', 'Bow frog moved right and rosin block gone', 'Lower-Right Stage'],
  ['os_bouquet', 138, 492, 24, 'Opening Night Bouquet', 'Bouquet', 'White rose added beside gold ribbon tail', 'Lower-Left Apron'],
  ['os_backdrop', 392, 236, 24, 'Painted Castle Pennant', 'Castle Flag', 'Turret pennant flies left instead of right', 'Right Painted Drop'],
  ['os_spotlight', 102, 356, 23, 'Brass Floor Spotlight', 'Spotlight', 'Barn-door shutter rotated downward', 'Left Stage Wing'],
  ['os_trapdoor', 332, 456, 22, 'Stage Trapdoor Ring', 'Trapdoor', 'Brass flush ring rotated and chalk X gone', 'Center Floor Planks'],
]),
},
{
  id: 'treasury', num: '12', title: 'Crownlock Treasury', subtitle: 'Imperial Bank Vault · Zurich', setId: 3,
  diffs: toDiffs([
  ['ct_vault', 300, 204, 28, 'Vault Door Wheel Spokes', 'Vault Wheel', 'Brass wheel holds 6 spokes instead of 8', 'Center Vault Door'],
  ['ct_crown', 300, 378, 25, 'Imperial Crown Cloche', 'Crown Dome', 'Front jewel prong missing and cushion blue', 'Center Glass Pedestal'],
  ['ct_dial', 186, 194, 23, 'Combination Dial Ring', 'Dial 04/07', 'Top engraved numeral swapped from 04 to 07', 'Left Vault Jamb'],
  ['ct_scepter', 446, 368, 24, 'Ruby Scepter Guard', 'Scepter Gem', 'Crossguard ruby cut to oval instead of lozenge', 'Right Velvet Stand'],
  ['ct_ledger', 152, 374, 24, 'Sealed Vault Ledger', 'Ledger Seal', 'Gold clasp missing and wax seal moved up', 'Left Pedestal Desk'],
  ['ct_scale', 416, 486, 24, 'Gold Bullion Scale', 'Coin Stack', 'Left pan stack holds 3 coins instead of 5', 'Lower-Right Table'],
  ['ct_keypanel', 108, 262, 23, 'Master Key Escutcheon', 'Master Key', 'Top brass key bow shaped diamond not clover', 'Left Steel Wall'],
  ['ct_lantern', 492, 146, 24, 'Vault Cage Lantern', 'Cage Lamp', 'Ruby side glass swapped to amber glass', 'Upper-Right Bracket'],
  ['ct_brooch', 176, 492, 23, 'Emerald Brooch Case', 'Brooch Case', 'Bottom pearl stud omitted from velvet case', 'Lower-Left Display'],
  ['ct_gauge', 422, 214, 23, 'Hydraulic Lock Gauge', 'Lock Gauge', 'Needle resting in crimson hazard arc', 'Right Vault Jamb'],
  ['ct_inlay', 300, 528, 24, 'Marble Star Inlay', 'Floor Star', 'Floor compass star rotated 45 degrees', 'Bottom Marble Floor'],
  ['ct_chest', 516, 452, 24, 'Ironbound Bullion Chest', 'Vault Chest', 'Padlock shackle open with 2 corner studs', 'Lower-Right Corner'],
]),
},
];

export function getSetForRoom(room) {
  return SETS.find((s) => s.id === room.setId) ?? SETS[0];
}
