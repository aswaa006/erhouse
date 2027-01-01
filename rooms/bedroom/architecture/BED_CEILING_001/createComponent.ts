import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDCEILING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_CEILING_001';
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#dfd2d0', THREE.SRGBColorSpace), roughness: 0.94, envMapIntensity: 0.15 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(3.41, 0.1, 3.81), mat);
  m.receiveShadow = true; g.add(m);
  return g;
}
