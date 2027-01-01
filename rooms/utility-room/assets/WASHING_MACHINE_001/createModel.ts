import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createWashingMachineModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WASHING_MACHINE_001';
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x222428, metalness: 0.45, roughness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0e1114, roughness: 0.12, metalness: 0.15, clearcoat: 0.8 });
  const standMat = new THREE.MeshStandardMaterial({ color: 0xd4cfc2, roughness: 0.48 });

  // Caster trolley stand
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.62), standMat);
  stand.position.set(0, 0.05, 0);
  g.add(stand);
  for (const wx of [-0.26, 0.26]) {
    for (const wz of [-0.26, 0.26]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 10), bodyMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.025, wz);
      g.add(wheel);
    }
  }

  // Main body (0.60 x 0.84 x 0.58)
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.84, 0.58), bodyMat);
  body.position.set(0, 0.49, 0);
  body.castShadow = true; body.receiveShadow = true;
  g.add(body);

  // Circular front-loading door + outer ring
  const doorRing = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.028, 12, 24), bodyMat);
  doorRing.position.set(0, 0.46, 0.295);
  const doorGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.03, 24), glassMat);
  doorGlass.rotation.x = Math.PI / 2;
  doorGlass.position.set(0, 0.46, 0.29);
  g.add(doorRing, doorGlass);

  // Separate openable detergent drawer (top-left) + dial
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.14), bodyMat);
  drawer.name = 'WASHING_MACHINE_DRAWER';
  drawer.position.set(-0.19, 0.82, 0.26);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.025, 14), bodyMat);
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0.0, 0.82, 0.30);
  // Energy sticker (top-right)
  const sticker = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.11, 0.005), new THREE.MeshStandardMaterial({ color: 0xd6b848, roughness: 0.5 }));
  sticker.position.set(0.21, 0.65, 0.294);
  g.add(drawer, dial, sticker);
  return g;
}
