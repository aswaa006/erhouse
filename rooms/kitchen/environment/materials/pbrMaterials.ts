import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

let cachedWallTiles: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } | null = null;
export function getKitchenTileTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  if (cachedWallTiles) return cachedWallTiles;
  const [c, ctx] = makeCanvas(512, 512);
  const [bc, bctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#c4c2c0';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#d0d0d0';
  bctx.fillRect(0, 0, 512, 512);

  const cols = 4;
  const rows = 4;
  const tw = 512 / cols;
  const th = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * tw;
      const y = r * th;
      const shade = 192 + ((r * 7 + col * 13) % 14);
      ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade - 4})`;
      ctx.fillRect(x + 2, y + 2, tw - 4, th - 4);
      // Subtle marble swirl
      ctx.strokeStyle = 'rgba(155,150,148,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + th * 0.3);
      ctx.bezierCurveTo(x + tw * 0.4, y + th * 0.15, x + tw * 0.6, y + th * 0.8, x + tw - 10, y + th * 0.65);
      ctx.stroke();

      // Grout lines
      ctx.strokeStyle = '#9a9692';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 1, y + 1, tw - 2, th - 2);
      bctx.strokeStyle = '#606060';
      bctx.lineWidth = 3;
      bctx.strokeRect(x + 1, y + 1, tw - 2, th - 2);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2.2, 1.5);
  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2.2, 1.5);
  cachedWallTiles = { map, bumpMap };
  return cachedWallTiles;
}

let cachedTerrazzo: THREE.CanvasTexture | null = null;
export function getKitchenTerrazzoTexture(): THREE.CanvasTexture {
  if (cachedTerrazzo) return cachedTerrazzo;
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#97927e';
  ctx.fillRect(0, 0, 256, 256);
  const palette = ['#676254', '#c5c0ae', '#464338', '#b0a790', '#7e7866'];
  let seed = 31;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
    const s = 1 + rand() * 3.2;
    ctx.fillRect(rand() * 256, rand() * 256, s, s * (0.6 + rand() * 0.7));
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.2, 2.6);
  cachedTerrazzo = tex;
  return cachedTerrazzo;
}

let cachedStone: THREE.CanvasTexture | null = null;
export function getBlackStoneTexture(): THREE.CanvasTexture {
  if (cachedStone) return cachedStone;
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#1c1f21';
  ctx.fillRect(0, 0, 256, 256);
  let seed = 99;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(130,140,145,0.08)';
    ctx.fillRect(rand() * 256, rand() * 256, 1 + rand() * 3, 1 + rand() * 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cachedStone = tex;
  return cachedStone;
}

export function getSteelMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xd2d6dc,
    metalness: 0.82,
    roughness: 0.28,
    envMapIntensity: 0.75,
  });
}

export function getPinkWallMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#efd8d8', THREE.SRGBColorSpace),
    roughness: 0.88,
    envMapIntensity: 0.18,
  });
}

export function getGreenTrimMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#7ea979', THREE.SRGBColorSpace),
    roughness: 0.45,
    metalness: 0.02,
    envMapIntensity: 0.25,
  });
}
