import { useEffect, useRef, useState } from 'react';
import { Application, Assets, ColorMatrixFilter, Container, Graphics, Sprite } from 'pixi.js';
import { FURNITURE_CATALOG, getFurniturePose } from '../data/catalog';

const GRID_SIZE = 14;
const ROOM_UNITS = 6;
const texCache = new Map();

async function getTexture(url) {
  if (!url) return null;
  if (texCache.has(url)) return texCache.get(url);
  try {
    const tex = await Assets.load(url);
    if (tex?.source) {
      tex.source.autoGenerateMipmaps = true;
      tex.source.updateMipmaps();
    }
    texCache.set(url, tex);
    return tex;
  } catch {
    return null;
  }
}

const gridToScreen = (col, row, originX, originY, tileW, tileH) => ({
  x: originX + (col - row) * (tileW / 2),
  y: originY + (col + row) * (tileH / 2)
});

const screenToGrid = (px, py, originX, originY, tileW, tileH) => {
  const dx = px - originX;
  const dy = py - originY;
  const col = Math.floor((dx / (tileW / 2) + dy / (tileH / 2)) / 2);
  const row = Math.floor((dy / (tileH / 2) - dx / (tileW / 2)) / 2);
  return { col, row };
};

function getFootprint(itemDef, rotation = 0) {
  const w = itemDef?.w || 1;
  const d = itemDef?.d || 1;
  return rotation % 2 === 1 ? { w: d, d: w } : { w, d };
}

function sortIsoItems(items) {
  const byTieBreak = (a, b) =>
    a.col + a.row - (b.col + b.row) || a.row - b.row || a.col - b.col;

  const rugs = items.filter((it) => it.isRug).sort(byTieBreak);
  const solids = items.filter((it) => !it.isRug).sort(byTieBreak);
  const n = solids.length;
  const adj = Array.from({ length: n }, () => []);
  const inDegree = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    const a = solids[i];
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const b = solids[j];
      const aBehindB =
        (a.col + a.w <= b.col && a.row < b.row + b.d && b.row < a.row + a.d) ||
        (a.row + a.d <= b.row && a.col < b.col + b.w && b.col < a.col + a.w);
      if (aBehindB) {
        adj[i].push(j);
        inDegree[j]++;
      }
    }
  }

  const visited = new Array(n).fill(false);
  const sortedSolids = [];
  for (let step = 0; step < n; step++) {
    let pick = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && inDegree[i] === 0) {
        pick = i;
        break;
      }
    }
    if (pick === -1) {
      pick = visited.findIndex((v) => !v);
    }
    visited[pick] = true;
    sortedSolids.push(solids[pick]);
    for (const next of adj[pick]) {
      inDegree[next]--;
    }
  }

  return [...rugs, ...sortedSolids];
}

function canPlaceAt(col, row, w, d, placedItems, ignoreInstanceId = null) {
  if (col < 0 || row < 0 || col + w > GRID_SIZE || row + d > GRID_SIZE) return false;
  const occupied = new Set();
  for (const p of placedItems) {
    if (p.instanceId === ignoreInstanceId) continue;
    const def = FURNITURE_CATALOG.find((c) => c.id === p.itemId);
    if (def?.isRug) continue;
    const fp = getFootprint(def, p.rotation || 0);
    for (let dc = 0; dc < fp.w; dc++) {
      for (let dr = 0; dr < fp.d; dr++) {
        occupied.add(`${p.col + dc},${p.row + dr}`);
      }
    }
  }
  for (let dc = 0; dc < w; dc++) {
    for (let dr = 0; dr < d; dr++) {
      if (occupied.has(`${col + dc},${row + dr}`)) return false;
    }
  }
  return true;
}

