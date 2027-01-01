import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createMattressModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'MATTRESS_001';
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6e1e2b', THREE.SRGBColorSpace), roughness: 0.84, envMapIntensity: 0.2 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.14, 1.88), mat);
  m.position.set(0, 0.07, 0); m.castShadow = true; m.receiveShadow = true;
  g.add(m);
  return g;
}
