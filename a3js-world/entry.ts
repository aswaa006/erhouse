import type * as THREE from "three";
import { createCombinedHouseScene } from "../scene/house-assembly";

export interface A3JSHouseRuntimeContext {
  THREE: typeof THREE;
  plot: {
    id: string;
    plotCode: string;
    width: number;
    depth: number;
    maxHeight: number;
    position: { x: number; y: number; z: number };
    rotationY: number;
  };
  registerDisposable: (resource: { dispose: () => void }) => void;
  addInteraction: (interaction: {
    id: string;
    label: string;
    position: [number, number, number];
  }) => void;
}

/**
 * Universal A3JS Open World entry point for Erode House.
 * Assembles the original 7-room procedural Three.js house without GLB/GLTF or iframes.
 */
export async function createHouse(context: A3JSHouseRuntimeContext): Promise<THREE.Group> {
  const { THREE } = context;
  const house = new THREE.Group();
  house.name = "ERODE_HOUSE_OPEN_WORLD";

  const combined = createCombinedHouseScene(undefined);

  // Remove the standalone playable character mesh so only the Open World avatar is shown
  const human =
    combined.assets.getObjectByName("CHARACTER_001") ??
    combined.scene.getObjectByName("CHARACTER_001");
  if (human?.parent) {
    human.parent.remove(human);
  }

  // Move all room groups, architecture, furniture, and interior lights from combined.scene
  // while skipping global sky/sun lights that belong to the shared neighbourhood.
  for (const child of [...combined.scene.children]) {
    if (
      child instanceof THREE.HemisphereLight ||
      child instanceof THREE.DirectionalLight
    ) {
      continue;
    }
    house.add(child);
  }

  return house;
}
