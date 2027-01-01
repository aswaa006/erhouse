import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createWallClockModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'wall_clock';
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.035, 24), new THREE.MeshStandardMaterial({ color: 0x7c746a, roughness: 0.5 }));
  rim.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 24), new THREE.MeshStandardMaterial({ color: 0xf4f0e4, roughness: 0.7 }));
  face.rotation.x = Math.PI / 2;
  g.add(rim, face);
  return g;
}
