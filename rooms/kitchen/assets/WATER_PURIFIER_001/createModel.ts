import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createWaterPurifierModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WATER_PURIFIER_001';
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x1b4588, roughness: 0.38 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xeef0f2, roughness: 0.35 });
  const coverMat = new THREE.MeshPhysicalMaterial({ color: 0xdce8f4, roughness: 0.15, transparent: true, opacity: 0.38 });

  const backplate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.48, 0.42), blueMat);
  backplate.position.set(0, 0, 0);
  const topHood = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.42), blueMat);
  topHood.position.set(-0.08, 0.20, 0);
  g.add(backplate, topHood);

  for (const cz of [-0.12, 0.0, 0.12]) {
    const cart = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.30, 14), whiteMat);
    cart.position.set(-0.08, -0.02, cz);
    g.add(cart);
  }
  const cover = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.46, 0.43), coverMat);
  cover.position.set(-0.085, 0, 0);
  g.add(cover);
  return g;
}
