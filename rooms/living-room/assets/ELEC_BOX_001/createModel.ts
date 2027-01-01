import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createElectricalBoxModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'electrical_box';
  const white = new THREE.MeshStandardMaterial({ color: 0xe6e5df, roughness: 0.45, metalness: 0.25 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.42), white);
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.03), new THREE.MeshStandardMaterial({ color: 0x1e2022 }));
  latch.position.set(0.075, 0.0, 0.14);
  g.add(box, latch);
  return g;
}
