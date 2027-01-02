import type * as THREE from "three";
import { createCombinedHouseScene } from "../scene/house-assembly";
import { CharacterAnimator } from "../rooms/living-room/assets/CHARACTER_001/characterAnimator";
import { InteractiveDoorManager, type InteractiveDoor } from "../runtime/doors/doorSystem";

export interface A3JSHouseRuntimeContext {
  THREE: typeof THREE;
  renderer?: THREE.WebGLRenderer;
  scene?: THREE.Scene;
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
  registerUpdate?: (cb: (dt: number) => void) => void;
  registerDoor?: (door: InteractiveDoor) => void;
  addInteraction: (interaction: {
    id: string;
    label: string;
    position: [number, number, number];
  }) => void;
}

/**
 * Universal A3JS Open World entry point for Erode House.
 * Uses the same canonical `createCombinedHouseScene(renderer)` as standalone Erode House,
 * preserves all 7 rooms, furniture, lighting, `CHARACTER_001`, and registers all interactive doors.
 */
export async function createHouse(context: A3JSHouseRuntimeContext): Promise<THREE.Group> {
  const { THREE } = context;
  const house = new THREE.Group();
  house.name = "ERODE_HOUSE_OPEN_WORLD";

  const combined = createCombinedHouseScene(context.renderer);

  // Forward generated RoomEnvironment IBL if host scene has none; otherwise dispose duplicate
  if (combined.scene.environment) {
    if (context.scene && !context.scene.environment) {
      context.scene.environment = combined.scene.environment;
      context.scene.environmentIntensity = combined.scene.environmentIntensity;
      context.registerDisposable(combined.scene.environment);
    } else {
      combined.scene.environment.dispose();
    }
  }

  // Move all room groups, architecture, furniture, CHARACTER_001, and lighting into the house group
  for (const child of [...combined.scene.children]) {
    house.add(child);
  }

  // Register interactive doors via canonical door system
  const doorManager = new InteractiveDoorManager(house);
  for (const door of doorManager.doors) {
    context.registerDoor?.(door);
  }
  context.registerUpdate?.((dt) => {
    doorManager.update(dt);
    house.traverse((obj) => {
      if (obj.name === "CEILING_FAN_rotor") obj.rotation.y += dt * 4.5;
    });
  });
  context.registerDisposable({ dispose: () => doorManager.dispose() });

  // Preserve CHARACTER_001 as the house's resident character with its original idle animation
  const resident = house.getObjectByName("CHARACTER_001");
  if (resident && context.registerUpdate) {
    const animator = new CharacterAnimator(resident);
    animator.transitionTo("idle");
    context.registerUpdate((dt) => {
      animator.update(dt);
    });
    context.registerDisposable({
      dispose: () => {
        animator.mixer.stopAllAction();
        animator.mixer.uncacheRoot(resident);
      },
    });
  }

  return house;
}
