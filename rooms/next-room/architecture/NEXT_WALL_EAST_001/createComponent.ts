import * as THREE from 'three';
import { getPinkWallMaterial, getGreenSkirtMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createNEXTWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'NEXT_WALL_EAST_001';
  const pinkMat = getPinkWallMaterial();
  const skirtMat = getGreenSkirtMaterial();

  // Shape in (Z, Y) plane — trace around DOOR_GREEN_001 (z in [0.05, 0.89]) so no sill at y=0
  const shape = new THREE.Shape();
  shape.moveTo(-1.35, 0);
  shape.lineTo(0.05, 0);
  shape.lineTo(0.05, 2.08);
  shape.lineTo(0.89, 2.08);
  shape.lineTo(0.89, 0);
  shape.lineTo(1.35, 0);
  shape.lineTo(1.35, 2.95);
  shape.lineTo(-1.35, 2.95);
  shape.closePath();

  const winHole = new THREE.Path();
  winHole.moveTo(-0.67, 0.80); winHole.lineTo(0.01, 0.80); winHole.lineTo(0.01, 2.08); winHole.lineTo(-0.67, 2.08); winHole.closePath();
  shape.holes.push(winHole);

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  geom.rotateY(-Math.PI / 2);
  geom.translate(0.07, 0, 0);
  const wall = new THREE.Mesh(geom, pinkMat);
  wall.receiveShadow = true; wall.castShadow = true;
  g.add(wall);

  for (const [z0, z1] of [[-1.35, 0.05], [0.89, 1.35]]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, z1 - z0), skirtMat);
    sk.position.set(-0.08, 0.05, (z0 + z1) / 2);
    g.add(sk);
  }
  return g;
}
