import * as THREE from 'three';
import { getToiletStoneFloorTextures } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createTOILETPLATFORM001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_PLATFORM_001';
  const { map, bumpMap, roughnessMap } = getToiletStoneFloorTextures();
  const mat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.003,
    roughnessMap,
    roughness: 0.34,
    metalness: 0.05,
    envMapIntensity: 0.35,
    wireframe: options.wireframe ?? false,
  });
  // 0.22m raised stone platform spanning x in [-1.06, +0.66]
  const plat = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.22, 1.35), mat);
  plat.position.set(0, 0.11, 0);
  plat.castShadow = true;
  plat.receiveShadow = true;
  g.add(plat);
  return g;
}
