import * as THREE from 'three';
import { getPlasterTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createCEILING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'CEILING_001';
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#d9c5b4', THREE.SRGBColorSpace),
    roughness: 0.94,
    envMapIntensity: 0.15,
    wireframe: options.wireframe ?? false,
  });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(3.56, 0.1, 5.51), mat);
  slab.receiveShadow = options.receiveShadow ?? true;
  group.add(slab);
  return group;
}
