import * as THREE from 'three';
import { getPinkWallMaterial, getGreenSkirtMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createNEXTWALLWEST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'NEXT_WALL_WEST_001';
  const pinkMat = getPinkWallMaterial();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.95, 2.70), pinkMat);
  wall.position.set(0, 1.475, 0);
  wall.receiveShadow = true;
  const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 2.70), getGreenSkirtMaterial());
  sk.position.set(0.08, 0.05, 0);

  // Upper horizontal storage ledge at y = 2.18 (View 3 & 4)
  const ledge = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 2.60), pinkMat);
  ledge.position.set(0.35, 2.18, 0);
  ledge.castShadow = true; ledge.receiveShadow = true;
  g.add(wall, sk, ledge);
  return g;
}
