import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createTowelRodModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'TOWEL_ROD_001';
  const steel = new THREE.MeshStandardMaterial({ color: 0xd0d5dc, metalness: 0.90, roughness: 0.18 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 12), steel);
  rod.rotation.x = Math.PI / 2; rod.position.set(-0.07, 0, 0);
  g.add(rod);
  for (const z of [-0.34, 0.34]) {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.07, 10), steel);
    br.rotation.z = Math.PI / 2; br.position.set(-0.035, 0, z); g.add(br);
  }
  return g;
}
