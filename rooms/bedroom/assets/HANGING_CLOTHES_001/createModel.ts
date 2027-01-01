import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createHangingClothesModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'HANGING_CLOTHES_001';
  const items = [
    [-0.22, 0.36, 0x26221e, 0.03], // belt
    [-0.08, 0.30, 0x2b3c7a, 0.09], // blue cloth
    [0.02, 0.34, 0xd49b28, 0.08],  // yellow cloth
    [0.14, 0.42, 0xb8384c, 0.11],  // red/pink garment
  ];
  for (const [x, h, col, w] of items) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), new THREE.MeshStandardMaterial({ color: col, roughness: 0.86 }));
    m.position.set(x, -h / 2, -0.03); m.castShadow = true; g.add(m);
  }
  return g;
}
