import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createUpperLedgeItemsModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UPPER_LEDGE_ITEMS_001';
  const cartonMat = new THREE.MeshStandardMaterial({ color: 0xa4825a, roughness: 0.85 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xdce0e2, roughness: 0.45 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x202226, roughness: 0.5 });

  // Cardboard boxes on left/center of ledge (View 3 & 4)
  for (const [bz, w, h, d] of [
    [0.85, 0.36, 0.24, 0.42],
    [0.32, 0.42, 0.28, 0.46],
    [-0.12, 0.34, 0.22, 0.24],
  ] as [number, number, number, number][]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cartonMat);
    b.position.set(0, h / 2, bz);
    b.castShadow = true;
    g.add(b);
  }

  // Inverter / battery unit + stabilizer on right side of ledge (View 3 & 5)
  const inv = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.32, 0.26), whiteMat);
  inv.position.set(0, 0.16, -0.68);
  const stab = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.22), blackMat);
  stab.position.set(0, 0.06, -0.98);
  g.add(inv, stab);
  return g;
}
