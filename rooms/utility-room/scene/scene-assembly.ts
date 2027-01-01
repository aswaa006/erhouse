import * as THREE from 'three';
import { createUTILITYFLOOR001 } from '../architecture/UTILITY_FLOOR_001/createComponent.ts';
import { createUTILITYCEILING001 } from '../architecture/UTILITY_CEILING_001/createComponent.ts';
import { createUTILITYWALLNORTH001 } from '../architecture/UTILITY_WALL_NORTH_001/createComponent.ts';
import { createUTILITYWALLSOUTH001 } from '../architecture/UTILITY_WALL_SOUTH_001/createComponent.ts';
import { createUTILITYWALLEAST001 } from '../architecture/UTILITY_WALL_EAST_001/createComponent.ts';
import { createUTILITYWINDOW001 } from '../architecture/UTILITY_WINDOW_001/createComponent.ts';
import { createUTILITYDOOR001 } from '../architecture/UTILITY_DOOR_001/createComponent.ts';

import { createWashingMachineModel } from '../assets/WASHING_MACHINE_001/createModel.ts';
import { createWashbasinModel } from '../assets/WASHBASIN_001/createModel.ts';
import { createMirrorShelfModel } from '../assets/MIRROR_SHELF_001/createModel.ts';
import { createClothesLineModel } from '../assets/CLOTHES_LINE_001/createModel.ts';
import { createLaundryBasketsModel } from '../assets/LAUNDRY_BASKETS_001/createModel.ts';
import { createCleaningItemsModel } from '../assets/CLEANING_ITEMS_001/createModel.ts';

export function createAssembledScene(renderer?: THREE.WebGLRenderer): {
  scene: THREE.Scene;
  architecture: THREE.Group;
  assets: THREE.Group;
  lighting: THREE.Group;
} {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#201c1a');

  const architecture = new THREE.Group();
  architecture.name = 'UTILITY_ROOM_001_ARCHITECTURE';
  const assets = new THREE.Group();
  assets.name = 'UTILITY_ROOM_001_ASSETS';
  const lighting = new THREE.Group();
  lighting.name = 'UTILITY_ROOM_001_LIGHTING';

  const archFactories: [string, () => THREE.Group, [number, number, number], number][] = [
    ['UTILITY_FLOOR_001', () => createUTILITYFLOOR001({ receiveShadow: true }), [0, -0.04, 0], 0],
    ['UTILITY_CEILING_001', () => createUTILITYCEILING001(), [0, 2.95, 0], 0],
    ['UTILITY_WALL_NORTH_001', () => createUTILITYWALLNORTH001({ receiveShadow: true }), [0, 0, -0.61], 0],
    ['UTILITY_WALL_SOUTH_001', () => createUTILITYWALLSOUTH001({ receiveShadow: true }), [0, 0, 0.61], 0],
    ['UTILITY_WALL_EAST_001', () => createUTILITYWALLEAST001({ receiveShadow: true }), [0.16, 0, 0], 0],
    ['UTILITY_WINDOW_001', () => createUTILITYWINDOW001(), [0.12, 1.58, 0], 0],
    ['UTILITY_WINDOW_NORTH_001', () => createUTILITYWINDOW001(), [-0.45, 1.58, -3.31], Math.PI / 2],
    ['UTILITY_DOOR_001', () => createUTILITYDOOR001(), [-1.06, 0, -1.285], Math.PI / 2],
    ['UTILITY_DOOR_002', () => createUTILITYDOOR001(), [-1.06, 0, -2.635], Math.PI / 2],
  ];

  for (const [id, fn, pos, ry] of archFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    g.rotation.y = ry;
    architecture.add(g);
  }

  // Right-wall fixtures on same side (+X east wall) left of washing machine when turning sharp left (-Z)
  const objFactories: [string, () => THREE.Group, [number, number, number], number][] = [
    ['WASHING_MACHINE_001', () => createWashingMachineModel(), [-0.20, 0, 0.14], -Math.PI / 2],
    ['WASHBASIN_001', () => createWashbasinModel(), [-0.14, 0.78, -1.05], -Math.PI / 2],
    ['MIRROR_SHELF_001', () => createMirrorShelfModel(), [0.07, 1.42, -1.05], -Math.PI / 2],
    ['CLOTHES_LINE_001', () => createClothesLineModel(), [-0.15, 2.08, -1.95], 0],
    ['LAUNDRY_BASKETS_001', () => createLaundryBasketsModel(), [0.04, 0, -2.72], 0],
    ['CLEANING_ITEMS_001', () => createCleaningItemsModel(), [-0.72, 0, 0.16], 0],
  ];

  for (const [id, fn, pos, ry] of objFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    g.rotation.y = ry;
    assets.add(g);
  }

  const bulbLight = new THREE.PointLight('#fff5e8', 1.15, 7.5, 1.8);
  bulbLight.position.set(-0.35, 2.35, -1.85);
  lighting.add(bulbLight);

  scene.add(architecture, assets, lighting);
  return { scene, architecture, assets, lighting };
}
