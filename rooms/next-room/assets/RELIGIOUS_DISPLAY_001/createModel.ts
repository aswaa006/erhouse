import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createReligiousDisplayModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'RELIGIOUS_DISPLAY_001';
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x6e5438, roughness: 0.45 });
  const artMat = new THREE.MeshStandardMaterial({ color: 0x8e5c42, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xc8a248, metalness: 0.78, roughness: 0.32 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x267a54, roughness: 0.55 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.6 });
  const cartonMat = new THREE.MeshStandardMaterial({ color: 0x9c7c56, roughness: 0.85 });

  // Shelf 4 (top, y = 1.815): upright books & boxes (View 2)
  for (let i = 0; i < 4; i++) {
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.24, 0.16), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x1e242b : 0x5c382c, roughness: 0.7 }));
    bk.position.set(-0.56 + i * 0.042, 1.935, -0.06);
    g.add(bk);
  }
  const topBag = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.16), new THREE.MeshStandardMaterial({ color: 0xe6c864, roughness: 0.8 }));
  topBag.position.set(0.34, 1.875, -0.06);
  g.add(topBag);

  // Shelf 3 (y = 1.355): spice bottles + green woven basket (View 2)
  const basketG = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.19, 0.16), greenMat);
  basketG.position.set(0.35, 1.45, -0.05);
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.14, 10), new THREE.MeshStandardMaterial({ color: 0xc86428, roughness: 0.4 }));
  b1.position.set(0.08, 1.425, -0.05);
  g.add(basketG, b1);

  // Shelf 2 (y = 0.875): wide framed religious picture + small gold idols (View 1 & 2)
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 0.025), frameMat);
  frame.position.set(-0.08, 1.05, -0.14);
  const art = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.28, 0.028), artMat);
  art.position.set(-0.08, 1.05, -0.138);
  const idol1 = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.16, 12), goldMat);
  idol1.position.set(-0.56, 0.955, -0.06);
  const idol2 = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.09, 10), goldMat);
  idol2.position.set(-0.10, 0.92, -0.04);
  g.add(frame, art, idol1, idol2);

  // Shelf 1 (bottom, y = 0.415): cardboard boxes & black woven basket (View 2)
  const box1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.18), cartonMat);
  box1.position.set(-0.42, 0.505, -0.05);
  const basketB = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.18), blackMat);
  basketB.position.set(0.32, 0.515, -0.05);
  g.add(box1, basketB);
  return g;
}
