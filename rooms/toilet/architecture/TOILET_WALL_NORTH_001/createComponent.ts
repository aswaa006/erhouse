import * as THREE from 'three';
import { getToiletPinkWallMaterial, getToiletTileMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createTOILETWALLNORTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_WALL_NORTH_001';
  const pinkMat = getToiletPinkWallMaterial(options.wireframe);
  const tileMat = getToiletTileMaterial(1.5, 1.3, options.wireframe);
  const louverMat = new THREE.MeshStandardMaterial({ color: 0xc2c8cc, roughness: 0.45, metalness: 0.2 });

  const wall = new THREE.Mesh(new THREE.BoxGeometry(2.12, 2.95, 0.14), pinkMat);
  wall.position.set(0, 1.475, 0);
  wall.castShadow = true; wall.receiveShadow = true;

  const tiles = new THREE.Mesh(new THREE.BoxGeometry(2.12, 1.42, 0.015), tileMat);
  tiles.position.set(0, 0.71, 0.075);
  tiles.receiveShadow = true;

  // High louvered ventilator on north wall (visible in View 1)
  const ventFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.02), louverMat);
  ventFrame.position.set(-0.12, 2.62, 0.075);
  for (let i = -2; i <= 2; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.035, 0.025), louverMat);
    slat.position.set(-0.12, 2.62 + i * 0.055, 0.082);
    slat.rotation.x = 0.45;
    g.add(slat);
  }

  g.add(wall, tiles, ventFrame);
  return g;
}