export default function IsoRoomCanvas({
  placedItems = [],
  isEditMode = false,
  pendingItem = null,
  selectedPlacedId = null,
  onPlacePending,
  onMovePlaced,
  onSelectPlaced
}) {
  const containerRef = useRef(null);
  const pixiRef = useRef(null);
  const drawRoomRef = useRef(null);
  const renderTicketRef = useRef(0);
  const dragStateRef = useRef(null);
  const panDragRef = useRef(null);
  const activePointersRef = useRef(new Map());
  const pinchRef = useRef(null);
  const [hoveredTile, setHoveredTile] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const drawRoom = async () => {
    const ctx = pixiRef.current;
    if (!ctx) return;

    const ticket = ++renderTicketRef.current;
    const { app, walls, floor, highlights, itemsLayer, ghostLayer } = ctx;
    const { width, height } = app.screen;
    const baseUnitTileW = Math.min(
      68,
      (width - 40) / ROOM_UNITS,
      (height * 0.72) / (ROOM_UNITS * 0.5 + 2.65)
    );
    const unitTileW = baseUnitTileW * zoom;
    const tileW = (unitTileW * ROOM_UNITS) / GRID_SIZE;
    const tileH = tileW / 2;
    const wallH = unitTileW * 2.5;
    const originX = width / 2 + pan.x;
    const originY = Math.max(wallH + 64, height * 0.38) + pan.y;

    ctx.metrics = { originX, originY, tileW, tileH };

    const top = gridToScreen(0, 0, originX, originY, tileW, tileH);
    const leftCorner = gridToScreen(0, GRID_SIZE, originX, originY, tileW, tileH);
    const rightCorner = gridToScreen(GRID_SIZE, 0, originX, originY, tileW, tileH);
    const frontCorner = gridToScreen(GRID_SIZE, GRID_SIZE, originX, originY, tileW, tileH);

    // 1. 3D Diorama Walls (Inner Cream Faces + Cedar Baseboards + 3D Top Cap & End-Caps)
    const trimH = Math.max(6, unitTileW * 0.14);
    const rimH = Math.max(8, unitTileW * 0.18);
    const thick = Math.max(4, unitTileW * 0.1);
    const innerTop = { x: top.x, y: top.y - wallH };
    const innerLeft = { x: leftCorner.x, y: leftCorner.y - wallH };
    const innerRight = { x: rightCorner.x, y: rightCorner.y - wallH };
    const outerLeftTop = { x: innerLeft.x - thick, y: innerLeft.y - thick * 0.5 };
    const outerLeftBottom = { x: leftCorner.x - thick, y: leftCorner.y - thick * 0.5 + rimH };
    const outerBackTop = { x: innerTop.x, y: innerTop.y - thick };
    const outerRightTop = { x: innerRight.x + thick, y: innerRight.y - thick * 0.5 };
    const outerRightBottom = { x: rightCorner.x + thick, y: rightCorner.y - thick * 0.5 + rimH };

    const ROOM_BORDER_COLOR = 0x221926;

    walls.clear();
    walls
      // Inner left & right warm cream walls
      .poly([leftCorner.x, leftCorner.y, top.x, top.y, innerTop.x, innerTop.y, innerLeft.x, innerLeft.y])
      .fill(0xf6ecda)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      .poly([top.x, top.y, rightCorner.x, rightCorner.y, innerRight.x, innerRight.y, innerTop.x, innerTop.y])
      .fill(0xebdec7)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      // Warm cedar baseboards
      .poly([leftCorner.x, leftCorner.y, top.x, top.y, top.x, top.y - trimH, leftCorner.x, leftCorner.y - trimH])
      .fill(0xd4a373)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      .poly([top.x, top.y, rightCorner.x, rightCorner.y, rightCorner.x, rightCorner.y - trimH, top.x, top.y - trimH])
      .fill(0xc49060)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      // 3D Top wall cap / ledge (L-shaped)
      .poly([
        outerLeftTop.x,
        outerLeftTop.y,
        outerBackTop.x,
        outerBackTop.y,
        outerRightTop.x,
        outerRightTop.y,
        innerRight.x,
        innerRight.y,
        innerTop.x,
        innerTop.y,
        innerLeft.x,
        innerLeft.y
      ])
      .fill(0xfbf5ea)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      // 3D Left & right vertical end-caps (extended flush down to floor rim)
      .poly([
        outerLeftTop.x,
        outerLeftTop.y,
        innerLeft.x,
        innerLeft.y,
        leftCorner.x,
        leftCorner.y + rimH,
        outerLeftBottom.x,
        outerLeftBottom.y
      ])
      .fill(0xcca076)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      .poly([
        innerRight.x,
        innerRight.y,
        outerRightTop.x,
        outerRightTop.y,
        outerRightBottom.x,
        outerRightBottom.y,
        rightCorner.x,
        rightCorner.y + rimH
      ])
      .fill(0xba8b60)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR });

    // 2. Warm Wood / Cream Floor (Grid lines only shown in Edit Mode) + Cedar 3D Rim
    floor.clear();
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const { x, y } = gridToScreen(col, row, originX, originY, tileW, tileH);
        const isAlt = (col + row) % 2 === 0;
        const fillColor = isAlt ? 0xf7edd8 : 0xefe0c4;

        const tilePoly = floor
          .poly([x, y, x + tileW / 2, y + tileH / 2, x, y + tileH, x - tileW / 2, y + tileH / 2])
          .fill(fillColor);

        if (isEditMode) {
          tilePoly.stroke({ width: 1.1, color: 0xc89f72, alpha: 0.8 });
        } else {
          tilePoly.stroke({ width: 0.75, color: 0xe2cfa8, alpha: 0.35 });
        }
      }
    }

    floor
      .poly([
        leftCorner.x,
        leftCorner.y,
        frontCorner.x,
        frontCorner.y,
        frontCorner.x,
        frontCorner.y + rimH,
        leftCorner.x,
        leftCorner.y + rimH
      ])
      .fill(0xd4a373)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR })
      .poly([
        frontCorner.x,
        frontCorner.y,
        rightCorner.x,
        rightCorner.y,
        rightCorner.x,
        rightCorner.y + rimH,
        frontCorner.x,
        frontCorner.y + rimH
      ])
      .fill(0xbc8a5b)
      .stroke({ width: 1.2, color: ROOM_BORDER_COLOR });

    // 3. Multi-Tile Footprint Highlights
    highlights.clear();
    const drawFootprint = (col, row, w, d, color) => {
      for (let dc = 0; dc < w; dc++) {
        for (let dr = 0; dr < d; dr++) {
          if (col + dc >= GRID_SIZE || row + dr >= GRID_SIZE) continue;
          const { x, y } = gridToScreen(col + dc, row + dr, originX, originY, tileW, tileH);
          highlights
            .poly([x, y, x + tileW / 2, y + tileH / 2, x, y + tileH, x - tileW / 2, y + tileH / 2])
            .fill({ color, alpha: 0.45 })
            .stroke({ width: 2, color });
        }
      }
    };

    if (isEditMode && pendingItem && hoveredTile) {
      const def = FURNITURE_CATALOG.find((c) => c.id === pendingItem.itemId);
      const { w, d } = getFootprint(def, pendingItem.rotation || 0);
      const valid = canPlaceAt(hoveredTile.col, hoveredTile.row, w, d, placedItems);
      drawFootprint(hoveredTile.col, hoveredTile.row, w, d, valid ? 0x10b981 : 0xef4444);
    } else if (isEditMode && draggingId && hoveredTile) {
      const dragged = placedItems.find((i) => i.instanceId === draggingId);
      if (dragged) {
        const def = FURNITURE_CATALOG.find((c) => c.id === dragged.itemId);
        const { w, d } = getFootprint(def, dragged.rotation || 0);
        const valid = canPlaceAt(hoveredTile.col, hoveredTile.row, w, d, placedItems, dragged.instanceId);
        drawFootprint(hoveredTile.col, hoveredTile.row, w, d, valid ? 0x10b981 : 0xef4444);
      }
    } else if (isEditMode && selectedPlacedId) {
      const active = placedItems.find((i) => i.instanceId === selectedPlacedId);
      if (active) {
        const def = FURNITURE_CATALOG.find((c) => c.id === active.itemId);
        const { w, d } = getFootprint(def, active.rotation || 0);
        drawFootprint(active.col, active.row, w, d, 0x0ea5e9);
      }
    }

    // 4. Placed PNG Sprites (Rugs underneath, furniture depth-sorted back-to-front)
    // Hide the item currently being held/dragged so its original spot stays empty
    const visibleItems = draggingId
      ? placedItems.filter((item) => item.instanceId !== draggingId)
      : placedItems;

    const enriched = sortIsoItems(
      visibleItems.map((item) => {
        const def = FURNITURE_CATALOG.find((c) => c.id === item.itemId);
        const { w, d } = getFootprint(def, item.rotation || 0);
        return {
          ...item,
          w,
          d,
          size: def?.size ?? 1,
          anchorY: def?.anchorY ?? 0.94,
          offsetX: def?.offsetX ?? 0,
          offsetY: def?.offsetY ?? 0.15,
          isRug: Boolean(def?.isRug)
        };
      })
    );

    const sprites = (
      await Promise.all(
        enriched.map(async (it) => {
          const pose = getFurniturePose(it.itemId, it.rotation || 0);
          const tex = await getTexture(pose.url);
          if (!tex) return null;

          const sp = new Sprite(tex);
          const targetW = (it.w + it.d) * (tileW / 2) * it.size;
          const baseScale = targetW / tex.width;
          sp.scale.set(baseScale * (pose.flipX ? -1 : 1), baseScale);
          sp.anchor.set(0.5, it.anchorY);

          const centerCol = it.col + it.w * 0.5;
          const centerRow = it.row + it.d * 0.5;
          const pos = gridToScreen(centerCol, centerRow, originX, originY, tileW, tileH);
          sp.x = pos.x + tileW * it.offsetX * (pose.flipX ? -1 : 1);
          sp.y = pos.y + tileH * it.offsetY;
          return sp;
        })
      )
    ).filter(Boolean);

    if (ticket !== renderTicketRef.current || !pixiRef.current) return;
    itemsLayer.removeChildren();
    sprites.forEach((s) => itemsLayer.addChild(s));

    // 5. 50% Opacity Ghost Preview (when placing pending item or holding/dragging an item)
    ghostLayer.removeChildren();
    const previewItem =
      pendingItem ||
      (draggingId ? placedItems.find((i) => i.instanceId === draggingId) : null);
    const showGhost = isEditMode && previewItem && hoveredTile;

    if (showGhost) {
      const def = FURNITURE_CATALOG.find((c) => c.id === previewItem.itemId);
      const { w, d } = getFootprint(def, previewItem.rotation || 0);
      const pose = getFurniturePose(previewItem.itemId, previewItem.rotation || 0);
      const tex = await getTexture(pose.url);
      if (ticket !== renderTicketRef.current || !pixiRef.current) return;
      if (tex) {
        const ghost = new Sprite(tex);
        const targetW = (w + d) * (tileW / 2) * (def?.size ?? 1);
        const baseScale = targetW / tex.width;
        ghost.scale.set(baseScale * (pose.flipX ? -1 : 1), baseScale);
        ghost.anchor.set(0.5, def?.anchorY ?? 0.94);
        ghost.alpha = 0.5;

        const centerCol = hoveredTile.col + w * 0.5;
        const centerRow = hoveredTile.row + d * 0.5;
        const pos = gridToScreen(centerCol, centerRow, originX, originY, tileW, tileH);
        ghost.x = pos.x + tileW * (def?.offsetX ?? 0) * (pose.flipX ? -1 : 1);
        ghost.y = pos.y + tileH * (def?.offsetY ?? 0.15);
        ghostLayer.addChild(ghost);
      }
    }
  };

  useEffect(() => {
    let app = null;
    let isCancelled = false;

    const initPixi = async () => {
      if (!containerRef.current) return;
      const pixiApp = new Application();
      await pixiApp.init({
        resizeTo: containerRef.current,
        backgroundAlpha: 0,
        antialias: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true
      });

      if (isCancelled || !containerRef.current) {
        pixiApp.destroy(true);
        return;
      }

      app = pixiApp;
      containerRef.current.appendChild(app.canvas);

      const walls = new Graphics();
      const floor = new Graphics();
      const highlights = new Graphics();
      const itemsLayer = new Container();
      const ghostLayer = new Container();

      const exposureFilter = new ColorMatrixFilter({
        resolution: 'inherit',
        antialias: 'inherit'
      });
      exposureFilter.saturate(0.2, false);
      exposureFilter.contrast(0.2, true);
      itemsLayer.filters = [exposureFilter];
      ghostLayer.filters = [exposureFilter];

      pixiApp.stage.addChild(walls, floor, highlights, itemsLayer, ghostLayer);

      pixiRef.current = { app: pixiApp, walls, floor, highlights, itemsLayer, ghostLayer, metrics: null };
      drawRoomRef.current?.();
      pixiApp.renderer.on('resize', () => drawRoomRef.current?.());
    };

    initPixi();
    return () => {
      isCancelled = true;
      pixiRef.current = null;
      if (app) {
        app.canvas?.remove();
        app.destroy(true);
      }
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      setZoom((prev) => Math.min(2.5, Math.max(0.5, Number((prev * factor).toFixed(3)))));
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  useEffect(() => {
    drawRoomRef.current = drawRoom;
    drawRoom();
  });

  const getTileFromEvent = (e) => {
    const metrics = pixiRef.current?.metrics;
    if (!metrics) return null;
    const rect = e.currentTarget.getBoundingClientRect();
    const { col, row } = screenToGrid(
      e.clientX - rect.left,
      e.clientY - rect.top,
      metrics.originX,
      metrics.originY,
      metrics.tileW,
      metrics.tileH
    );
    return col >= 0 && col < GRID_SIZE && row >= 0 && row < GRID_SIZE ? { col, row } : null;
  };

  const findHitItem = (tile) => {
    if (!tile) return null;
    return [...placedItems].reverse().find((it) => {
      const def = FURNITURE_CATALOG.find((c) => c.id === it.itemId);
      const { w, d } = getFootprint(def, it.rotation || 0);
      return (
        tile.col >= it.col &&
        tile.col < it.col + w &&
        tile.row >= it.row &&
        tile.row < it.row + d
      );
    });
  };

  const getPinchInfo = () => {
    const pts = Array.from(activePointersRef.current.values());
    if (pts.length < 2) return null;
    const [p1, p2] = pts;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;
    return { dist, midX, midY };
  };

  const handlePointerDown = (e) => {
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger pinch-to-zoom + two-finger pan
    if (activePointersRef.current.size === 2) {
      dragStateRef.current = null;
      panDragRef.current = null;
      setDraggingId(null);
      setHoveredTile(null);
      const info = getPinchInfo();
      if (info) {
        pinchRef.current = {
          ...info,
          startZoom: zoom,
          startPan: { ...pan }
        };
      }
      return;
    }

    if (e.shiftKey || !isEditMode) {
      panDragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        originX: pan.x,
        originY: pan.y,
        moved: false
      };
      return;
    }

    if (pendingItem) return;
    const tile = getTileFromEvent(e);
    const hit = tile ? findHitItem(tile) : null;
    if (hit) {
      dragStateRef.current = {
        instanceId: hit.instanceId,
        startCol: tile.col,
        startRow: tile.row,
        moved: false
      };
      setDraggingId(hit.instanceId);
      setHoveredTile(tile);
      onSelectPlaced?.(hit.instanceId);
    } else {
      // Dragging on empty space in edit mode pans the room
      panDragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        originX: pan.x,
        originY: pan.y,
        moved: false
      };
    }
  };

  const handlePointerMove = (e) => {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointersRef.current.size === 2 && pinchRef.current) {
      const info = getPinchInfo();
      if (info) {
        const nextZoom = Math.min(
          2.5,
          Math.max(0.5, Number((pinchRef.current.startZoom * (info.dist / pinchRef.current.dist)).toFixed(3)))
        );
        setZoom(nextZoom);
        setPan({
          x: pinchRef.current.startPan.x + (info.midX - pinchRef.current.midX),
          y: pinchRef.current.startPan.y + (info.midY - pinchRef.current.midY)
        });
      }
      return;
    }

    if (panDragRef.current) {
      const dx = e.clientX - panDragRef.current.startX;
      const dy = e.clientY - panDragRef.current.startY;
      if (Math.hypot(dx, dy) > 6) {
        panDragRef.current.moved = true;
      }
      setPan({
        x: panDragRef.current.originX + dx,
        y: panDragRef.current.originY + dy
      });
      return;
    }

    if (!isEditMode || (!pendingItem && !dragStateRef.current)) return;
    const tile = getTileFromEvent(e);
    if (
      dragStateRef.current &&
      tile &&
      (tile.col !== dragStateRef.current.startCol || tile.row !== dragStateRef.current.startRow)
    ) {
      dragStateRef.current.moved = true;
    }
    setHoveredTile((prev) =>
      prev?.col === tile?.col && prev?.row === tile?.row ? prev : tile
    );
  };

  const handlePointerUp = (e) => {
    activePointersRef.current.delete(e.pointerId);

    if (pinchRef.current) {
      if (activePointersRef.current.size < 2) {
        pinchRef.current = null;
      }
      return;
    }

    if (panDragRef.current) {
      const wasMoved = panDragRef.current.moved;
      panDragRef.current = null;
      if (!wasMoved && isEditMode && !pendingItem) {
        onSelectPlaced?.(null);
      }
      return;
    }

    if (!isEditMode) return;
    const tile = getTileFromEvent(e);
    const drag = dragStateRef.current;
    dragStateRef.current = null;
    setDraggingId(null);

    if (pendingItem) {
      if (!tile) {
        onSelectPlaced?.(null);
        return;
      }
      const def = FURNITURE_CATALOG.find((c) => c.id === pendingItem.itemId);
      const { w, d } = getFootprint(def, pendingItem.rotation || 0);
      if (canPlaceAt(tile.col, tile.row, w, d, placedItems)) {
        onPlacePending?.(tile.col, tile.row);
        setHoveredTile(null);
      }
      return;
    }

    if (drag) {
      if (drag.moved && tile) {
        const draggedItem = placedItems.find((i) => i.instanceId === drag.instanceId);
        if (draggedItem) {
          const def = FURNITURE_CATALOG.find((c) => c.id === draggedItem.itemId);
          const { w, d } = getFootprint(def, draggedItem.rotation || 0);
          if (canPlaceAt(tile.col, tile.row, w, d, placedItems, drag.instanceId)) {
            onMovePlaced?.(drag.instanceId, tile.col, tile.row);
          }
        }
      }
      setHoveredTile(null);
      return;
    }

    if (!tile) {
      onSelectPlaced?.(null);
      return;
    }

    const hit = findHitItem(tile);
    onSelectPlaced?.(hit ? hit.instanceId : null);
  };

  const resetPointers = () => {
    activePointersRef.current.clear();
    pinchRef.current = null;
    dragStateRef.current = null;
    panDragRef.current = null;
    setDraggingId(null);
    setHoveredTile(null);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointers}
      onPointerCancel={resetPointers}
      onPointerUp={handlePointerUp}
      className="h-full w-full cursor-pointer touch-none select-none"
    />
  );
}