import * as THREE from 'three';
import { getPinkWallMaterial, getGreenSkirtMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createNEXTWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'NEXT_WALL_SOUTH_001';
  const wall = new THREE.Mesh(new THREE.BoxGeometry(3.20, 2.95, 0.14), getPinkWallMaterial());
  wall.position.set(0, 1.475, 0);
  wall.receiveShadow = true;
  const sk = new THREE.Mesh(new THREE.BoxGeometry(3.20, 0.10, 0.02), getGreenSkirtMaterial());
  sk.position.set(0, 0.05, -0.08);
  g.add(wall, sk);
  return g;
}
