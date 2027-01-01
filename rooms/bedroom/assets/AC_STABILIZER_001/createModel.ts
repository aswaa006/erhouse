import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createAcStabilizerModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'AC_STABILIZER_001';
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.12), new THREE.MeshStandardMaterial({ color: 0xe2e0d8, roughness: 0.45 }));
  g.add(m); return g;
}
