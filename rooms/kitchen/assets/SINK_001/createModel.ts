import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createSinkModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'SINK_001';
  const steelMat = getSteelMaterial();
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x70757c, metalness: 0.8, roughness: 0.35 });

  // Recessed sink basin walls + floor (0.58 x 0.22 x 0.44)
  const bot = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.02, 0.44), steelMat);
  bot.position.set(0, -0.21, 0);
  const wL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 0.44), steelMat); wL.position.set(-0.28, -0.10, 0);
  const wR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 0.44), steelMat); wR.position.set(0.28, -0.10, 0);
  const wF = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.02), steelMat); wF.position.set(0, -0.10, -0.21);
  const wB = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.02), steelMat); wB.position.set(0, -0.10, 0.21);
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 14), darkSteel);
  drain.position.set(0.08, -0.195, 0.04);
  g.add(bot, wL, wR, wF, wB, drain);

  // Wall-mounted horizontal pipe & faucet tap (View 2 & 6)
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.45, 10), steelMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(0.10, 0.16, 0.19);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.12, 10), steelMat);
  spout.rotation.x = Math.PI / 2;
  spout.position.set(0.02, 0.16, 0.13);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.04, 10), steelMat);
  tip.position.set(0.02, 0.14, 0.075);
  g.add(pipe, spout, tip);
  return g;
}
