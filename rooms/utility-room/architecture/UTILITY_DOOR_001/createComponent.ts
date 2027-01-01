import * as THREE from 'three';
import { getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYDOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_DOOR_001';
  const greenMat = getGreenTrimMaterial();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xc0c5cb, metalness: 0.85, roughness: 0.25 });

  // Green frame + paneled bathroom door (0.17m deep wraps 0.14m wall cleanly without coplanar z-fighting)
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.075, 0.17), greenMat); jambL.position.set(-0.355, 1.0375, 0);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.075, 0.17), greenMat); jambR.position.set(0.355, 1.0375, 0);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.755, 0.06, 0.17), greenMat); lintel.position.set(0, 2.045, 0);
  const hinge = new THREE.Group();
  hinge.name = 'UTILITY_DOOR_hinge';
  hinge.position.set(-0.335, 0, -0.02);
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.67, 2.01, 0.04), greenMat); leaf.position.set(0.335, 1.005, 0);
  const panelTop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.72, 0.056), greenMat); panelTop.position.set(0.335, 1.52, 0);
  const panelBot = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.78, 0.056), greenMat); panelBot.position.set(0.335, 0.60, 0);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.05), metalMat); handle.position.set(0.605, 0.98, -0.04);
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.03), metalMat); latch.position.set(0.565, 0.82, -0.035);
  hinge.add(leaf, panelTop, panelBot, handle, latch);
  g.add(jambL, jambR, lintel, hinge);
  return g;
}
