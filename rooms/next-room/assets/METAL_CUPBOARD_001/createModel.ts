import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createMetalCupboardModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'METAL_CUPBOARD_001';
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.55, roughness: 0.36 });
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x52565c, metalness: 0.6, roughness: 0.4 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdce0e5, metalness: 0.88, roughness: 0.20 });

  // Tall steel almirah body (0.92 x 1.80 x 0.48) on 0.08m legs
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.80, 0.48), metalMat);
  body.position.set(0, 0.98, 0);
  body.castShadow = true; body.receiveShadow = true;
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.01, 1.76, 0.01), seamMat);
  seam.position.set(0, 0.98, 0.242);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.03), chromeMat);
  handle.position.set(0.08, 1.02, 0.255);
  const lock = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.015, 12), chromeMat);
  lock.rotation.x = Math.PI / 2;
  lock.position.set(0.05, 0.94, 0.245);
  g.add(body, seam, handle, lock);

  for (const lx of [-0.40, 0.40]) {
    for (const lz of [-0.19, 0.19]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.06), metalMat);
      leg.position.set(lx, 0.04, lz);
      g.add(leg);
    }
  }
  return g;
}
