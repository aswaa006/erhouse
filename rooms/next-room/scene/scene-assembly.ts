import * as THREE from 'three';
import { createNEXTFLOOR001 } from '../architecture/NEXT_FLOOR_001/createComponent.ts';
import { createNEXTCEILING001 } from '../architecture/NEXT_CEILING_001/createComponent.ts';
import { createNEXTWALLSOUTH001 } from '../architecture/NEXT_WALL_SOUTH_001/createComponent.ts';
import { createNEXTWALLNORTH001 } from '../architecture/NEXT_WALL_NORTH_001/createComponent.ts';
import { createNEXTWALLWEST001 } from '../architecture/NEXT_WALL_WEST_001/createComponent.ts';
import { createNEXTWALLEAST001 } from '../architecture/NEXT_WALL_EAST_001/createComponent.ts';

import { createRefrigeratorModel } from '../assets/REFRIGERATOR_001/createModel.ts';
import { createMetalCupboardModel } from '../assets/METAL_CUPBOARD_001/createModel.ts';
import { createWoodenDeskModel } from '../assets/WOODEN_DESK_001/createModel.ts';
import { createCrtTvModel } from '../assets/CRT_TV_001/createModel.ts';
import { createReligiousDisplayModel } from '../assets/RELIGIOUS_DISPLAY_001/createModel.ts';
import { createUpperLedgeItemsModel } from '../assets/UPPER_LEDGE_ITEMS_001/createModel.ts';
import { createWallAccessoriesModel } from '../assets/WALL_ACCESSORIES_001/createModel.ts';
import { createFloorBagModel } from '../assets/FLOOR_BAG_001/createModel.ts';

export function createAssembledScene(renderer?: THREE.WebGLRenderer): {
  scene: THREE.Scene;
  architecture: THREE.Group;
  assets: THREE.Group;
  lighting: THREE.Group;
} {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#201c1a');

  const architecture = new THREE.Group();
  architecture.name = 'NEXT_ROOM_001_ARCHITECTURE';
  const assets = new THREE.Group();
  assets.name = 'NEXT_ROOM_001_ASSETS';
  const lighting = new THREE.Group();
  lighting.name = 'NEXT_ROOM_001_LIGHTING';

  const archFactories: [string, () => THREE.Group, [number, number, number]][] = [
    ['NEXT_FLOOR_001', () => createNEXTFLOOR001({ receiveShadow: true }), [0, -0.04, 0]],
    ['NEXT_CEILING_001', () => createNEXTCEILING001(), [0, 2.95, 0]],
    ['NEXT_WALL_SOUTH_001', () => createNEXTWALLSOUTH001({ receiveShadow: true }), [0, 0, 1.35]],
    ['NEXT_WALL_NORTH_001', () => createNEXTWALLNORTH001({ receiveShadow: true }), [0, 0, -1.35]],
    ['NEXT_WALL_WEST_001', () => createNEXTWALLWEST001({ receiveShadow: true }), [-1.60, 0, 0]],
    ['NEXT_WALL_EAST_001', () => createNEXTWALLEAST001({ receiveShadow: true }), [1.60, 0, 0]],
  ];

  for (const [id, fn, pos] of archFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    architecture.add(g);
  }

  const objFactories: [string, () => THREE.Group, [number, number, number], number][] = [
    ['REFRIGERATOR_001', () => createRefrigeratorModel(), [0.15, 0, 0.92], 0],
    ['METAL_CUPBOARD_001', () => createMetalCupboardModel(), [-1.28, 0, -0.78], Math.PI / 2],
    ['WOODEN_DESK_001', () => createWoodenDeskModel(), [0.95, 0, -1.02], 0],
    ['CRT_TV_001', () => createCrtTvModel(), [1.10, 0.74, -1.02], -0.35],
    ['RELIGIOUS_DISPLAY_001', () => createReligiousDisplayModel(), [0, 0, -1.35], 0],
    ['UPPER_LEDGE_ITEMS_001', () => createUpperLedgeItemsModel(), [-1.25, 2.22, 0.0], 0],
    ['WALL_ACCESSORIES_001', () => createWallAccessoriesModel(), [1.52, 0, -0.98], 0],
    ['FLOOR_BAG_001', () => createFloorBagModel(), [-0.35, 0, -0.72], 0.2],
  ];

  for (const [id, fn, pos, ry] of objFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    g.rotation.y = ry;
    assets.add(g);
  }

  const bulbLight = new THREE.PointLight('#fff5e8', 1.25, 7.0, 1.8);
  bulbLight.position.set(0.0, 2.55, 0.0);
  lighting.add(bulbLight);

  scene.add(architecture, assets, lighting);
  return { scene, architecture, assets, lighting };
}
