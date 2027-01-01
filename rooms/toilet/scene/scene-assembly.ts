import * as THREE from 'three';
import { createTOILETFLOOR001 } from '../architecture/TOILET_FLOOR_001/createComponent.ts';
import { createTOILETPLATFORM001 } from '../architecture/TOILET_PLATFORM_001/createComponent.ts';
import { createTOILETCEILING001 } from '../architecture/TOILET_CEILING_001/createComponent.ts';
import { createTOILETWALLWEST001 } from '../architecture/TOILET_WALL_WEST_001/createComponent.ts';
import { createTOILETWALLEAST001 } from '../architecture/TOILET_WALL_EAST_001/createComponent.ts';
import { createTOILETWALLNORTH001 } from '../architecture/TOILET_WALL_NORTH_001/createComponent.ts';
import { createTOILETWALLSOUTH001 } from '../architecture/TOILET_WALL_SOUTH_001/createComponent.ts';
import { createSquatToiletModel } from '../assets/SQUAT_TOILET_001/createModel.ts';
import { createToiletTapModel } from '../assets/TOILET_TAP_001/createModel.ts';
import { createToiletBucketsModel } from '../assets/TOILET_BUCKETS_001/createModel.ts';
import { createToiletShelvesModel } from '../assets/TOILET_SHELVES_001/createModel.ts';
import { createToiletBottlesModel } from '../assets/TOILET_BOTTLES_001/createModel.ts';
import { createToiletLightModel } from '../assets/TOILET_LIGHT_001/createModel.ts';

export function createAssembledScene(renderer?: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf2f0ec);
  if (renderer) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
  }

  const architecture = new THREE.Group();
  architecture.name = 'TOILET_ROOM_001_ARCHITECTURE';
  const assets = new THREE.Group();
  assets.name = 'TOILET_ROOM_001_ASSETS';
  const lighting = new THREE.Group();
  lighting.name = 'TOILET_ROOM_001_LIGHTING';

  const archFactories: [string, () => THREE.Group, [number, number, number]][] = [
    ['TOILET_FLOOR_001', () => createTOILETFLOOR001({ receiveShadow: true }), [0, -0.04, 0]],
    ['TOILET_PLATFORM_001', () => createTOILETPLATFORM001({ receiveShadow: true }), [-0.20, 0, 0]],
    ['TOILET_CEILING_001', () => createTOILETCEILING001(), [0, 2.95, 0]],
    ['TOILET_WALL_WEST_001', () => createTOILETWALLWEST001({ receiveShadow: true }), [-1.06, 0, 0]],
    ['TOILET_WALL_EAST_001', () => createTOILETWALLEAST001({ receiveShadow: true }), [1.06, 0, 0]],
    ['TOILET_WALL_NORTH_001', () => createTOILETWALLNORTH001({ receiveShadow: true }), [0, 0, -0.675]],
    ['TOILET_WALL_SOUTH_001', () => createTOILETWALLSOUTH001({ receiveShadow: true }), [0, 0, 0.675]],
  ];

  for (const [id, fn, pos] of archFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    architecture.add(g);
  }

  const objFactories: [string, () => THREE.Group, [number, number, number], number][] = [
    ['SQUAT_TOILET_001', () => createSquatToiletModel(), [-0.62, 0.22, 0.0], Math.PI / 2],
    ['TOILET_TAP_001', () => createToiletTapModel(), [-0.25, 0.62, -0.59], 0],
    ['TOILET_BUCKETS_001', () => createToiletBucketsModel(), [-0.25, 0.22, -0.40], 0.2],
    ['TOILET_SHELVES_001', () => createToiletShelvesModel(), [0.86, 1.66, 0.51], 0],
    ['TOILET_BOTTLES_001', () => createToiletBottlesModel(), [0.86, 1.68, 0.51], 0],
    ['TOILET_LIGHT_001', () => createToiletLightModel(), [-0.97, 2.46, 0.0], Math.PI / 2],
  ];

  for (const [id, fn, pos, ry] of objFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    g.rotation.y = ry;
    assets.add(g);
  }

  const bulbLight = new THREE.PointLight('#f6f8ff', 1.25, 6.0, 1.8);
  bulbLight.position.set(-0.78, 2.42, 0.0);
  lighting.add(bulbLight);

  scene.add(architecture, assets, lighting);
  return { scene, architecture, assets, lighting };
}
