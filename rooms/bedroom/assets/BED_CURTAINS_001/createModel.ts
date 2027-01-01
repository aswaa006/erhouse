import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
function createOliveCurtainTex(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const s = 256;
  const c = document.createElement('canvas'); c.width = s; c.height = s;
  const ctx = c.getContext('2d')!;
  const b = document.createElement('canvas'); b.width = s; b.height = s;
  const bCtx = b.getContext('2d')!;
  for (let x = 0; x < s; x++) {
    const fold = Math.sin((x / s) * Math.PI * 10);
    const v = Math.round(78 + fold * 22);
    ctx.fillStyle = `rgb(${v}, ${Math.round(v * 1.06)}, ${Math.round(v * 0.68)})`;
    ctx.fillRect(x, 0, 1, s);
    const bv = Math.round(128 + fold * 85);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`; bCtx.fillRect(x, 0, 1, s);
  }
  ctx.strokeStyle = 'rgba(180, 190, 145, 0.25)'; ctx.lineWidth = 2;
  for (let y = 16; y < s; y += 32) {
    for (let x = 16; x < s; x += 32) { ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 1.5); ctx.stroke(); }
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}
export function createBedCurtainsModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_CURTAINS_001';
  const { map, bumpMap } = createOliveCurtainTex();
  const mat = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 0.012, roughness: 0.88, envMapIntensity: 0.16 });
  // Left fuller curtain + right gathered curtain matching Image 6
  const cL = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.80, 0.06), mat); cL.position.set(-0.46, 0, 0);
  const cR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.80, 0.06), mat); cR.position.set(0.64, 0, 0);
  g.add(cL, cR);
  return g;
}
