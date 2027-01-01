import * as THREE from 'three';
import { getKitchenTerrazzoTexture } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENFLOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_FLOOR_001';
  const mat = new THREE.MeshStandardMaterial({
    map: getKitchenTerrazzoTexture(),
    roughness: 0.56,
    metalness: 0.04,
    envMapIntensity: 0.28,
    wireframe: options.wireframe ?? false,
  });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.08, 2.65), mat);
  floor.position.set(0.075, -0.002, 0);
  floor.receiveShadow = true;
  g.add(floor);
  return g;
}
