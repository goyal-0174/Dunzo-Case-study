// Coordinated color palette & spatial layout for the Dunzo opening city diorama.
// Kept modular in a data file so future scroll-driven chapters can animate or transform city blocks.

export const PALETTE = {
  // Brand identity
  dunzoMint: '#00d98b',
  dunzoGlow: '#00ffa4',
  dunzoDeep: '#0c7c59',

  // Terracotta, peach & coral
  terracotta: '#d96b4e',
  terracottaDeep: '#b85037',
  peach: '#f2ac8a',
  coral: '#e6756b',

  // Mustard yellow & warm cream
  mustard: '#e0a938',
  ochre: '#cc8f29',
  cream: '#f1e5cf',
  sandstone: '#dfd1ba',

  // Teal, turquoise & muted blue
  teal: '#2f7f7d',
  turquoise: '#4ba69f',
  mutedBlue: '#5b7e9b',
  slateBlue: '#435f78',

  // Pastel pink & lavender
  pastelPink: '#e6a5b0',
  lavender: '#a99cc6',

  // Architectural trim & roof materials
  limestone: '#ede4d5',
  warmWhite: '#f6efe2',
  roofTile: '#bf5740',
  roofSlate: '#39434d',
  woodTrim: '#6f4e37',
  metalDark: '#2a3137',

  // Warm glowing windows & unlit glass
  windowGlowWarm: '#ffd27a',
  windowGlowAmber: '#ffb84d',
  windowGlowCream: '#ffe7b3',
  windowDark: '#273542',

  // Ground, roads & greenery
  plinthDark: '#1b2024',
  plinthTrim: '#c9a66b',
  asphalt: '#2a2f36',
  pavement: '#d8cfc0',
  pavementEdge: '#bfb3a0',
  grass: '#4c8c64',
  grassLight: '#63a375',
  foliageEmerald: '#3d8259',
  foliageSage: '#5da074',
  foliageOlive: '#739e5a',
  jacaranda: '#a78fd1',
  trunk: '#5c4132',
};

