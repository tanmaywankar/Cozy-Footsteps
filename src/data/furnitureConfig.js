// Configure tile footprint (w, d) and visual size multiplier (size) for each item.
// Any asset in src/assets/furniture_2d/ not listed here uses DEFAULT_FURNITURE_CONFIG.

export const DEFAULT_FURNITURE_CONFIG = {
  category: 'Furniture',
  price: 200,
  w: 3,
  d: 3,
  size: 1.0,
  anchorY: 0.94,
  offsetX: 0,
  offsetY: 0.15,
  isRug: false
};

export const FURNITURE_CONFIG = {
  Table_Round: {
    name: 'Round Table',
    category: 'Furniture',
    price: 240,
    w: 2,
    d: 2,
    size: 0.72,
    anchorY: 0.94,
    offsetY: 0.35
  },
  Shoe_Rack: {
    name: 'Shoe Rack',
    category: 'Furniture',
    price: 280,
    w: 3,
    d: 2,
    size: 0.76,
    anchorY: 1,
    offsetY: 1
  },
  Shoe_Rack_Withpot: {
    name: 'Shoe Rack with Pot',
    category: 'Furniture',
    price: 320,
    w: 3,
    d: 2,
    size: 0.76,
    anchorY: 1,
    offsetY: 1
  },
  Bed_Blue: {
    name: 'Blue Bed',
    category: 'Furniture',
    price: 360,
    w: 4,
    d: 3,
    size: 1,
    anchorY: 1,
    offsetX: 0.17,
    offsetY: 2.2
  },
  Lamp_big: {
    name: 'Floor Lamp',
    category: 'Furniture',
    price: 180,
    w: 2,
    d: 2,
    size: 1.5,
    anchorY: 0.94,
    offsetY: 0.15
  },
  Cushioned_chair: {
    name: 'Cushioned Chair',
    category: 'Furniture',
    price: 160,
    w: 2,
    d: 2,
    size: 0.86,
    anchorY: 0.9,
    offsetY: 0.4
  },
  Cozy_Table: {
    name: 'Cozy Table',
    category: 'Furniture',
    price: 220,
    w: 2,
    d: 2,
    size: 1.3,
    anchorY: 0.82,
    offsetY: 0.52
  }
};
