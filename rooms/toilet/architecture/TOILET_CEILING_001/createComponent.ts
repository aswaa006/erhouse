import * as THREE from 'three';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createTOILETCEILING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_CEILING_001';
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#f0eaec', THREE.SRGBColorSpace),
    roughness: 0.90,
    envMapIntensity: 0.18,
    wireframe: options.wireframe ?? false,
  });
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.08, 1.35), mat);
  ceil.position.set(0, 0.04, 0);
  ceil.castShadow = true;
  ceil.receiveShadow = true;
  g.add(ceil);
  return g;
}