// Building styles:
// - 'stepped': Podium base + setback upper tower + rooftop penthouse/tank
// - 'gabled': Townhouse with pitched roof overhang + awning shopfront
// - 'cornerShop': Ground shopfront with striped canopy + upper apartments + balcony
// - 'rounded': Curved-corner boutique mid-rise + rooftop terrace garden
// - 'courtyard': Dual-massing L/split terrace with wooden pergola & skylight
export const BUILDINGS = [
  // --- North-West Block (back-left, taller skyline framing) ---
  {
    id: 'nw-tower',
    position: [-3.92, 0, -3.9],
    size: [1.1, 2.35, 1.08],
    rotation: 0,
    style: 'stepped',
    color: PALETTE.terracotta,
    secondaryColor: PALETTE.peach,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.cream,
    windowCols: 3,
    windowRows: 5,
    seed: 11,
  },
  {
    id: 'nw-shop',
    position: [-2.72, 0, -4.02],
    size: [0.96, 1.28, 0.88],
    rotation: 0,
    style: 'gabled',
    color: PALETTE.cream,
    secondaryColor: PALETTE.mustard,
    trimColor: PALETTE.woodTrim,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.teal,
    windowCols: 2,
    windowRows: 2,
    seed: 23,
  },
  {
    id: 'nw-boutique',
    position: [-3.94, 0, -2.72],
    size: [0.95, 1.72, 0.96],
    rotation: Math.PI / 2,
    style: 'rounded',
    color: PALETTE.teal,
    secondaryColor: PALETTE.turquoise,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.sandstone,
    awningColor: PALETTE.coral,
    windowCols: 2,
    windowRows: 3,
    seed: 37,
  },

  // --- North-Center Block (directly behind plaza, strong backdrop) ---
  {
    id: 'nc-grand',
    position: [-0.55, 0, -3.65],
    size: [1.08, 2.55, 1.12],
    rotation: 0,
    style: 'stepped',
    color: PALETTE.mustard,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.terracotta,
    windowCols: 3,
    windowRows: 5,
    seed: 41,
  },
  {
    id: 'nc-lavender',
    position: [0.62, 0, -3.85],
    size: [0.92, 1.75, 0.98],
    rotation: 0,
    style: 'cornerShop',
    color: PALETTE.lavender,
    secondaryColor: PALETTE.warmWhite,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.dunzoMint,
    windowCols: 2,
    windowRows: 3,
    seed: 53,
  },
  {
    id: 'nc-bakery',
    position: [0.56, 0, -2.68],
    size: [0.96, 1.15, 0.86],
    rotation: 0,
    style: 'gabled',
    color: PALETTE.peach,
    secondaryColor: PALETTE.coral,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.mustard,
    windowCols: 2,
    windowRows: 2,
    seed: 61,
  },

  // --- North-East Block (back-right) ---
  {
    id: 'ne-blue',
    position: [3.85, 0, -3.85],
    size: [1.12, 2.25, 1.08],
    rotation: -Math.PI / 2,
    style: 'stepped',
    color: PALETTE.mutedBlue,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.peach,
    windowCols: 3,
    windowRows: 5,
    seed: 71,
  },
  {
    id: 'ne-coral',
    position: [2.68, 0, -3.9],
    size: [0.9, 1.48, 0.92],
    rotation: 0,
    style: 'courtyard',
    color: PALETTE.coral,
    secondaryColor: PALETTE.peach,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.sandstone,
    awningColor: PALETTE.teal,
    windowCols: 2,
    windowRows: 3,
    seed: 83,
  },
  {
    id: 'ne-pink',
    position: [3.88, 0, -2.72],
    size: [0.94, 1.55, 0.92],
    rotation: -Math.PI / 2,
    style: 'cornerShop',
    color: PALETTE.pastelPink,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.teal,
    windowCols: 2,
    windowRows: 3,
    seed: 97,
  },

  // --- West-Center Block (left flank) ---
  {
    id: 'wc-turquoise',
    position: [-3.92, 0, -0.52],
    size: [1.02, 1.92, 1.02],
    rotation: Math.PI / 2,
    style: 'cornerShop',
    color: PALETTE.turquoise,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.mustard,
    windowCols: 3,
    windowRows: 4,
    seed: 103,
  },
  {
    id: 'wc-ochre',
    position: [-2.72, 0, 0.56],
    size: [0.88, 1.24, 0.9],
    rotation: Math.PI / 2,
    style: 'gabled',
    color: PALETTE.ochre,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.woodTrim,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.terracotta,
    windowCols: 2,
    windowRows: 2,
    seed: 113,
  },
  {
    id: 'wc-cream',
    position: [-3.9, 0, 0.62],
    size: [0.96, 1.52, 0.9],
    rotation: Math.PI / 2,
    style: 'courtyard',
    color: PALETTE.cream,
    secondaryColor: PALETTE.terracotta,
    trimColor: PALETTE.woodTrim,
    roofColor: PALETTE.sandstone,
    awningColor: PALETTE.dunzoMint,
    windowCols: 2,
    windowRows: 3,
    seed: 127,
  },

  // --- East-Center Block (right flank) ---
  {
    id: 'ec-terracotta',
    position: [3.9, 0, -0.55],
    size: [1.02, 1.88, 1.02],
    rotation: -Math.PI / 2,
    style: 'rounded',
    color: PALETTE.terracotta,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.sandstone,
    awningColor: PALETTE.teal,
    windowCols: 2,
    windowRows: 4,
    seed: 139,
  },
  {
    id: 'ec-teal',
    position: [2.72, 0, -0.52],
    size: [0.86, 1.22, 0.88],
    rotation: -Math.PI / 2,
    style: 'gabled',
    color: PALETTE.teal,
    secondaryColor: PALETTE.peach,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.mustard,
    windowCols: 2,
    windowRows: 2,
    seed: 149,
  },
  {
    id: 'ec-mustard',
    position: [3.86, 0, 0.58],
    size: [0.96, 1.44, 0.94],
    rotation: -Math.PI / 2,
    style: 'cornerShop',
    color: PALETTE.mustard,
    secondaryColor: PALETTE.warmWhite,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.coral,
    windowCols: 2,
    windowRows: 3,
    seed: 157,
  },

  // --- South-West Block (front-left, medium-low so central hero bag stays clear) ---
  {
    id: 'sw-peach',
    position: [-3.88, 0, 2.74],
    size: [0.96, 1.54, 0.92],
    rotation: Math.PI / 2,
    style: 'cornerShop',
    color: PALETTE.peach,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.teal,
    windowCols: 2,
    windowRows: 3,
    seed: 163,
  },
  {
    id: 'sw-blue',
    position: [-3.86, 0, 3.9],
    size: [1.04, 1.78, 0.98],
    rotation: 0,
    style: 'stepped',
    color: PALETTE.mutedBlue,
    secondaryColor: PALETTE.lavender,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.roofSlate,
    awningColor: PALETTE.peach,
    windowCols: 3,
    windowRows: 4,
    seed: 173,
  },
  {
    id: 'sw-cafe',
    position: [-2.72, 0, 3.88],
    size: [0.88, 1.05, 0.86],
    rotation: 0,
    style: 'gabled',
    color: PALETTE.pastelPink,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.woodTrim,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.dunzoMint,
    windowCols: 2,
    windowRows: 2,
    seed: 181,
  },

  // --- South-Center Block (front-center, low charming storefronts framing the plaza) ---
  {
    id: 'sc-terracotta',
    position: [-0.62, 0, 3.72],
    size: [0.94, 1.18, 0.9],
    rotation: 0,
    style: 'gabled',
    color: PALETTE.coral,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.warmWhite,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.mustard,
    windowCols: 2,
    windowRows: 2,
    seed: 191,
  },
  {
    id: 'sc-teal',
    position: [0.58, 0, 3.74],
    size: [0.96, 1.32, 0.92],
    rotation: 0,
    style: 'courtyard',
    color: PALETTE.turquoise,
    secondaryColor: PALETTE.warmWhite,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.sandstone,
    awningColor: PALETTE.terracotta,
    windowCols: 2,
    windowRows: 3,
    seed: 199,
  },

  // --- South-East Block (front-right closest to camera — low & open park corner) ---
  {
    id: 'se-cream',
    position: [2.72, 0, 3.85],
    size: [0.9, 1.12, 0.88],
    rotation: 0,
    style: 'gabled',
    color: PALETTE.cream,
    secondaryColor: PALETTE.peach,
    trimColor: PALETTE.woodTrim,
    roofColor: PALETTE.roofTile,
    awningColor: PALETTE.dunzoMint,
    windowCols: 2,
    windowRows: 2,
    seed: 211,
  },
  {
    id: 'se-lavender',
    position: [3.88, 0, 3.82],
    size: [0.98, 1.46, 0.94],
    rotation: -Math.PI / 2,
    style: 'rounded',
    color: PALETTE.lavender,
    secondaryColor: PALETTE.cream,
    trimColor: PALETTE.limestone,
    roofColor: PALETTE.sandstone,
    awningColor: PALETTE.mustard,
    windowCols: 2,
    windowRows: 3,
    seed: 223,
  },
];

