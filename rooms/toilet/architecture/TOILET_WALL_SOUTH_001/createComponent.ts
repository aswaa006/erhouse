import * as THREE from 'three';
import { getToiletPinkWallMaterial, getToiletTileMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createTOILETWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_WALL_SOUTH_001';
  const pinkMat = getToiletPinkWallMaterial(options.wireframe);
  const tileMat = getToiletTileMaterial(1.5, 1.3, options.wireframe);

  const wall = new THREE.Mesh(new THREE.BoxGeometry(2.12, 2.95, 0.14), pinkMat);
  wall.position.set(0, 1.475, 0);
  wall.castShadow = true; wall.receiveShadow = true;

  const tiles = new THREE.Mesh(new THREE.BoxGeometry(2.12, 1.42, 0.015), tileMat);
  tiles.position.set(0, 0.71, -0.075);
  tiles.receiveShadow = true;

  g.add(wall, tiles);
  return g;
}
