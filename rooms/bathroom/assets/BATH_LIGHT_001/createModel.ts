import * as THREE from 'three';

export function createBathLightModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'BATH_LIGHT_001';
  const baseMat = new THREE.MeshStandardMaterial({ color: 0xe6e8ec, roughness: 0.45 });
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf6f8ff, emissiveIntensity: 1.6 });

  const holder = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.03), baseMat);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), bulbMat);
  bulb.position.set(0, -0.01, 0.038);
  g.add(holder, bulb);
  return g;
}