// Miniature trees & flowering jacaranda trees positioned cleanly in parks, sidewalks, and courtyards
export const TREES = [
  // Central Dunzo plaza corners
  { position: [-0.94, 0, -0.94], scale: 0.85, variant: 'jacaranda', phase: 0.2 },
  { position: [0.94, 0, -0.94], scale: 0.78, variant: 'emerald', phase: 1.4 },
  { position: [-0.94, 0, 0.94], scale: 0.8, variant: 'sage', phase: 2.3 },
  { position: [0.94, 0, 0.94], scale: 0.86, variant: 'jacaranda', phase: 3.1 },

  // Pocket park in NW block
  { position: [-2.68, 0, -2.68], scale: 1.05, variant: 'emerald', phase: 0.7 },
  { position: [-2.35, 0, -3.15], scale: 0.72, variant: 'olive', phase: 1.9 },

  // Pocket park in NE block
  { position: [2.65, 0, -2.65], scale: 1.0, variant: 'jacaranda', phase: 2.8 },
  { position: [3.15, 0, -2.38], scale: 0.75, variant: 'sage', phase: 0.5 },

  // North-Center courtyard
  { position: [-0.62, 0, -2.55], scale: 0.95, variant: 'emerald', phase: 1.1 },

  // West-Center & East-Center sidewalk trees
  { position: [-2.65, 0, -0.62], scale: 0.95, variant: 'jacaranda', phase: 2.0 },
  { position: [2.68, 0, 0.62], scale: 0.95, variant: 'emerald', phase: 3.6 },

  // South-West pocket garden
  { position: [-2.65, 0, 2.65], scale: 1.02, variant: 'sage', phase: 0.9 },

  // South-Center street trees
  { position: [-0.95, 0, 2.55], scale: 0.85, variant: 'olive', phase: 2.5 },
  { position: [0.95, 0, 2.55], scale: 0.82, variant: 'jacaranda', phase: 1.7 },

  // South-East miniature park (foreground right, lush & open!)
  { position: [2.65, 0, 2.65], scale: 1.1, variant: 'emerald', phase: 0.4 },
  { position: [3.48, 0, 2.55], scale: 0.86, variant: 'jacaranda', phase: 2.9 },
  { position: [4.25, 0, 2.75], scale: 0.78, variant: 'sage', phase: 1.3 },
];

