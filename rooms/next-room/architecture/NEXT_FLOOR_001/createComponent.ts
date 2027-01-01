import * as THREE from 'three';
import { getTerrazzoTexture } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createNEXTFLOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'NEXT_FLOOR_001';
  const mat = new THREE.MeshStandardMaterial({
    map: getTerrazzoTexture(),
    roughness: 0.56,
    metalness: 0.04,
    envMapIntensity: 0.28,
  });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.08, 2.70), mat);
  floor.position.set(0.09, -0.002, 0);
  floor.receiveShadow = true;
  g.add(floor);
  return g;
}
