import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createFloorBagModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'FLOOR_BAG_001';
  const bagMat = new THREE.MeshStandardMaterial({ color: 0x2c323a, roughness: 0.85 });
  const stoolMat = new THREE.MeshStandardMaterial({ color: 0xd6c8b2, roughness: 0.45 });

  // Patterned dark duffel bag on floor (View 3 & 5)
  const bag = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.34), bagMat);
  bag.position.set(0, 0.14, 0);
  bag.castShadow = true;
  g.add(bag);

  // Small beige plastic stool between fridge and cupboard (View 3)
  const stoolTop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.28), stoolMat);
  stoolTop.position.set(-0.62, 0.44, -0.82);
  g.add(stoolTop);
  for (const lx of [-0.74, -0.50]) {
    for (const lz of [-0.93, -0.71]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.44, 10), stoolMat);
      leg.position.set(lx, 0.22, lz);
      g.add(leg);
    }
  }
  return g;
}
