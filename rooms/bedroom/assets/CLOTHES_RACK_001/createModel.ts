import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createClothesRackModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'CLOTHES_RACK_001';
  const black = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.45, metalness: 0.6 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.035, 0.025), black);
  g.add(bar);
  for (let i = -2; i <= 2; i++) {
    const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 8), black);
    peg.rotation.x = Math.PI / 2; peg.position.set(i * 0.11, 0, -0.025); g.add(peg);
  }
  return g;
}
