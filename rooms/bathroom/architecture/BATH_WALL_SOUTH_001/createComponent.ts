import * as THREE from 'three';
import { getBathPinkWallMaterial, getBathTileMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createBATHWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'BATH_WALL_SOUTH_001';
  const pinkMat = getBathPinkWallMaterial(options.wireframe);
  const tileMat = getBathTileMaterial(1.5, 2.0, options.wireframe);

  const wall = new THREE.Mesh(new THREE.BoxGeometry(2.12, 2.95, 0.14), pinkMat);
  wall.position.set(0, 1.475, 0);
  wall.castShadow = true; wall.receiveShadow = true;

  const tiles = new THREE.Mesh(new THREE.BoxGeometry(2.12, 2.05, 0.015), tileMat);
  tiles.position.set(0, 1.025, -0.075);
  tiles.receiveShadow = true;

  g.add(wall, tiles);
  return g;
}
