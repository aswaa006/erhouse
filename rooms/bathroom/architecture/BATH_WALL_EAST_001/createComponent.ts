import * as THREE from 'three';
import { getBathPinkWallMaterial, getBathTileMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createBATHWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'BATH_WALL_EAST_001';
  const pinkMat = getBathPinkWallMaterial(options.wireframe);
  const tileMat = getBathTileMaterial(0.5, 2.0, options.wireframe);

  // Trace around UTILITY_DOOR_001 opening (z in [-0.37, +0.37], y in [0, 2.08])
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

  // Lower ceramic tile strips on both sides of doorway (inside face x = -0.075)
  const tileL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 2.05, 0.305), tileMat);
  tileL.position.set(-0.075, 1.025, -0.5225);
  const tileR = new THREE.Mesh(new THREE.BoxGeometry(0.015, 2.05, 0.305), tileMat);
  tileR.position.set(-0.075, 1.025, 0.5225);
  tileL.receiveShadow = true; tileR.receiveShadow = true;

  g.add(wall, tileL, tileR);
  return g;
}
