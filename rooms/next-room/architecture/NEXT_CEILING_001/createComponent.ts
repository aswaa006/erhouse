import * as THREE from 'three';
import { getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createNEXTCEILING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'NEXT_CEILING_001';
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(3.20, 0.08, 2.70), getPinkWallMaterial());
  g.add(ceil);

  // Ceiling fan (View 5)
  const fanMat = new THREE.MeshStandardMaterial({ color: 0x3b2a22, roughness: 0.42, metalness: 0.45 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.34, 10), fanMat);
  rod.position.set(0, -0.21, 0);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.06, 16), fanMat);
  hub.position.set(0, -0.38, 0);
  g.add(rod, hub);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.012, 0.11), fanMat);
    blade.position.set(Math.cos(a) * 0.32, -0.38, Math.sin(a) * 0.32);
    blade.rotation.y = -a;
    g.add(blade);
  }
  return g;
}
