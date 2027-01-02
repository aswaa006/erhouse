import * as THREE from 'three';
import { createAssembledScene as createLivingRoomScene } from '/rooms/living-room/scene/scene-assembly.ts';
import { createCEILINGFAN001 } from '/rooms/living-room/assets/CEILING_FAN_001/createModel.ts';
import { createAssembledScene as createBedroomScene } from '/rooms/bedroom/scene/scene-assembly.ts';
import { SPATIAL_LAYOUT as BEDROOM_SPATIAL } from '/rooms/bedroom/scene/spatial-layout.ts';
import { createAssembledScene as createKitchenScene } from '/rooms/kitchen/scene/scene-assembly.ts';
import { SPATIAL_LAYOUT as KITCHEN_SPATIAL } from '/rooms/kitchen/scene/spatial-layout.ts';
import { createAssembledScene as createNextRoomScene } from '/rooms/next-room/scene/scene-assembly.ts';
import { SPATIAL_LAYOUT as NEXT_SPATIAL } from '/rooms/next-room/scene/spatial-layout.ts';
import { createAssembledScene as createUtilityScene } from '/rooms/utility-room/scene/scene-assembly.ts';
import { SPATIAL_LAYOUT as UTILITY_SPATIAL } from '/rooms/utility-room/scene/spatial-layout.ts';
import { createAssembledScene as createBathroomScene } from '/rooms/bathroom/scene/scene-assembly.ts';
import { SPATIAL_LAYOUT as BATHROOM_SPATIAL } from '/rooms/bathroom/scene/spatial-layout.ts';
import { createAssembledScene as createToiletScene } from '/rooms/toilet/scene/scene-assembly.ts';
import { SPATIAL_LAYOUT as TOILET_SPATIAL } from '/rooms/toilet/scene/spatial-layout.ts';
import { createPlasticArmchairModel } from '/rooms/living-room/assets/CHAIR_PLASTIC_001/createModel.ts';
import savedEdits from './saved-edits.json';

export const BEDROOM_OFFSET: [number, number, number] = [-3.32, 0.0, -4.40];
export const BEDROOM_ROT_Y = 0;
export const KITCHEN_OFFSET: [number, number, number] = [-3.40, 0.0, 1.67];
export const NEXT_ROOM_OFFSET: [number, number, number] = [-3.38, 0.0, -1.05];
export const UTILITY_OFFSET: [number, number, number] = [1.62, 0.0, -3.09];
export const BATHROOM_OFFSET: [number, number, number] = [-0.56, 0.0, -4.375];
export const TOILET_OFFSET: [number, number, number] = [-0.56, 0.0, -5.725];

export function bedroomLocalToWorld(pos: [number, number, number]): [number, number, number] {
  return [
    pos[0] + BEDROOM_OFFSET[0],
    pos[1] + BEDROOM_OFFSET[1],
    pos[2] + BEDROOM_OFFSET[2],
  ];
}

