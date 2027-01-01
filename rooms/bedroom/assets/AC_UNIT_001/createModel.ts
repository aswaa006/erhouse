import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createAcUnitModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'AC_UNIT_001';
  const white = new THREE.MeshPhysicalMaterial({ color: 0xe8e8e4, roughness: 0.34, clearcoat: 0.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.28, 0.20), white);
  const vent = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.05, 0.03), new THREE.MeshStandardMaterial({ color: 0x2a2d32 }));
  vent.position.set(0, -0.09, 0.095);
  g.add(body, vent);
  return g;
}
