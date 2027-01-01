import * as THREE from 'three';
import { getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENWALLNORTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_WALL_NORTH_001';
  const wall = new THREE.Mesh(new THREE.BoxGeometry(3.30, 2.95, 0.14), getPinkWallMaterial());
  wall.position.set(0, 1.475, 0);
  wall.receiveShadow = true;
  g.add(wall);
  return g;
}
