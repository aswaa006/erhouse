import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBedFrameModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_FRAME_001';
  const metal = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.42, metalness: 0.72, envMapIntensity: 0.4 });
  const W = 0.98, L = 1.92;
  // Side rails
  for (const sx of [-W / 2, W / 2]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, L), metal);
    rail.position.set(sx, 0.28, 0); g.add(rail);
  }
  // Head & foot tubular arches + 4 legs
  for (const [lz, hTop] of [[-L / 2, 0.68], [L / 2, 0.56]] as const) {
    for (const sx of [-W / 2, W / 2]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.014, hTop, 10), metal);
      leg.position.set(sx, hTop / 2, lz); g.add(leg);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, W, 10), metal);
    bar.rotation.z = Math.PI / 2; bar.position.set(0, hTop, lz); g.add(bar);
    const midBar = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, W, 8), metal);
    midBar.rotation.z = Math.PI / 2; midBar.position.set(0, 0.28, lz); g.add(midBar);
  }
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
