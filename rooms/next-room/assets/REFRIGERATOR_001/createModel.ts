import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createRefrigeratorModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'REFRIGERATOR_001';
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3b3e42, metalness: 0.45, roughness: 0.38 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x45494e, metalness: 0.52, roughness: 0.30 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x26282a, metalness: 0.35, roughness: 0.45 });
  const clothMat = new THREE.MeshStandardMaterial({ color: 0x9e9c92, roughness: 0.88 });

  // Main body + slightly rounded/beveled front door
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.34, 0.58), bodyMat);
  body.position.set(0, 0.69, 0);
  body.castShadow = true; body.receiveShadow = true;
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.32, 0.045), doorMat);
  door.position.set(0, 0.69, -0.31);
  door.castShadow = true;
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.46, 0.045), handleMat);
  handle.position.set(0.21, 0.92, -0.345);
  g.add(body, door, handle);

  // 4 feet
  for (const fx of [-0.23, 0.23]) {
    for (const fz of [-0.23, 0.23]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10), handleMat);
      foot.position.set(fx, 0.015, fz);
      g.add(foot);
    }
  }

  // Energy-star & blue stickers on front door (View 4)
  const sticker1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.005), new THREE.MeshStandardMaterial({ color: 0xd9c282, roughness: 0.5 }));
  sticker1.position.set(-0.18, 1.12, -0.335);
  const sticker2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.005), new THREE.MeshStandardMaterial({ color: 0x3b78b8, roughness: 0.5 }));
  sticker2.position.set(-0.18, 0.97, -0.335);
  g.add(sticker1, sticker2);

  // Top cloth cover with side pocket flaps (View 1 & 3)
  const coverTop = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.015, 0.60), clothMat);
  coverTop.position.set(0, 1.368, 0);
  const flapL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.28, 0.56), clothMat);
  flapL.position.set(-0.295, 1.23, 0);
  const flapR = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.28, 0.56), clothMat);
  flapR.position.set(0.295, 1.23, 0);
  g.add(coverTop, flapL, flapR);
  return g;
}