// Streetlights lining the avenues
export const STREETLIGHTS = [
  { position: [-1.14, 0, -2.2], rotation: 0 },
  { position: [1.14, 0, -2.2], rotation: Math.PI },
  { position: [-1.14, 0, 2.2], rotation: 0 },
  { position: [1.14, 0, 2.2], rotation: Math.PI },
  { position: [-2.2, 0, -1.14], rotation: Math.PI / 2 },
  { position: [-2.2, 0, 1.14], rotation: Math.PI / 2 },
  { position: [2.2, 0, -1.14], rotation: -Math.PI / 2 },
  { position: [2.2, 0, 1.14], rotation: -Math.PI / 2 },
  { position: [-2.2, 0, -3.4], rotation: Math.PI / 2 },
  { position: [2.2, 0, -3.4], rotation: -Math.PI / 2 },
  { position: [-2.2, 0, 3.4], rotation: Math.PI / 2 },
  { position: [2.2, 0, 3.4], rotation: -Math.PI / 2 },
];

// Tiny vehicles driving in smooth non-overlapping rectangular ring loops around the central plaza
export const VEHICLES = [
  // Outer lane (halfSize 1.83, clockwise)
  { id: 'dunzo-scooter-1', type: 'scooter', color: PALETTE.dunzoMint, halfSize: 1.83, radius: 0.24, speed: 0.095, offset: 0.0, direction: 1 },
  { id: 'dunzo-scooter-2', type: 'scooter', color: PALETTE.dunzoMint, halfSize: 1.83, radius: 0.24, speed: 0.095, offset: 0.48, direction: 1 },
  { id: 'car-coral', type: 'car', color: PALETTE.coral, halfSize: 1.83, radius: 0.24, speed: 0.078, offset: 0.74, direction: 1 },

  // Inner lane (halfSize 1.47, counter-clockwise)
  { id: 'auto-1', type: 'auto', color: PALETTE.mustard, halfSize: 1.47, radius: 0.18, speed: 0.072, offset: 0.18, direction: -1 },
  { id: 'car-blue', type: 'car', color: PALETTE.mutedBlue, halfSize: 1.47, radius: 0.18, speed: 0.072, offset: 0.55, direction: -1 },
  { id: 'dunzo-scooter-3', type: 'scooter', color: PALETTE.dunzoMint, halfSize: 1.47, radius: 0.18, speed: 0.092, offset: 0.86, direction: -1 },
];
