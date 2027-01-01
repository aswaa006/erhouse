import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createMedalsModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'medals';
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9ad26, metalness: 0.85, roughness: 0.25 });
  const colors = [0xc22b2b, 0x224499, 0x1a1c20, 0x2b7a3d];
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.26, 0.022), new THREE.MeshStandardMaterial({ color: colors[i] }));
    rib.position.set(0.01, -0.13, i * 0.032 - 0.045);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.008, 16), gold);
    disc.rotation.z = Math.PI / 2; disc.position.set(0.014, -0.27, i * 0.032 - 0.045);
    g.add(rib, disc);
  }
  return g;
}
