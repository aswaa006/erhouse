import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')!];
}

let cachedTerrazzo: THREE.CanvasTexture | null = null;
export function getTerrazzoTexture(): THREE.CanvasTexture {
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
  tex.repeat.set(3.2, 2.7);
  cachedTerrazzo = tex;
  return cachedTerrazzo;
}

export function getPinkWallMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#efd8da', THREE.SRGBColorSpace),
    roughness: 0.88,
    envMapIntensity: 0.18,
  });
}

export function getGreenSkirtMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace),
    roughness: 0.48,
    envMapIntensity: 0.25,
  });
}

export function getDarkShelfMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0x1d1f21,
    roughness: 0.34,
    metalness: 0.08,
  });
}