export function createCombinedHouseScene(renderer?: THREE.WebGLRenderer): {
  scene: THREE.Scene;
  architecture: THREE.Group;
  assets: THREE.Group;
  bedroomGroup: THREE.Group;
  bedroomPlacements: typeof BEDROOM_SPATIAL.placements;
  kitchenGroup: THREE.Group;
  kitchenPlacements: typeof KITCHEN_SPATIAL.placements;
  nextRoomGroup: THREE.Group;
  nextRoomPlacements: typeof NEXT_SPATIAL.placements;
  utilityGroup: THREE.Group;
  utilityPlacements: typeof UTILITY_SPATIAL.placements;
  bathroomGroup: THREE.Group;
  bathroomPlacements: typeof BATHROOM_SPATIAL.placements;
  toiletGroup: THREE.Group;
  toiletPlacements: typeof TOILET_SPATIAL.placements;
} {
  const { scene, architecture, assets } = createLivingRoomScene(renderer);

  // Keep ARCH_OPENING_001's straight-ahead dead-end wall aligned flush with UTILITY_WALL_NORTH_001
  const arch = architecture.getObjectByName('ARCH_OPENING_001');
  if (arch) {
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0x5b8559, roughness: 0.5 });
    const skirtBack = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.10, 0.04), skirtMat);
    skirtBack.position.set(-0.20, 0.05, -1.20);
    arch.add(skirtBack);
  }

  // Mount bedroom unrotated (same axis as hall) shifted left; relocate BED_DOOR_001 alone to face right (+X) into vestibule
  const bed = createBedroomScene(undefined);
  const bedroomGroup = new THREE.Group();
  bedroomGroup.name = 'BEDROOM_001_ROOT';
  bedroomGroup.position.set(...BEDROOM_OFFSET);
  bedroomGroup.rotation.y = BEDROOM_ROT_Y;

  const bedDoor = bed.architecture.getObjectByName('BED_DOOR_001');
  if (bedDoor) {
    bedDoor.position.set(1.625, 0, 1.38);
    bedDoor.rotation.y = Math.PI / 2;
  }

  // Cut doorway opening (z in [0.94, 1.82], y in [0, 2.08]) in BED_WALL_EAST_001 and keep wall flush behind left arch jamb
  const eastWall = bed.architecture.getObjectByName('BED_WALL_EAST_001');
  if (eastWall) {
    eastWall.clear();
    eastWall.position.x = 1.625;
    const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8d8dc', THREE.SRGBColorSpace), roughness: 0.90, envMapIntensity: 0.18 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, envMapIntensity: 0.25 });
    const shape = new THREE.Shape();
    shape.moveTo(-1.825, 0);
    shape.lineTo(0.94, 0);
    shape.lineTo(0.94, 2.08);
    shape.lineTo(1.82, 2.08);
    shape.lineTo(1.82, 0);
    shape.lineTo(1.98, 0);
    shape.lineTo(1.98, 2.95);
    shape.lineTo(-1.825, 2.95);
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
    geom.translate(0, 0, -0.08);
    geom.rotateY(-Math.PI / 2);
    const wallMesh = new THREE.Mesh(geom, wallMat);
    wallMesh.castShadow = true; wallMesh.receiveShadow = true;
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 2.735), skirtMat);
    sk.position.set(-0.09, 0.05, -0.4575);
    eastWall.add(wallMesh, sk);
  }

  // Fill old doorway opening in BED_WALL_SOUTH_001
  const southWall = bed.architecture.getObjectByName('BED_WALL_SOUTH_001');
  if (southWall) {
    const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8d8dc', THREE.SRGBColorSpace), roughness: 0.90, envMapIntensity: 0.18 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, envMapIntensity: 0.25 });
    const plug = new THREE.Mesh(new THREE.BoxGeometry(0.90, 2.10, 0.16), wallMat);
    plug.position.set(1.01, 1.05, 0);
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.10, 0.02), skirtMat);
    sk.position.set(1.01, 0.05, -0.09);
    southWall.add(plug, sk);
  }

  bedroomGroup.add(bed.architecture);
  const bedFan = createCEILINGFAN001({ castShadow: true, receiveShadow: true });
  bedFan.name = 'BED_CEILING_FAN_001';
  bedFan.position.set(0.10, 2.95, 0.0);
  bed.assets.add(bedFan);
  bedroomGroup.add(bed.assets);
  bedroomGroup.add(bed.lighting);
  scene.add(bedroomGroup);

  const bedroomPlacements = BEDROOM_SPATIAL.placements.map((p) => ({
    ...p,
    position: bedroomLocalToWorld(p.position),
    rotation: [p.rotation[0], p.rotation[1] + BEDROOM_ROT_Y, p.rotation[2]] as [number, number, number],
  }));

  // Remove old dummy kitchen alcove from DOOR_KITCHEN_001 and mount real KITCHEN_001
  const oldKitchenDoor = architecture.getObjectByName('DOOR_KITCHEN_001');
  if (oldKitchenDoor) oldKitchenDoor.visible = false;

  const kit = createKitchenScene(undefined);
  const kEastWall = kit.architecture.getObjectByName('KITCHEN_WALL_EAST_001');
  if (kEastWall) kEastWall.position.x = 1.62; // keep behind WALL_WEST_001 hall face (-1.70) to prevent skirting z-fighting
  const kDoor = kit.architecture.getObjectByName('KITCHEN_DOOR_001');
  if (kDoor) kDoor.position.set(1.70, 0, -0.37); // align with WALL_WEST_001 & KITCHEN_WALL_EAST_001 doorway (world z = 1.30)
  const kitchenGroup = new THREE.Group();
  kitchenGroup.name = 'KITCHEN_001_ROOT';
  kitchenGroup.position.set(...KITCHEN_OFFSET);
  kitchenGroup.add(kit.architecture);
  kitchenGroup.add(kit.assets);
  kitchenGroup.add(kit.lighting);
  scene.add(kitchenGroup);

  const kitchenPlacements = KITCHEN_SPATIAL.placements.map((p) => ({
    ...p,
    position: [
      p.position[0] + KITCHEN_OFFSET[0],
      p.position[1] + KITCHEN_OFFSET[1],
      p.position[2] + KITCHEN_OFFSET[2],
    ] as [number, number, number],
  }));

  // Mount NEXT_ROOM_001 aligned to DOOR_GREEN_001 ([-1.70, 0, -0.58]) & WINDOW_GREEN_SIDE_001
  const nxt = createNextRoomScene(undefined);
  const nextRoomGroup = new THREE.Group();
  nextRoomGroup.name = 'NEXT_ROOM_001_ROOT';
  nextRoomGroup.position.set(...NEXT_ROOM_OFFSET);
  nextRoomGroup.add(nxt.architecture);
  nextRoomGroup.add(nxt.assets);
  nextRoomGroup.add(nxt.lighting);
  scene.add(nextRoomGroup);

  const nextRoomPlacements = NEXT_SPATIAL.placements.map((p) => ({
    ...p,
    position: [
      p.position[0] + NEXT_ROOM_OFFSET[0],
      p.position[1] + NEXT_ROOM_OFFSET[1],
      p.position[2] + NEXT_ROOM_OFFSET[2],
    ] as [number, number, number],
  }));

  // Mount UTILITY_ROOM_001 opposite BED_DOOR_001 on the right (+X) side of the vestibule
  const util = createUtilityScene(undefined);
  const utilityGroup = new THREE.Group();
  utilityGroup.name = 'UTILITY_ROOM_001_ROOT';
  utilityGroup.position.set(...UTILITY_OFFSET);
  utilityGroup.add(util.architecture);
  utilityGroup.add(util.assets);
  utilityGroup.add(util.lighting);
  scene.add(utilityGroup);

  const utilityPlacements = UTILITY_SPATIAL.placements.map((p) => ({
    ...p,
    position: [
      p.position[0] + UTILITY_OFFSET[0],
      p.position[1] + UTILITY_OFFSET[1],
      p.position[2] + UTILITY_OFFSET[2],
    ] as [number, number, number],
  }));

  // Mount BATHROOM_001 behind UTILITY_DOOR_001 (world x=+0.56, z=-4.48)
  const bath = createBathroomScene(undefined);
  const bathroomGroup = new THREE.Group();
  bathroomGroup.name = 'BATHROOM_001_ROOT';
  bathroomGroup.position.set(...BATHROOM_OFFSET);
  bathroomGroup.add(bath.architecture);
  bathroomGroup.add(bath.assets);
  bathroomGroup.add(bath.lighting);
  scene.add(bathroomGroup);

  const bathroomPlacements = BATHROOM_SPATIAL.placements.map((p) => ({
    ...p,
    position: [
      p.position[0] + BATHROOM_OFFSET[0],
      p.position[1] + BATHROOM_OFFSET[1],
      p.position[2] + BATHROOM_OFFSET[2],
    ] as [number, number, number],
  }));

  // Mount TOILET_ROOM_001 behind UTILITY_DOOR_002 (world x=+0.56, z=-5.62)
  const tol = createToiletScene(undefined);
  const toiletGroup = new THREE.Group();
  toiletGroup.name = 'TOILET_ROOM_001_ROOT';
  toiletGroup.position.set(...TOILET_OFFSET);
  toiletGroup.add(tol.architecture);
  toiletGroup.add(tol.assets);
  toiletGroup.add(tol.lighting);
  scene.add(toiletGroup);

  const toiletPlacements = TOILET_SPATIAL.placements.map((p) => ({
    ...p,
    position: [
      p.position[0] + TOILET_OFFSET[0],
      p.position[1] + TOILET_OFFSET[1],
      p.position[2] + TOILET_OFFSET[2],
    ] as [number, number, number],
  }));

  // Apply canonical saved-edits.json (deleted, transforms, added) so standalone Vite, local preview, and A3JS Open World render the exact same scene
  const edits = savedEdits as {
    deleted?: string[];
    transforms?: Record<string, { px: number; py: number; pz: number; rx: number; ry: number; rz: number; sx: number; sy: number; sz: number }>;
    added?: Array<{ uid: string; exportName: string; px: number; py: number; pz: number; rx: number; ry: number; rz: number; sx: number; sy: number; sz: number }>;
  };
  const deletedSet = new Set(edits.deleted ?? []);
  for (const id of deletedSet) {
    const obj = scene.getObjectByName(id);
    if (obj?.parent) obj.parent.remove(obj);
  }
  for (const [id, t] of Object.entries(edits.transforms ?? {})) {
    if (deletedSet.has(id)) continue;
    const obj = scene.getObjectByName(id);
    if (obj) {
      obj.position.set(t.px, t.py, t.pz);
      obj.rotation.set(t.rx, t.ry, t.rz);
      obj.scale.set(t.sx, t.sy, t.sz);
    }
  }
  const addedFactories: Record<string, (opts?: { castShadow?: boolean; receiveShadow?: boolean }) => THREE.Group> = {
    createPlasticArmchairModel,
  };
  for (const item of edits.added ?? []) {
    if (deletedSet.has(item.uid) || scene.getObjectByName(item.uid)) continue;
    const factory = addedFactories[item.exportName];
    if (!factory) continue;
    const obj = factory({ castShadow: true, receiveShadow: true });
    obj.name = item.uid;
    obj.position.set(item.px, item.py, item.pz);
    obj.rotation.set(item.rx, item.ry, item.rz);
    obj.scale.set(item.sx, item.sy, item.sz);
    assets.add(obj);
  }

  // Prevent overlapping shadow-map acne, flickering, and over-bright combined lighting across the house
  let primaryShadowLightSet = false;
  let primaryHemiSet = false;
  scene.traverse((obj: any) => {
    if (obj.isHemisphereLight) {
      if (!primaryHemiSet) {
        primaryHemiSet = true;
      } else {
        obj.intensity *= 0.45;
      }
    }
    if (obj.isDirectionalLight) {
      if (!primaryShadowLightSet && obj.castShadow) {
        primaryShadowLightSet = true;
        obj.intensity = Math.min(obj.intensity, 1.25);
        obj.shadow.mapSize.set(2048, 2048);
        obj.shadow.camera.left = -7.5;
        obj.shadow.camera.right = 7.5;
        obj.shadow.camera.top = 7.5;
        obj.shadow.camera.bottom = -7.5;
        obj.shadow.camera.near = 0.5;
        obj.shadow.camera.far = 22;
        obj.shadow.bias = -0.001;
        obj.shadow.normalBias = 0.04;
        obj.shadow.camera.updateProjectionMatrix();
      } else {
        obj.castShadow = false;
        obj.intensity *= 0.45;
      }
    }
    if (obj.isMesh && /FLOOR|hallFloor/i.test(obj.name || obj.parent?.name || '')) {
      obj.castShadow = false;
      obj.receiveShadow = true;
    }
  });

  return { scene, architecture, assets, bedroomGroup, bedroomPlacements, kitchenGroup, kitchenPlacements, nextRoomGroup, nextRoomPlacements, utilityGroup, utilityPlacements, bathroomGroup, bathroomPlacements, toiletGroup, toiletPlacements };
}
