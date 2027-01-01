import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createPressureCookerModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'PRESSURE_COOKER_001';
  const steelMat = getSteelMaterial();
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1d1e20, roughness: 0.5 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.135, 22), steelMat);
  body.position.set(0, 0.068, 0);
  body.castShadow = true;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.108, 0.018, 22), steelMat);
  lid.position.set(0, 0.142, 0);
  const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.032, 12), steelMat);
  weight.position.set(0, 0.165, 0);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.022, 0.028), blackMat);
  handle.position.set(-0.16, 0.125, 0);
  const sideHandle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.022, 0.045), blackMat);
  sideHandle.position.set(0.115, 0.115, 0);
  g.add(body, lid, weight, handle, sideHandle);
  return g;
}
