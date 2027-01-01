import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createLaundryBasketsModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'LAUNDRY_BASKETS_001';
  const bucketMat = new THREE.MeshStandardMaterial({ color: 0x3b689c, roughness: 0.45 });
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.32, 16), bucketMat);
  b1.position.set(0, 0.16, 0);
  b1.castShadow = true;
  g.add(b1);

  const clothColors = [0x1a7870, 0x526270, 0xe2c428, 0x8c2e28, 0x2c4a6e];
  for (let i = 0; i < clothColors.length; i++) {
    const mound = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 1), new THREE.MeshStandardMaterial({ color: clothColors[i], roughness: 0.88 }));
    mound.position.set((i % 2 - 0.5) * 0.10, 0.34 + i * 0.05, ((i + 1) % 2 - 0.5) * 0.08);
    mound.scale.set(1.2, 0.75, 1.0);
    g.add(mound);
  }

  // Two woven floor mats along Leg 2 floor (View 3)
  const mat1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.014, 0.52), new THREE.MeshStandardMaterial({ color: 0x545248, roughness: 0.92 }));
  mat1.position.set(-0.35, 0.007, 1.15);
  const mat2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.46), new THREE.MeshStandardMaterial({ color: 0x385e54, roughness: 0.92 }));
  mat2.position.set(-0.38, 0.007, 0.15);
  g.add(mat1, mat2);
  return g;
}
