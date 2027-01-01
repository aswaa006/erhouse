import * as THREE from 'three';
import { getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYCEILING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_CEILING_001';
  const pinkMat = getPinkWallMaterial();
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(2.01, 0.08, 1.22), pinkMat);
  c1.position.set(-0.845, 0, 0);
  const c2 = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 2.70), pinkMat);
  c2.position.set(-0.45, 0, -1.96);

  // Overhead blue loft cabinet at vestibule entrance
  const loft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.72, 1.18), new THREE.MeshStandardMaterial({ color: 0x2d6882, roughness: 0.45 }));
  loft.position.set(-1.62, -0.40, 0);
  g.add(c1, c2, loft);
  return g;
}
