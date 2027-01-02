import * as THREE from 'three';
import { getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENDOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_DOOR_001';
  const greenMat = getGreenTrimMaterial();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x3b3f44, metalness: 0.75, roughness: 0.35 });

  // Green doorway frame (wraps WALL_WEST_001 + KITCHEN_WALL_EAST_001 cleanly without coplanar z-fighting)
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.20, 2.075, 0.05), greenMat); jambL.position.set(-0.08, 1.0375, -0.405);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.20, 2.075, 0.05), greenMat); jambR.position.set(-0.08, 1.0375, 0.405);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.06, 0.86), greenMat); lintel.position.set(-0.08, 2.045, 0);
  g.add(jambL, jambR, lintel);

  // Double inward-swinging hinged green doors (View 1 & 2)
  const hingeL = new THREE.Group();
  hingeL.name = 'KITCHEN_DOOR_001_hinge_l';
  hingeL.position.set(-0.06, 0, -0.39);
  hingeL.rotation.y = 0.06;
  const leafL = new THREE.Mesh(new THREE.BoxGeometry(0.39, 2.02, 0.04), greenMat);
  leafL.position.set(-0.195, 1.01, 0);
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.03), metalMat);
  latch.position.set(-0.32, 1.02, -0.025);
  hingeL.add(leafL, latch);

  const hingeR = new THREE.Group();
  hingeR.name = 'KITCHEN_DOOR_001_hinge_r';
  hingeR.position.set(-0.06, 0, 0.39);
  hingeR.rotation.y = -0.06;
  const leafR = new THREE.Mesh(new THREE.BoxGeometry(0.39, 2.02, 0.04), greenMat);
  leafR.position.set(-0.195, 1.01, 0);
  hingeR.add(leafR);

  g.add(hingeL, hingeR);
  g.userData.a3jsDoor = {
    id: 'KITCHEN_DOOR_001',
    label: 'Kitchen Door',
    open: true,
    hinges: [
      { pivot: hingeL, closedRotationY: Math.PI / 2, openRotationY: 0.06 },
      { pivot: hingeR, closedRotationY: -Math.PI / 2, openRotationY: -0.06 },
    ],
  };
  return g;
}
