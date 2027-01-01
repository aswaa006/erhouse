import * as THREE from 'three';

function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let cachedTile: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } | null = null;
export function getBathTileTextures() {
  if (cachedTile) return cachedTile;
  const w = 512, h = 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  const bc = document.createElement('canvas'); bc.width = w; bc.height = h;
  const bctx = bc.getContext('2d')!;
  const rc = document.createElement('canvas'); rc.width = w; rc.height = h;
  const rctx = rc.getContext('2d')!;

  ctx.fillStyle = '#c8b6a2'; ctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#d8d8d8'; bctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#606060'; rctx.fillRect(0, 0, w, h);

  const rand = makeRng(401);
  const cols = 4, rows = 3;
  const tw = w / cols, th = h / rows;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x0 = col * tw, y0 = row * th;
      const tone = Math.floor((rand() - 0.5) * 14);
      ctx.fillStyle = `rgb(${202 + tone}, ${184 + tone}, ${164 + tone})`;
      ctx.fillRect(x0 + 2, y0 + 2, tw - 4, th - 4);
      // Soft marbled clouding inside each beige ceramic tile
      for (let k = 0; k < 22; k++) {
        const cx = x0 + 8 + rand() * (tw - 16);
        const cy = y0 + 8 + rand() * (th - 16);
        const rad = 10 + rand() * 24;
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        const dark = rand() > 0.45;
        grad.addColorStop(0, dark ? 'rgba(138,116,96,0.22)' : 'rgba(236,225,212,0.24)');
        grad.addColorStop(1, 'rgba(200,182,162,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
      }
      // Grout lines
      ctx.strokeStyle = '#8b7b6a'; ctx.lineWidth = 3;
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

let cachedWetFloor: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } | null = null;
export function getBathWetFloorTextures() {
  if (cachedWetFloor) return cachedWetFloor;
  const s = 512;
  const c = document.createElement('canvas'); c.width = s; c.height = s;
  const ctx = c.getContext('2d')!;
  const rc = document.createElement('canvas'); rc.width = s; rc.height = s;
  const rctx = rc.getContext('2d')!;

  ctx.fillStyle = '#1b2621'; ctx.fillRect(0, 0, s, s);
  rctx.fillStyle = '#525252'; rctx.fillRect(0, 0, s, s);

  const rand = makeRng(809);
  for (let i = 0; i < 180; i++) {
    const cx = rand() * s, cy = rand() * s, rad = 12 + rand() * 48;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
    const pick = rand();
    if (pick < 0.45) {
      g.addColorStop(0, 'rgba(14, 20, 17, 0.35)');
    } else if (pick < 0.8) {
      g.addColorStop(0, 'rgba(46, 62, 54, 0.25)');
    } else {
      g.addColorStop(0, 'rgba(84, 96, 86, 0.18)');
    }
    g.addColorStop(1, 'rgba(27, 38, 33, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();

    // Wet moisture patches (lower roughness)
    const rg = rctx.createRadialGradient(cx, cy, 2, cx, cy, rad * 0.9);
    rg.addColorStop(0, pick > 0.55 ? 'rgba(32,32,32,0.45)' : 'rgba(120,120,120,0.35)');
    rg.addColorStop(1, 'rgba(82,82,82,0)');
    rctx.fillStyle = rg;
    rctx.beginPath(); rctx.arc(cx, cy, rad, 0, Math.PI * 2); rctx.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1.5, 1.2);
  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(1.5, 1.2);
  cachedWetFloor = { map, bumpMap: roughnessMap, roughnessMap };
  return cachedWetFloor;
}

export function getBathPinkWallMaterial(wireframe = false) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#ecd8dc', THREE.SRGBColorSpace),
    roughness: 0.90,
    metalness: 0.0,
    envMapIntensity: 0.18,
    wireframe,
  });
}

export function getBathTileMaterial(repeatX = 1.5, repeatY = 2.0, wireframe = false) {
  const { map, bumpMap, roughnessMap } = getBathTileTextures();
  const m = map.clone(); m.needsUpdate = true; m.repeat.set(repeatX, repeatY);
  const bm = bumpMap.clone(); bm.needsUpdate = true; bm.repeat.set(repeatX, repeatY);
  const rm = roughnessMap.clone(); rm.needsUpdate = true; rm.repeat.set(repeatX, repeatY);
  return new THREE.MeshStandardMaterial({
    map: m,
    bumpMap: bm,
    bumpScale: 0.004,
    roughnessMap: rm,
    roughness: 0.42,
    metalness: 0.02,
    envMapIntensity: 0.30,
    wireframe,
  });
}
