import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createDishRackModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'DISH_RACK_001';
  const steelMat = getSteelMaterial();

  // Wire basket frame (0.28 x 0.16 x 0.56)
  const bot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.56), steelMat);
  bot.position.set(0, -0.08, 0);
  const sideF = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.16, 0.56), steelMat);
  sideF.position.set(-0.14, 0, 0);
  const sideB = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.16, 0.56), steelMat);
  sideB.position.set(0.14, 0, 0);
  g.add(bot, sideF, sideB);

  // Vertical plates inside rack
  for (let i = 0; i < 6; i++) {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.01, 18), steelMat);
    plate.rotation.x = Math.PI / 2;
    plate.position.set(0, 0.02, -0.20 + i * 0.045);
    g.add(plate);
  }
  return g;
}
