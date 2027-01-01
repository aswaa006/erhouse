import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDDOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_DOOR_001';
  const greenMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#84b380', THREE.SRGBColorSpace), roughness: 0.44, envMapIntensity: 0.25 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xc2c6cc, metalness: 0.85, roughness: 0.25 });

  // Outer green door frame (wraps BED_WALL_EAST_001 cleanly without coplanar z-fighting)
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.075, 0.20), greenMat); jambL.position.set(-0.405, 1.0375, 0);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.075, 0.20), greenMat); jambR.position.set(0.405, 1.0375, 0);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.06, 0.20), greenMat); lintel.position.set(0, 2.045, 0);
  g.add(jambL, jambR, lintel);

  // Hinged door leaf on LEFT jamb, swung open ~82 deg into bedroom (-Z)
  const hingePivot = new THREE.Group();
  hingePivot.name = 'BED_DOOR_001_hinge';
  hingePivot.position.set(-0.38, 0, -0.05);
  hingePivot.rotation.y = 1.42;
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 2.02, 0.045), greenMat);
  leaf.position.set(0.38, 1.01, 0);
  leaf.castShadow = true; leaf.receiveShadow = true;
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.09), metalMat);
  handle.position.set(0.68, 0.98, 0);
  hingePivot.add(leaf, handle);
  g.add(hingePivot);
  return g;
}
