import * as THREE from 'three';
import { addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createPlasticArmchairModel(options: ModelOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'plastic_armchair';
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color().setStyle('#bfa87a', THREE.SRGBColorSpace),
    roughness: 0.38,
    metalness: 0.02,
    clearcoat: 0.25,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.35,
    wireframe: options.wireframe ?? false,
  });

  // Seat base (0.46 x 0.44 at y = 0.43)
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.035, 0.44), mat);
  seat.position.set(0, 0.43, 0);
  group.add(seat);

  // 4 tapered angled legs
  for (const [lx, lz, rx, rz] of [[-0.20, -0.19, -0.08, 0.08], [0.20, -0.19, -0.08, -0.08], [-0.20, 0.19, 0.08, 0.08], [0.20, 0.19, 0.08, -0.08]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.014, 0.44, 10), mat);
    leg.position.set(lx, 0.215, lz);
    leg.rotation.set(rx, 0, rz);
    group.add(leg);
  }

  // Slatted backrest (tilted slightly back)
  const backGroup = new THREE.Group();
  backGroup.position.set(0, 0.44, -0.20);
  backGroup.rotation.x = -0.14;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.48, 0.03), mat); sideL.position.set(-0.21, 0.24, 0);
  const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.48, 0.03), mat); sideR.position.set(0.21, 0.24, 0);
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.055, 0.035), mat); topRail.position.set(0, 0.47, 0);
  backGroup.add(sideL, sideR, topRail);
  for (let i = -3; i <= 3; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.44, 0.018), mat);
    slat.position.set(i * 0.052, 0.23, 0);
    backGroup.add(slat);
  }
  group.add(backGroup);

  // Armrests
  for (const sx of [-0.22, 0.22]) {
    const armTop = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.026, 0.40), mat);
    armTop.position.set(sx, 0.62, -0.01);
    const armPost = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.19, 0.04), mat);
    armPost.position.set(sx, 0.525, 0.17);
    group.add(armTop, armPost);
  }

  addFloorContactShadow(group, 0.68, 0.68);
  group.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = options.castShadow ?? true; o.receiveShadow = options.receiveShadow ?? true; } });
  return group;
}
