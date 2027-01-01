import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createWashbasinModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WASHBASIN_001';
  const maroonMat = new THREE.MeshPhysicalMaterial({ color: 0x5c243c, roughness: 0.26, clearcoat: 0.65 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd4d8de, metalness: 0.88, roughness: 0.20 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0xc8c4b8, roughness: 0.55 });

  // Basin outer bowl + curved rim
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.14, 0.18, 22), maroonMat);
  bowl.position.set(0, 0, 0);
  bowl.castShadow = true;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 10, 22), maroonMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(0, 0.09, 0);
  const backSplash = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.04), maroonMat);
  backSplash.position.set(0, 0.12, -0.22);
  g.add(bowl, rim, backSplash);

  // Chrome faucet + drainpipe underneath
  const tapBase = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.09, 10), chromeMat);
  tapBase.position.set(0, 0.14, -0.17);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 10), chromeMat);
  spout.rotation.x = Math.PI / 2;
  spout.position.set(0, 0.17, -0.11);
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.42, 10), pipeMat);
  drain.position.set(0, -0.28, -0.04);
  g.add(tapBase, spout, drain);
  return g;
}
