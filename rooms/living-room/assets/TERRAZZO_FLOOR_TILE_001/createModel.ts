import * as THREE from 'three';

let cachedTerrazzo: THREE.CanvasTexture | null = null;
export function getUnifiedTerrazzoTexture(): THREE.CanvasTexture {
  if (cachedTerrazzo) return cachedTerrazzo;
  const tc = document.createElement('canvas');
  tc.width = 256; tc.height = 256;
  const tctx = tc.getContext('2d')!;
  tctx.fillStyle = '#97927e';
  tctx.fillRect(0, 0, 256, 256);
  const pal = ['#676254', '#c5c0ae', '#464338', '#b0a790', '#7e7866'];
  let seed = 31;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 1400; i++) {
    tctx.fillStyle = pal[Math.floor(rand() * pal.length)];
    const s = 1 + rand() * 3.2;
    tctx.fillRect(rand() * 256, rand() * 256, s, s * (0.6 + rand() * 0.7));
  }
  const tex = new THREE.CanvasTexture(tc);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.6, 1.6);
  cachedTerrazzo = tex;
  return cachedTerrazzo;
}

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createTerrazzoFloorTileModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TERRAZZO_FLOOR_TILE_001';
  const mat = new THREE.MeshStandardMaterial({
    map: getUnifiedTerrazzoTexture(),
    roughness: 0.56,
    metalness: 0.04,
    envMapIntensity: 0.28,
  });
  const tile = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.015, 1.0), mat);
  tile.position.set(0, 0.0075, 0);
  tile.receiveShadow = true;
  g.add(tile);
  return g;
}
