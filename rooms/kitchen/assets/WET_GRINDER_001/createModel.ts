import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createWetGrinderModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WET_GRINDER_001';
  const maroonMat = new THREE.MeshStandardMaterial({ color: 0x6b222c, roughness: 0.42 });
  const steelMat = getSteelMaterial();
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.55 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.26), maroonMat);
  base.position.set(0, 0.04, 0);
  base.castShadow = true;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.11, 0.18, 20), steelMat);
  drum.position.set(0.05, 0.17, 0);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.15, 0.06), blackMat);
  arm.position.set(-0.11, 0.155, 0);
  g.add(base, drum, arm);
  return g;
}
