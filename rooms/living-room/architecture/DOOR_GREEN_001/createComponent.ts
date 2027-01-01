import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createDOORGREEN001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'DOOR_GREEN_001';
  const greenMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#84b380', THREE.SRGBColorSpace), roughness: 0.44, metalness: 0.02, envMapIntensity: 0.25 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xc0c5cb, metalness: 0.85, roughness: 0.25 });

  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.20, 2.075, 0.05), greenMat); jambL.position.set(-0.08, 1.0375, -0.405);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.20, 2.075, 0.05), greenMat); jambR.position.set(-0.08, 1.0375, 0.405);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.06, 0.86), greenMat); lintel.position.set(-0.08, 2.045, 0);
  const hinge = new THREE.Group();
  hinge.name = 'DOOR_GREEN_001_hinge';
  hinge.position.set(-0.02, 0, 0.39);
  hinge.rotation.y = 1.42;
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.02, 0.78), greenMat); leaf.position.set(0, 1.01, -0.39);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.11), metalMat); handle.position.set(0.04, 0.98, -0.69);
  hinge.add(leaf, handle);
  group.add(jambL, jambR, lintel, hinge);
  return group;
}
