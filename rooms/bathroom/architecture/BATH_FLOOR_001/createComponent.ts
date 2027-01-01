import * as THREE from 'three';
import { getBathWetFloorTextures } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createBATHFLOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'BATH_FLOOR_001';
  const { map, bumpMap, roughnessMap } = getBathWetFloorTextures();
  const mat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.003,
    roughnessMap,
    roughness: 0.34,
    metalness: 0.05,
    envMapIntensity: 0.38,
    wireframe: options.wireframe ?? false,
  });
  // Overlaps UTILITY_FLOOR_001 by 0.10m across doorway seam at -0.002m below UTILITY_FLOOR_001 (zero gap, zero z-fighting)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.08, 1.35), mat);
  floor.position.set(0.06, -0.002, 0);
  floor.receiveShadow = true;
  g.add(floor);
  return g;
}
