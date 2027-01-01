import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
function createMatTexture(): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement('canvas'); c.width = s; c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#5e88a6'; ctx.fillRect(0, 0, s, s);
  const cols = ['#d98236', '#e6c84c', '#c94c6a', '#5ca864'];
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath(); ctx.arc(((i * 53) % 230) + 12, ((i * 97) % 230) + 12, 11, 0, Math.PI * 2); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function createFloorMatModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'FLOOR_MAT_001';
  const mat = new THREE.MeshStandardMaterial({ map: createMatTexture(), roughness: 0.86 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.03, 1.70), mat);
  m.position.set(0, 0.015, 0); m.receiveShadow = true; g.add(m);
  return g;
}
