import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createMirrorShelfModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'MIRROR_SHELF_001';
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x7da878, roughness: 0.45 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xc2d0d4, metalness: 0.85, roughness: 0.12 });

  // Arched green mirror frame + glass
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.03), greenMat);
  frame.position.set(0, 0.24, 0);
  const archTop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 18, 1, false, 0, Math.PI), greenMat);
  archTop.rotation.x = Math.PI / 2;
  archTop.rotation.z = Math.PI / 2;
  archTop.position.set(0, 0.46, 0);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.38, 0.034), glassMat);
  glass.position.set(0, 0.24, 0.002);

  // Small supporting shelf + toothpaste/brushes
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.025, 0.12), greenMat);
  shelf.position.set(0, 0.0, 0.06);
  const paste = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.04), new THREE.MeshStandardMaterial({ color: 0xc83228, roughness: 0.5 }));
  paste.position.set(0.06, 0.03, 0.06);
  g.add(frame, archTop, glass, shelf, paste);
  return g;
}
