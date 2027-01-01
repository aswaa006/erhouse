import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createMirrorModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'MIRROR_001';
  const wood = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#bf9e78', THREE.SRGBColorSpace), roughness: 0.45 });
  const mirrorMat = new THREE.MeshPhysicalMaterial({ color: 0xcfd6d8, metalness: 0.94, roughness: 0.04, clearcoat: 1.0, envMapIntensity: 1.2 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.12, 0.14), wood); frame.position.set(0, 0.56, 0);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.96), mirrorMat); glass.position.set(0, 0.58, 0.072);
  g.add(frame, glass);
  return g;
}
