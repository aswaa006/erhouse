import * as THREE from 'three';
import { createBATHFLOOR001 } from '../architecture/BATH_FLOOR_001/createComponent.ts';
import { createBATHCEILING001 } from '../architecture/BATH_CEILING_001/createComponent.ts';
import { createBATHWALLWEST001 } from '../architecture/BATH_WALL_WEST_001/createComponent.ts';
import { createBATHWALLEAST001 } from '../architecture/BATH_WALL_EAST_001/createComponent.ts';
import { createBATHWALLNORTH001 } from '../architecture/BATH_WALL_NORTH_001/createComponent.ts';
import { createBATHWALLSOUTH001 } from '../architecture/BATH_WALL_SOUTH_001/createComponent.ts';
import { createGeyserModel } from '../assets/GEYSER_001/createModel.ts';
import { createBathLightModel } from '../assets/BATH_LIGHT_001/createModel.ts';
import { createWaterTapsModel } from '../assets/WATER_TAPS_001/createModel.ts';
import { createCornerShelvesModel } from '../assets/CORNER_SHELVES_001/createModel.ts';
import { createToiletryContainersModel } from '../assets/TOILETRY_CONTAINERS_001/createModel.ts';
import { createBucketMugModel } from '../assets/BUCKET_MUG_001/createModel.ts';

export function createAssembledScene(renderer?: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf2f0ec);
  if (renderer) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
  }

  const architecture = new THREE.Group();
  architecture.name = 'BATHROOM_001_ARCHITECTURE';
  const assets = new THREE.Group();
  assets.name = 'BATHROOM_001_ASSETS';
  const lighting = new THREE.Group();
  lighting.name = 'BATHROOM_001_LIGHTING';

  const archFactories: [string, () => THREE.Group, [number, number, number]][] = [
    ['BATH_FLOOR_001', () => createBATHFLOOR001({ receiveShadow: true }), [0, -0.04, 0]],
    ['BATH_CEILING_001', () => createBATHCEILING001(), [0, 2.95, 0]],
    ['BATH_WALL_WEST_001', () => createBATHWALLWEST001({ receiveShadow: true }), [-1.06, 0, 0]],
    ['BATH_WALL_EAST_001', () => createBATHWALLEAST001({ receiveShadow: true }), [1.06, 0, 0]],
    ['BATH_WALL_NORTH_001', () => createBATHWALLNORTH001({ receiveShadow: true }), [0, 0, -0.675]],
    ['BATH_WALL_SOUTH_001', () => createBATHWALLSOUTH001({ receiveShadow: true }), [0, 0, 0.675]],
  ];

  for (const [id, fn, pos] of archFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    architecture.add(g);
  }

  const objFactories: [string, () => THREE.Group, [number, number, number], number][] = [
    ['GEYSER_001', () => createGeyserModel(), [-0.86, 2.28, -0.44], Math.PI / 2],
    ['BATH_LIGHT_001', () => createBathLightModel(), [-0.97, 2.38, -0.04], Math.PI / 2],
    ['WATER_TAPS_001', () => createWaterTapsModel(), [-0.97, 0.88, -0.04], Math.PI / 2],
    ['CORNER_SHELVES_001', () => createCornerShelvesModel(), [0.85, 1.62, -0.48], 0],
    ['TOILETRY_CONTAINERS_001', () => createToiletryContainersModel(), [0.85, 1.64, -0.48], 0],
    ['BUCKET_MUG_001', () => createBucketMugModel(), [-0.76, 0, 0.34], 0.4],
  ];

  for (const [id, fn, pos, ry] of objFactories) {
    const g = fn();
    g.name = id;
    g.position.set(...pos);
    g.rotation.y = ry;
    assets.add(g);
  }

  const bulbLight = new THREE.PointLight('#f6f8ff', 1.35, 6.0, 1.8);
  bulbLight.position.set(-0.78, 2.34, -0.04);
  lighting.add(bulbLight);

  scene.add(architecture, assets, lighting);
  return { scene, architecture, assets, lighting };
}
