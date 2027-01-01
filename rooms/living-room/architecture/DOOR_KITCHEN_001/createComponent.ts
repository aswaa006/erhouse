import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createDOORKITCHEN001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'DOOR_KITCHEN_001';
  const greenMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#84b380', THREE.SRGBColorSpace), roughness: 0.44, metalness: 0.02, envMapIntensity: 0.252 });

  // Frame jambs & lintel
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.08, 0.06), greenMat); jambL.position.set(0, 1.04, -0.42);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.08, 0.06), greenMat); jambR.position.set(0, 1.04, 0.42);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.90), greenMat); lintel.position.set(0, 2.08, 0);
  group.add(jambL, jambR, lintel);

  // Open door leaf swung into kitchen (hinged on left jamb)
  const hinge = new THREE.Group();
  hinge.name = 'DOOR_KITCHEN_001_hinge';
  hinge.position.set(-0.07, 0, -0.39);
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.78, 2.02, 0.04), greenMat);
  leaf.position.set(-0.39, 1.01, 0);
  hinge.add(leaf);
  group.add(hinge);

  // Recessed kitchen alcove visible through doorway
  const tileMat = new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: 0.5 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.6, 1.6), tileMat);
  backWall.position.set(-1.35, 1.3, 0);
  const sideWall = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.6, 0.08), tileMat);
  sideWall.position.set(-0.7, 1.3, -0.78);
  const kFloor = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.06, 1.6), new THREE.MeshStandardMaterial({ color: 0x8f8776, roughness: 0.55 }));
  kFloor.position.set(-0.7, -0.03, 0);
  const counter = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.82, 1.45), new THREE.MeshStandardMaterial({ color: 0xc2b79e, roughness: 0.6 }));
  counter.position.set(-1.05, 0.41, 0);
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.58, 16), new THREE.MeshStandardMaterial({ color: 0xb93728, roughness: 0.45 }));
  cyl.position.set(-0.98, 0.29, -0.32);
  group.add(backWall, sideWall, kFloor, counter, cyl);

  return group;
}
