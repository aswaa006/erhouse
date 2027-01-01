import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createWoodenDeskModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WOODEN_DESK_001';
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xa6723e, roughness: 0.52 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c1e20, roughness: 0.55 });

  // Top + side panels + back apron
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.035, 0.50), woodMat);
  top.position.set(0, 0.72, 0);
  top.castShadow = true; top.receiveShadow = true;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.70, 0.46), woodMat); sideL.position.set(-0.44, 0.35, 0);
  const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.70, 0.46), woodMat); sideR.position.set(0.44, 0.35, 0);
  const sideMid = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.70, 0.44), woodMat); sideMid.position.set(-0.08, 0.35, 0);
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.44), woodMat); drawer.position.set(-0.26, 0.62, 0);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), woodMat); knob.position.set(-0.26, 0.62, 0.23);
  const kbTray = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.025, 0.32), woodMat); kbTray.position.set(0.18, 0.63, 0.04);
  // CPU tower inside left bay
  const cpu = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.42, 0.40), darkMat);
  cpu.position.set(-0.26, 0.23, 0);
  g.add(top, sideL, sideR, sideMid, drawer, knob, kbTray, cpu);
  return g;
}
