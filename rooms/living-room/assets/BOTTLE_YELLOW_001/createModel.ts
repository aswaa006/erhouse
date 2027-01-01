import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createYellowBottleModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'yellow_bottle';
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#f0b618', THREE.SRGBColorSpace), roughness: 0.35 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.21, 16), mat); body.position.set(0, 0.105, 0);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.03, 12), mat); cap.position.set(0, 0.225, 0);
  g.add(body, cap);
  return g;
}
