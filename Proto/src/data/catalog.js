import { DEFAULT_FURNITURE_CONFIG, FURNITURE_CONFIG } from './furnitureConfig';

// Automatically load all custom 2D PNGs from src/assets/furniture_2d
// Naming rules:
// - <Name>.png      -> not rotatable (1 pose)
// - <Name>_LR.png   -> 2-way rotatable by horizontal flip (original = Right, flipped = Left)
// - <Name>_B.png    -> back view, 2-way rotatable by horizontal flip (or 4-way when paired with _LR)
const spriteModules = import.meta.glob('../assets/furniture_2d/*.png', {
  eager: true,
  import: 'default'
});

function formatDisplayName(baseId) {
  return baseId
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildAssetMap() {
  const grouped = new Map();

  for (const [filePath, url] of Object.entries(spriteModules)) {
    const fileName = filePath.split('/').pop().replace(/\.png$/i, '');

    let baseId = fileName;
    let variant = 'single';
    if (fileName.endsWith('_LR')) {
      baseId = fileName.slice(0, -3);
      variant = 'LR';
    } else if (fileName.endsWith('_B')) {
      baseId = fileName.slice(0, -2);
      variant = 'B';
    }

    if (!grouped.has(baseId)) {
      grouped.set(baseId, { single: null, LR: null, B: null });
    }
    grouped.get(baseId)[variant] = url;
  }

  const assetMap = {};
  for (const [baseId, variants] of grouped.entries()) {
    const rotations = [];
    if (variants.LR && variants.B) {
      rotations.push(
        { url: variants.LR, flipX: false },
        { url: variants.LR, flipX: true },
        { url: variants.B, flipX: false },
        { url: variants.B, flipX: true }
      );
    } else if (variants.LR) {
      rotations.push(
        { url: variants.LR, flipX: false },
        { url: variants.LR, flipX: true }
      );
    } else if (variants.B) {
      rotations.push(
        { url: variants.B, flipX: false },
        { url: variants.B, flipX: true }
      );
    } else if (variants.single) {
      rotations.push({ url: variants.single, flipX: false });
    }

    assetMap[baseId] = {
      baseId,
      rotations
    };
  }

  return assetMap;
}

const ASSET_MAP = buildAssetMap();

export function getFurniturePose(itemId, rotation = 0) {
  const entry = ASSET_MAP[itemId];
  if (!entry || entry.rotations.length === 0) {
    return { url: null, flipX: false, canRotate: false, rotationCount: 1 };
  }
  const count = entry.rotations.length;
  const idx = ((rotation % count) + count) % count;
  const pose = entry.rotations[idx];
  return {
    url: pose.url,
    flipX: pose.flipX,
    canRotate: count > 1,
    rotationCount: count
  };
}

export function getFurnitureSprite(itemId, rotation = 0) {
  return getFurniturePose(itemId, rotation).url;
}

export const FURNITURE_CATALOG = Object.keys(ASSET_MAP)
  .sort()
  .map((id) => {
    const cfg = { ...DEFAULT_FURNITURE_CONFIG, ...(FURNITURE_CONFIG[id] || {}) };
    const pose = getFurniturePose(id, 0);
    const name = cfg.name || formatDisplayName(id);
    return {
      id,
      name,
      category: cfg.category,
      price: cfg.price,
      w: cfg.w,
      d: cfg.d,
      size: cfg.size,
      anchorY: cfg.anchorY,
      offsetX: cfg.offsetX,
      offsetY: cfg.offsetY,
      isRug: Boolean(cfg.isRug),
      canRotate: pose.canRotate,
      rotationCount: pose.rotationCount,
      sprite: pose.url,
      description: cfg.description || `Cozy ${name.toLowerCase()} for your cabin.`
    };
  });
