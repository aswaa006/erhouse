import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createFoldedBlanketModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'FOLDED_BLANKET_001';
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#9bb0bc', THREE.SRGBColorSpace), roughness: 0.88 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.44), mat);
  m.position.set(0, 0.035, 0); m.castShadow = true; g.add(m);
  return g;
}
