import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createKitchenStoolModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_STOOL_001';
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x1e6bb8, roughness: 0.42 });
  const steelMat = getSteelMaterial();

  const top = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.28), blueMat);
  top.position.set(0, 0.34, 0);
  top.castShadow = true;
  g.add(top);

  for (const lx of [-0.13, 0.13]) {
    for (const lz of [-0.11, 0.11]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.34, 10), blueMat);
      leg.position.set(lx, 0.17, lz);
      g.add(leg);
    }
  }

  // Two small steel tumblers on stool (View 1 & 5)
  const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.085, 14), steelMat);
  t1.position.set(-0.06, 0.40, 0.02);
  const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.075, 14), steelMat);
  t2.position.set(0.06, 0.395, -0.02);
  g.add(t1, t2);
  return g;
}
