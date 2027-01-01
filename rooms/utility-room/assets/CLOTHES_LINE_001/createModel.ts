import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createClothesLineModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'CLOTHES_LINE_001';
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 2.65, 6), new THREE.MeshStandardMaterial({ color: 0xd95826, roughness: 0.65 }));
  cord.rotation.x = Math.PI / 2;
  g.add(cord);

  // Hanging white towels, yellow garment, dark cloth near far window (View 2 & 3)
  const items: [number, number, number, number][] = [
    [-0.95, 0.24, 0.44, 0xf2efe8],
    [-0.72, 0.22, 0.40, 0xeae6dc],
    [-0.48, 0.22, 0.46, 0xd9a828],
    [-0.32, 0.18, 0.36, 0x262a30],
  ];
  for (const [cz, w, h, col] of items) {
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.04, h, w), new THREE.MeshStandardMaterial({ color: col, roughness: 0.88 }));
    cloth.position.set(0, -h / 2, cz);
    cloth.castShadow = true;
    g.add(cloth);
  }
  return g;
}
