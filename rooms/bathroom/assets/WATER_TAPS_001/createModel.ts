import * as THREE from 'three';

export function createWaterTapsModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WATER_TAPS_001';
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd0d5dc, roughness: 0.18, metalness: 0.92 });

  for (const xOff of [-0.09, 0.09]) {
    const tap = new THREE.Group();
    const esc = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.015, 16), chromeMat);
    esc.rotation.x = Math.PI / 2;
    esc.position.set(xOff, 0, 0.007);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.08, 12), chromeMat);
    neck.rotation.x = Math.PI / 2;
    neck.position.set(xOff, 0, 0.048);

    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.010, 0.045, 12), chromeMat);
    spout.position.set(xOff, -0.02, 0.082);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.012, 0.032, 12), chromeMat);
    stem.position.set(xOff, 0.022, 0.055);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, 0.016), chromeMat);
    handle.position.set(xOff, 0.040, 0.055);

    tap.add(esc, neck, spout, stem, handle);
    g.add(tap);
  }
  return g;
}
