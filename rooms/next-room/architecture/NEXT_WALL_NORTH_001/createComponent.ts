import * as THREE from 'three';
import { getPinkWallMaterial, getGreenSkirtMaterial, getDarkShelfMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createNEXTWALLNORTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'NEXT_WALL_NORTH_001';
  const pinkMat = getPinkWallMaterial();
  const skirtMat = getGreenSkirtMaterial();
  const shelfMat = getDarkShelfMaterial();

  // Extruded wall with real recessed display cavity: x in [-0.72, +0.52], y in [0.40, 2.26]
  const shape = new THREE.Shape();
  shape.moveTo(-1.60, 0); shape.lineTo(1.60, 0); shape.lineTo(1.60, 2.95); shape.lineTo(-1.60, 2.95); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-0.72, 0.40); hole.lineTo(0.52, 0.40); hole.lineTo(0.52, 2.26); hole.lineTo(-0.72, 2.26); hole.closePath();
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: false });
  geom.translate(0, 0, -0.18);
  const wall = new THREE.Mesh(geom, pinkMat);
  wall.receiveShadow = true; wall.castShadow = true;
  g.add(wall);

  // Recessed back panel & inner side/top/bottom walls (recess depth 0.24m)
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.90, 0.04), pinkMat);
  backPanel.position.set(-0.10, 1.33, -0.20);
  backPanel.receiveShadow = true;
  g.add(backPanel);

  // 4 dark shelf levels inside recessed cavity (y = 0.40, 0.86, 1.34, 1.80)
  for (const sy of [0.40, 0.86, 1.34, 1.80]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.03, 0.24), shelfMat);
    slab.position.set(-0.10, sy, -0.06);
    slab.receiveShadow = true; slab.castShadow = true;
    g.add(slab);
  }

  const sk = new THREE.Mesh(new THREE.BoxGeometry(3.20, 0.10, 0.02), skirtMat);
  sk.position.set(0, 0.05, 0.07);
  g.add(sk);
  return g;
}
