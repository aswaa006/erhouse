import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDWALLWEST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_WALL_WEST_001';
  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8d8dc', THREE.SRGBColorSpace), roughness: 0.90, envMapIntensity: 0.18 });
  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, envMapIntensity: 0.25 });
  const w = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.95, 3.65), wallMat); w.position.set(0, 1.475, 0); w.receiveShadow = true; w.castShadow = true;
  const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 3.65), skirtMat); sk.position.set(0.09, 0.05, 0);
  g.add(w, sk);
  return g;
}
