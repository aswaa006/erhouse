import * as THREE from 'three';

export function createToiletLightModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_LIGHT_001';
  const baseMat = new THREE.MeshStandardMaterial({ color: 0xe6e8ec, roughness: 0.45 });
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf6f8ff, emissiveIntensity: 1.6 });

  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.025, 14), baseMat);
  holder.rotation.x = Math.PI / 2;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 12), bulbMat);
  bulb.position.set(0, 0, 0.034);
  g.add(holder, bulb);
  return g;
}
