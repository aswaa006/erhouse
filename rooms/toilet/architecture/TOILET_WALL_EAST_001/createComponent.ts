import * as THREE from 'three';
import { getToiletPinkWallMaterial, getToiletTileMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createTOILETWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_WALL_EAST_001';
  const pinkMat = getToiletPinkWallMaterial(options.wireframe);
  const tileMat = getToiletTileMaterial(0.3, 1.3, options.wireframe);

  // Trace around UTILITY_DOOR_002 opening (z in [-0.37, +0.37], y in [0, 2.08])
  const shape = new THREE.Shape();
  shape.moveTo(-0.675, 0);
  shape.lineTo(-0.37, 0);
  shape.lineTo(-0.37, 2.08);
  shape.lineTo(0.37, 2.08);
  shape.lineTo(0.37, 0);
  shape.lineTo(0.675, 0);
  shape.lineTo(0.675, 2.95);
  shape.lineTo(-0.675, 2.95);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  geom.translate(0, 0, -0.07);
  geom.rotateY(-Math.PI / 2);
  const wall = new THREE.Mesh(geom, pinkMat);
  wall.castShadow = true; wall.receiveShadow = true;

  const tileL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1.42, 0.305), tileMat);
  tileL.position.set(-0.075, 0.71, -0.5225);
  const tileR = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1.42, 0.305), tileMat);
  tileR.position.set(-0.075, 0.71, 0.5225);
  tileL.receiveShadow = true; tileR.receiveShadow = true;

  g.add(wall, tileL, tileR);
  return g;
}
