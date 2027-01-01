import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function createFloralPillowTexture(): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement('canvas'); c.width = s; c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e5dcc3'; ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = '#d96a26';
  ctx.beginPath(); ctx.arc(128, 128, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4f7a3e';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath(); ctx.ellipse(128 + Math.cos(a) * 34, 128 + Math.sin(a) * 34, 14, 7, a, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPillowModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'PILLOW_001';
  const mat = new THREE.MeshStandardMaterial({ map: createFloralPillowTexture(), roughness: 0.85, envMapIntensity: 0.18 });
  const geom = new THREE.SphereGeometry(0.24, 20, 14);
  geom.scale(1.15, 0.36, 0.78);
  const p = new THREE.Mesh(geom, mat); p.position.set(0, 0.06, 0);
  p.castShadow = true; p.receiveShadow = true;
  g.add(p);
  return g;
}
