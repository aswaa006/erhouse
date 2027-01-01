import * as THREE from 'three';
import { getPinkWallMaterial, getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_WALL_SOUTH_001';
  const wall = new THREE.Mesh(new THREE.BoxGeometry(2.01, 2.95, 0.14), getPinkWallMaterial());
  wall.position.set(-0.845, 1.475, 0);
  wall.receiveShadow = true;
  const sk = new THREE.Mesh(new THREE.BoxGeometry(2.01, 0.10, 0.02), getGreenTrimMaterial());
  sk.position.set(-0.845, 0.05, -0.08);

  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.03), new THREE.MeshStandardMaterial({ color: 0x4e3529, roughness: 0.6 }));
  sb.position.set(-1.35, 1.52, -0.085);
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0xc2c6cc, metalness: 0.8, roughness: 0.25 }));
  rail.rotation.z = Math.PI / 2;
  rail.position.set(-0.65, 1.65, -0.10);
  g.add(wall, sk, sb, rail);
  return g;
}
