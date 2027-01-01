import * as THREE from 'three';
import { getFloorTileTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createFLOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'FLOOR_001';
  const { map, bumpMap, roughnessMap } = getFloorTileTextures();
  const mat = new THREE.MeshPhysicalMaterial({
    map,
    bumpMap,
    bumpScale: 0.004,
    roughnessMap,
    roughness: 0.85,
    metalness: 0.02,
    clearcoat: 0.04,
    clearcoatRoughness: 0.38,
    envMapIntensity: 0.28,
    wireframe: options.wireframe ?? false,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 5.35), mat);
  mesh.name = 'FLOOR_001_tiles';
  mesh.receiveShadow = options.receiveShadow ?? true;
  group.add(mesh);
  return group;
}
