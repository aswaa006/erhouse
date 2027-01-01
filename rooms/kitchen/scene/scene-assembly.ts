import * as THREE from 'three';
import { createKITCHENFLOOR001 } from '../architecture/KITCHEN_FLOOR_001/createComponent.ts';
import { createKITCHENCEILING001 } from '../architecture/KITCHEN_CEILING_001/createComponent.ts';
import { createKITCHENWALLNORTH001 } from '../architecture/KITCHEN_WALL_NORTH_001/createComponent.ts';
import { createKITCHENWALLSOUTH001 } from '../architecture/KITCHEN_WALL_SOUTH_001/createComponent.ts';
import { createKITCHENWALLWEST001 } from '../architecture/KITCHEN_WALL_WEST_001/createComponent.ts';
import { createKITCHENWALLEAST001 } from '../architecture/KITCHEN_WALL_EAST_001/createComponent.ts';
import { createKITCHENSHELVES001 } from '../architecture/KITCHEN_SHELVES_001/createComponent.ts';
import { createKITCHENCOUNTER001 } from '../architecture/KITCHEN_COUNTER_001/createComponent.ts';
import { createKITCHENWINDOW001 } from '../architecture/KITCHEN_WINDOW_001/createComponent.ts';
import { createKITCHENDOOR001 } from '../architecture/KITCHEN_DOOR_001/createComponent.ts';

import { createGasStoveModel } from '../assets/STOVE_001/createModel.ts';
import { createSinkModel } from '../assets/SINK_001/createModel.ts';
import { createLpgCylinderModel } from '../assets/LPG_CYLINDER_001/createModel.ts';
import { createPressureCookerModel } from '../assets/PRESSURE_COOKER_001/createModel.ts';
import { createMixerModel } from '../assets/MIXER_001/createModel.ts';
import { createWetGrinderModel } from '../assets/WET_GRINDER_001/createModel.ts';
import { createWaterPurifierModel } from '../assets/WATER_PURIFIER_001/createModel.ts';
import { createDishRackModel } from '../assets/DISH_RACK_001/createModel.ts';
import { createSteelCanistersModel } from '../assets/STEEL_CANISTERS_001/createModel.ts';
import { createSpiceJarsModel } from '../assets/SPICE_JARS_001/createModel.ts';
import { createKitchenStoolModel } from '../assets/KITCHEN_STOOL_001/createModel.ts';
import { createStorageCartonsModel } from '../assets/STORAGE_CARTONS_001/createModel.ts';

export function createAssembledScene(renderer?: THREE.WebGLRenderer): {
  scene: THREE.Scene;
  architecture: THREE.Group;
  assets: THREE.Group;
  lighting: THREE.Group;
} {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#201c1a');

  const architecture = new THREE.Group();
  architecture.name = 'KITCHEN_001_ARCHITECTURE';
  const assets = new THREE.Group();
  assets.name = 'KITCHEN_001_ASSETS';
  const lighting = new THREE.Group();
  lighting.name = 'KITCHEN_001_LIGHTING';

  const archFactories: [string, () => THREE.Group, [number, number, number]][] = [
    ['KITCHEN_FLOOR_001', () => createKITCHENFLOOR001({ receiveShadow: true }), [0, -0.04, 0]],
    ['KITCHEN_CEILING_001', () => createKITCHENCEILING001(), [0, 2.95, 0]],
    ['KITCHEN_WALL_NORTH_001', () => createKITCHENWALLNORTH001({ receiveShadow: true }), [0, 0, -1.325]],
    ['KITCHEN_WALL_SOUTH_001', () => createKITCHENWALLSOUTH001({ receiveShadow: true }), [0, 0, 1.325]],
    ['KITCHEN_WALL_WEST_001', () => createKITCHENWALLWEST001({ receiveShadow: true }), [-1.65, 0, 0]],
    ['KITCHEN_WALL_EAST_001', () => createKITCHENWALLEAST001({ receiveShadow: true }), [1.65, 0, 0]],
    ['KITCHEN_SHELVES_001', () => createKITCHENSHELVES001({ castShadow: true, receiveShadow: true }), [0, 0, -1.10]],
    ['KITCHEN_COUNTER_001', () => createKITCHENCOUNTER001({ castShadow: true, receiveShadow: true }), [0, 0, 0]],
    ['KITCHEN_WINDOW_001', () => createKITCHENWINDOW001(), [0.75, 1.615, 1.28]],
    ['KITCHEN_DOOR_001', () => createKITCHENDOOR001(), [1.62, 0, -0.37]],
  ];

  for (const [id, fn, pos] of archFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    architecture.add(g);
  }

  const objFactories: [string, () => THREE.Group, [number, number, number], number][] = [
    ['STOVE_001', () => createGasStoveModel(), [-0.15, 0.80, 0.98], Math.PI],
    ['SINK_001', () => createSinkModel(), [1.035, 0.80, 1.02], 0],
    ['LPG_CYLINDER_001', () => createLpgCylinderModel(), [-1.36, 0.06, 0.56], 0],
    ['LPG_CYLINDER_002', () => createLpgCylinderModel(), [-1.36, 0.06, 0.16], 0.8],
    ['PRESSURE_COOKER_001', () => createPressureCookerModel(), [-1.35, 0.80, 0.12], 0.3],
    ['MIXER_001', () => createMixerModel(), [-1.36, 0.80, -0.36], 0],
    ['WET_GRINDER_001', () => createWetGrinderModel(), [-0.65, 0.57, -1.10], 0],
    ['WATER_PURIFIER_001', () => createWaterPurifierModel(), [1.55, 1.65, 0.65], 0],
    ['DISH_RACK_001', () => createDishRackModel(), [1.45, 1.25, 1.02], 0],
    ['STEEL_CANISTERS_001', () => createSteelCanistersModel(), [0, 0, -1.10], 0],
    ['SPICE_JARS_001', () => createSpiceJarsModel(), [0, 0, -1.10], 0],
    ['KITCHEN_STOOL_001', () => createKitchenStoolModel(), [-0.95, 0.0, -0.45], 0.15],
    ['STORAGE_CARTONS_001', () => createStorageCartonsModel(), [-0.15, 0.06, 0.98], 0],
  ];

  for (const [id, fn, pos, ry] of objFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    g.rotation.y = ry;
    assets.add(g);
  }

  const bulbLight = new THREE.PointLight('#fff4e4', 1.25, 7.0, 1.8);
  bulbLight.position.set(-0.55, 2.55, 0.0);
  lighting.add(bulbLight);

  scene.add(architecture, assets, lighting);
  return { scene, architecture, assets, lighting };
}
