import * as THREE from 'three';

export function createToiletTapModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_TAP_001';
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcfd4db, roughness: 0.2, metalness: 0.92 });

  const esc = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 16), chromeMat);
  esc.rotation.x = Math.PI / 2;
  esc.position.set(0, 0, 0.007);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.075, 12), chromeMat);
  neck.rotation.x = Math.PI / 2;
  neck.position.set(0, 0, 0.045);

  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.042, 12), chromeMat);
  spout.position.set(0, -0.02, 0.078);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.012, 0.028, 12), chromeMat);
  stem.position.set(0, 0.020, 0.052);

  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.010, 0.015), chromeMat);
  lever.position.set(0, 0.036, 0.052);

  g.add(esc, neck, spout, stem, lever);
  return g;
}
