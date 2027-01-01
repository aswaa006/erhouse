import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createCalendarModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'calendar';
  const c = document.createElement('canvas'); c.width = 256; c.height = 384;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f5f2eb'; ctx.fillRect(0, 0, 256, 384);
  ctx.fillStyle = '#b9312a'; ctx.fillRect(10, 12, 236, 36);
  ctx.fillStyle = '#222'; ctx.font = 'bold 20px monospace';
  for (let r = 0; r < 5; r++) ctx.fillText('1  8 15 22 29', 24, 110 + r * 42);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.56, 0.38), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
  g.add(sheet);
  return g;
}
