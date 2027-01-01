import * as THREE from 'three';
import { getBathPinkWallMaterial, getBathTileMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createBATHWALLWEST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'BATH_WALL_WEST_001';
  const pinkMat = getBathPinkWallMaterial(options.wireframe);
  const tileMat = getBathTileMaterial(1.2, 2.0, options.wireframe);

  // Outer pink wall backing
  const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.95, 1.35), pinkMat);
  wall.position.set(0, 1.475, 0);
  wall.castShadow = true; wall.receiveShadow = true;

  // Lower beige patterned ceramic tiles (y in [0, 2.05])
  const tiles = new THREE.Mesh(new THREE.BoxGeometry(0.015, 2.05, 1.35), tileMat);
  tiles.position.set(0.075, 1.025, 0);
  tiles.receiveShadow = true;

  g.add(wall, tiles);
  return g;
}
