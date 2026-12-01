// Automatically load all 212 directional PNGs from src/assets/furniture
const spriteModules = import.meta.glob('../assets/furniture/*.png', {
  eager: true,
  import: 'default'
});

export function getFurnitureSprite(itemId, rotation = 0) {
  const angle = [0, 90, 180, 270][rotation % 4] ?? 0;
  return spriteModules[`../assets/furniture/${itemId}_${angle}.png`] || null;
}

const RAW_ITEMS = [
  // Furniture & Seating (w x d footprint in tiles)
  { id: 'armchair', name: 'Armchair', category: 'Furniture', price: 240, w: 1, d: 1 },
  { id: 'armchair_pillows', name: 'Plush Armchair', category: 'Furniture', price: 280, w: 1, d: 1 },
  { id: 'couch', name: 'Cozy Couch', category: 'Furniture', price: 520, w: 2, d: 1 },
  { id: 'couch_pillows', name: 'Pillow Couch', category: 'Furniture', price: 580, w: 2, d: 1 },
  { id: 'chair_A', name: 'Modern Chair A', category: 'Furniture', price: 140, w: 1, d: 1 },
  { id: 'chair_A_wood', name: 'Wood Chair A', category: 'Furniture', price: 150, w: 1, d: 1 },
  { id: 'chair_B', name: 'Modern Chair B', category: 'Furniture', price: 140, w: 1, d: 1 },
  { id: 'chair_B_wood', name: 'Wood Chair B', category: 'Furniture', price: 150, w: 1, d: 1 },
  { id: 'chair_C', name: 'Lounge Chair C', category: 'Furniture', price: 160, w: 1, d: 1 },
  { id: 'chair_stool', name: 'Round Stool', category: 'Furniture', price: 90, w: 1, d: 1 },
  { id: 'chair_stool_wood', name: 'Oak Stool', category: 'Furniture', price: 100, w: 1, d: 1 },
  { id: 'table_small', name: 'Small Table', category: 'Furniture', price: 180, w: 1, d: 1 },
  { id: 'table_low', name: 'Low Coffee Table', category: 'Furniture', price: 220, w: 2, d: 1 },
  { id: 'table_medium', name: 'Dining Table', category: 'Furniture', price: 340, w: 2, d: 1 },
  { id: 'table_medium_long', name: 'Long Banquet Table', category: 'Furniture', price: 460, w: 3, d: 1 },
  { id: 'cabinet_small', name: 'Small Cabinet', category: 'Furniture', price: 210, w: 1, d: 1 },
  { id: 'cabinet_small_decorated', name: 'Decorated Mini Cabinet', category: 'Furniture', price: 260, w: 1, d: 1 },
  { id: 'cabinet_medium', name: 'Medium Cabinet', category: 'Furniture', price: 320, w: 2, d: 1 },
  { id: 'cabinet_medium_decorated', name: 'Styled Cabinet', category: 'Furniture', price: 390, w: 2, d: 1 },
  { id: 'shelf_A_small', name: 'Compact Shelf A', category: 'Furniture', price: 190, w: 1, d: 1 },
  { id: 'shelf_A_big', name: 'Tall Shelf A', category: 'Furniture', price: 360, w: 2, d: 1 },
  { id: 'shelf_B_small', name: 'Compact Shelf B', category: 'Furniture', price: 190, w: 1, d: 1 },
  { id: 'shelf_B_small_decorated', name: 'Curio Shelf B', category: 'Furniture', price: 250, w: 1, d: 1 },
  { id: 'shelf_B_large', name: 'Grand Shelf B', category: 'Furniture', price: 380, w: 2, d: 1 },
  { id: 'shelf_B_large_decorated', name: 'Filled Grand Shelf', category: 'Furniture', price: 460, w: 2, d: 1 },

  // Bedroom
  { id: 'bed_single_A', name: 'Single Bed A', category: 'Bedroom', price: 420, w: 2, d: 1 },
  { id: 'bed_single_B', name: 'Single Bed B', category: 'Bedroom', price: 440, w: 2, d: 1 },
  { id: 'bed_double_A', name: 'Double Bed A', category: 'Bedroom', price: 680, w: 2, d: 2 },
  { id: 'bed_double_B', name: 'Double Bed B', category: 'Bedroom', price: 720, w: 2, d: 2 },
  { id: 'pillow_A', name: 'Floor Cushion A', category: 'Bedroom', price: 80, w: 1, d: 1 },
  { id: 'pillow_B', name: 'Floor Cushion B', category: 'Bedroom', price: 85, w: 1, d: 1 },

  // Plants
  { id: 'cactus_small_A', name: 'Mini Cactus A', category: 'Plants', price: 110, w: 1, d: 1 },
  { id: 'cactus_small_B', name: 'Mini Cactus B', category: 'Plants', price: 115, w: 1, d: 1 },
  { id: 'cactus_medium_A', name: 'Potted Cactus A', category: 'Plants', price: 175, w: 1, d: 1 },
  { id: 'cactus_medium_B', name: 'Potted Cactus B', category: 'Plants', price: 185, w: 1, d: 1 },

  // Lighting
  { id: 'lamp_table', name: 'Desk Lamp', category: 'Lighting', price: 140, w: 1, d: 1 },
  { id: 'lamp_standing', name: 'Standing Floor Lamp', category: 'Lighting', price: 260, w: 1, d: 1 },

  // Decor, Rugs & Books
  { id: 'book_single', name: 'Hardcover Book', category: 'Decor', price: 60, w: 1, d: 1 },
  { id: 'book_set', name: 'Stacked Book Set', category: 'Decor', price: 110, w: 1, d: 1 },
  { id: 'pictureframe_small_A', name: 'Mini Frame A', category: 'Decor', price: 95, w: 1, d: 1 },
  { id: 'pictureframe_small_B', name: 'Mini Frame B', category: 'Decor', price: 95, w: 1, d: 1 },
  { id: 'pictureframe_small_C', name: 'Mini Frame C', category: 'Decor', price: 95, w: 1, d: 1 },
  { id: 'pictureframe_medium', name: 'Medium Art Frame', category: 'Decor', price: 150, w: 1, d: 1 },
  { id: 'pictureframe_large_A', name: 'Gallery Frame A', category: 'Decor', price: 220, w: 2, d: 1 },
  { id: 'pictureframe_large_B', name: 'Gallery Frame B', category: 'Decor', price: 220, w: 2, d: 1 },
  { id: 'pictureframe_standing_A', name: 'Easel Frame A', category: 'Decor', price: 180, w: 1, d: 1 },
  { id: 'pictureframe_standing_B', name: 'Easel Frame B', category: 'Decor', price: 180, w: 1, d: 1 },
  { id: 'rug_oval_A', name: 'Oval Rug A', category: 'Decor', price: 200, w: 2, d: 1, isRug: true },
  { id: 'rug_oval_B', name: 'Oval Rug B', category: 'Decor', price: 200, w: 2, d: 1, isRug: true },
  { id: 'rug_rectangle_A', name: 'Woven Rug A', category: 'Decor', price: 240, w: 2, d: 2, isRug: true },
  { id: 'rug_rectangle_B', name: 'Woven Rug B', category: 'Decor', price: 240, w: 2, d: 2, isRug: true },
  { id: 'rug_rectangle_stripes_A', name: 'Striped Rug A', category: 'Decor', price: 270, w: 2, d: 2, isRug: true },
  { id: 'rug_rectangle_stripes_B', name: 'Striped Rug B', category: 'Decor', price: 270, w: 2, d: 2, isRug: true }
];

export const FURNITURE_CATALOG = RAW_ITEMS.map((item) => ({
  ...item,
  sprite: getFurnitureSprite(item.id, 0),
  description: `Cozy ${item.name.toLowerCase()} for your cabin.`
}));