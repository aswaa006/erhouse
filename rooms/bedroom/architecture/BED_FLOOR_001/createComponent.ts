import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function createTerrazzoTexture(): THREE.CanvasTexture {
  const tc = document.createElement('canvas'); tc.width = 256; tc.height = 256;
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
  const map = new THREE.CanvasTexture(tc); map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3.2, 3.6); map.anisotropy = 8;
  return map;
}

export function createBEDFLOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_FLOOR_001';
  const map = createTerrazzoTexture();
  const mat = new THREE.MeshStandardMaterial({ map, roughness: 0.56, metalness: 0.04, envMapIntensity: 0.28, wireframe: options.wireframe ?? false });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.08, 3.70), mat);
  floor.position.set(0.035, 0, 0);
  floor.receiveShadow = true;
  g.add(floor);
  return g;
}
