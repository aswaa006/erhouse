import * as THREE from 'three';
import { getTerrazzoTexture } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYFLOOR001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_FLOOR_001';
  const mat = new THREE.MeshStandardMaterial({
    map: getTerrazzoTexture(),
    roughness: 0.56,
    metalness: 0.04,
    envMapIntensity: 0.28,
  });
  // Leg 1 (+X): overlaps ARCH_OPENING_001 hallFloor cleanly (+2mm above hallFloor to prevent z-fighting or hairline gap)
  const leg1 = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.08, 1.22), mat);
  leg1.position.set(-0.74, 0, 0);
  leg1.receiveShadow = true;
  // Leg 2 (-Z, sharp left): x in [-1.06, +0.16], z in [-3.31, -0.61]
  const leg2 = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 2.70), mat);
  leg2.position.set(-0.45, 0, -1.96);
  leg2.receiveShadow = true;
  g.add(leg1, leg2);
  return g;
}
