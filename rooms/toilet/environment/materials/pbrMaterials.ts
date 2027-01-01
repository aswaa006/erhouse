import * as THREE from 'three';

function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let cachedTile: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } | null = null;
export function getToiletTileTextures() {
  if (cachedTile) return cachedTile;
  const w = 512, h = 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  const bc = document.createElement('canvas'); bc.width = w; bc.height = h;
  const bctx = bc.getContext('2d')!;
  const rc = document.createElement('canvas'); rc.width = w; rc.height = h;
  const rctx = rc.getContext('2d')!;

  ctx.fillStyle = '#aeb5b0'; ctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#d8d8d8'; bctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#626262'; rctx.fillRect(0, 0, w, h);

  const rand = makeRng(613);
  const cols = 4, rows = 4;
  const tw = w / cols, th = h / rows;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x0 = col * tw, y0 = row * th;
      const tone = Math.floor((rand() - 0.5) * 14);
      ctx.fillStyle = `rgb(${176 + tone}, ${182 + tone}, ${177 + tone})`;
      ctx.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);
      for (let k = 0; k < 20; k++) {
        const cx = x0 + 8 + rand() * (tw - 16);
        const cy = y0 + 8 + rand() * (th - 16);
        const rad = 10 + rand() * 22;
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        const dark = rand() > 0.48;
        grad.addColorStop(0, dark ? 'rgba(112,120,115,0.24)' : 'rgba(222,226,222,0.24)');
        grad.addColorStop(1, 'rgba(176,182,177,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#7c827e'; ctx.lineWidth = 3;
      ctx.strokeRect(x0 + 1, y0 + 1, tw - 2, th - 2);
      bctx.strokeStyle = '#505050'; bctx.lineWidth = 3;
      bctx.strokeRect(x0 + 1, y0 + 1, tw - 2, th - 2);
      rctx.strokeStyle = '#d0d0d0'; rctx.lineWidth = 3;
      rctx.strokeRect(x0 + 1, y0 + 1, tw - 2, th - 2);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  cachedTile = { map, bumpMap, roughnessMap };
  return cachedTile;
}

let cachedStone: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } | null = null;
export function getToiletStoneFloorTextures() {
  if (cachedStone) return cachedStone;
  const s = 512;
  const c = document.createElement('canvas'); c.width = s; c.height = s;
  const ctx = c.getContext('2d')!;
  const rc = document.createElement('canvas'); rc.width = s; rc.height = s;
  const rctx = rc.getContext('2d')!;

  ctx.fillStyle = '#222d28'; ctx.fillRect(0, 0, s, s);
  rctx.fillStyle = '#585858'; rctx.fillRect(0, 0, s, s);

  const rand = makeRng(917);
  for (let i = 0; i < 160; i++) {
    const cx = rand() * s, cy = rand() * s, rad = 14 + rand() * 44;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
    const pick = rand();
    if (pick < 0.45) g.addColorStop(0, 'rgba(18, 24, 21, 0.36)');
    else if (pick < 0.8) g.addColorStop(0, 'rgba(54, 68, 60, 0.24)');
    else g.addColorStop(0, 'rgba(92, 102, 95, 0.18)');
    g.addColorStop(1, 'rgba(34, 45, 40, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();

    const rg = rctx.createRadialGradient(cx, cy, 2, cx, cy, rad * 0.9);
    rg.addColorStop(0, pick > 0.55 ? 'rgba(38,38,38,0.4)' : 'rgba(122,122,122,0.3)');
    rg.addColorStop(1, 'rgba(88,88,88,0)');
    rctx.fillStyle = rg;
    rctx.beginPath(); rctx.arc(cx, cy, rad, 0, Math.PI * 2); rctx.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1.5, 1.0);
  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(1.5, 1.0);
  cachedStone = { map, bumpMap: roughnessMap, roughnessMap };
  return cachedStone;
}

export function getToiletPinkWallMaterial(wireframe = false) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#ecd8dc', THREE.SRGBColorSpace),
    roughness: 0.90,
    metalness: 0.0,
    envMapIntensity: 0.18,
    wireframe,
  });
}

export function getToiletTileMaterial(repeatX = 1.5, repeatY = 1.3, wireframe = false) {
  const { map, bumpMap, roughnessMap } = getToiletTileTextures();
  const m = map.clone(); m.needsUpdate = true; m.repeat.set(repeatX, repeatY);
  const bm = bumpMap.clone(); bm.needsUpdate = true; bm.repeat.set(repeatX, repeatY);
  const rm = roughnessMap.clone(); rm.needsUpdate = true; rm.repeat.set(repeatX, repeatY);
  return new THREE.MeshStandardMaterial({
    map: m,
    bumpMap: bm,
    bumpScale: 0.004,
    roughnessMap: rm,
    roughness: 0.44,
    metalness: 0.02,
    envMapIntensity: 0.28,
    wireframe,
  });
}
