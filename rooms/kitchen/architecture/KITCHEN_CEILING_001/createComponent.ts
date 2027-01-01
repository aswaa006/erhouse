import * as THREE from 'three';
import { getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENCEILING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_CEILING_001';
  const wallMat = getPinkWallMaterial();
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(3.30, 0.08, 2.65), wallMat);
  ceil.position.set(0, 0, 0);
  g.add(ceil);

  // Structural exhaust hood projection above stove corner (-X, +Z)
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.62, 0.95), wallMat);
  hood.position.set(-1.12, -0.35, 0.85);
  hood.castShadow = true; hood.receiveShadow = true;
  g.add(hood);

  // Ceiling bulb fixture
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff7ea, emissive: 0xffe8c4, emissiveIntensity: 0.65 })
  );
  bulb.position.set(-0.55, -0.06, 0.0);
  g.add(bulb);
  return g;
}
