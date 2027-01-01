import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createMixerModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'MIXER_001';
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xead8a4, roughness: 0.42 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.55 });
  const steelMat = getSteelMaterial();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.102, 0.17, 16), creamMat);
  base.position.set(0, 0.085, 0);
  base.castShadow = true;
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.015, 12), darkMat);
  knob.rotation.z = Math.PI / 2;
  knob.position.set(0.095, 0.055, 0);
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.12, 16), steelMat);
  jar.position.set(0, 0.225, 0);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.02, 16), darkMat);
  lid.position.set(0, 0.295, 0);
  g.add(base, knob, jar, lid);
  return g;
}
