import * as THREE from 'three';
import { CharacterAnimator } from '/rooms/living-room/assets/CHARACTER_001/characterAnimator.ts';

export type CameraMode = 'third-person' | 'first-person';

export type ObstacleBox = {
  id: string;
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  cosY: number;
  sinY: number;
};

export type ControllerConfig = {
  character: THREE.Group;
  camera: THREE.PerspectiveCamera;
  collidableRoots: THREE.Object3D[];
  spatialPlacements: Array<{
    id: string;
    kind: string;
    position: [number, number, number];
    rotation: [number, number, number];
    bounds: [number, number, number];
    wallMounted?: boolean;
    support?: string;
  }>;
  roomBounds: { width: number; depth: number; height: number };
  onStateChange?: (info: { mode: CameraMode; anim: string; speed: number; grounded: boolean }) => void;
};

function normalizeAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class CharacterController {
  public readonly character: THREE.Group;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly animator: CharacterAnimator;
  public mode: CameraMode = 'third-person';
  public enabled = true;

  public camYaw = 0.22;
  public camPitch = 0.20;
  public camDistance = 2.15;

  private readonly keys = new Set<string>();
  private readonly obstacles: ObstacleBox[] = [];
  private readonly collidableRoots: THREE.Object3D[];
  private readonly roomHalfW: number;
  private readonly roomHalfD: number;
  private readonly radius = 0.27;

  private velY = 0;
  private grounded = true;
  private landTimer = 0;
  private readonly currentPos = new THREE.Vector3();
  private readonly smoothCamPos = new THREE.Vector3();
  private readonly raycaster = new THREE.Raycaster();
  private readonly onStateChange?: ControllerConfig['onStateChange'];
  private readonly headAndTorsoParts: THREE.Object3D[] = [];

  constructor(cfg: ControllerConfig) {
    this.character = cfg.character;
    this.camera = cfg.camera;
    this.collidableRoots = cfg.collidableRoots;
    this.onStateChange = cfg.onStateChange;

    this.roomHalfW = cfg.roomBounds.width * 0.5;
    this.roomHalfD = cfg.roomBounds.depth * 0.5;
    this.currentPos.copy(this.character.position);
    this.animator = new CharacterAnimator(this.character);

    // Collect only head and neck meshes to hide in first-person so torso, arms, and legs stay visible
    const runtimeNodes = this.character.userData.sculptRuntime?.nodes || {};
    for (const key of ['head', 'neck']) {
      const node = runtimeNodes[key];
      if (!node) continue;
      for (const child of node.children) {
        if (child instanceof THREE.Mesh || (child instanceof THREE.Group && child.name !== 'shoulder_l' && child.name !== 'shoulder_r')) {
          this.headAndTorsoParts.push(child);
        }
      }
    }
    // Also hide thighs/legs in first-person if looking straight down, or keep them? Keep legs visible when looking down, hide pelvis/torso/head!

    // Build 2D OBB obstacles from spatial-layout placements
    const skipIds = new Set([
      'FLOOR_001', 'CEILING_001', 'WALL_WEST_001', 'WALL_EAST_001', 'WALL_NORTH_001', 'WALL_SOUTH_001',
      'CHARACTER_001', 'REMOTE_001', 'TV_CRT_001', 'LAPTOP_001',
      'CLOCK_001', 'CALENDAR_001', 'MEDALS_001', 'ELEC_BOX_001', 'DISPLAY_NICHE_001',
    ]);
    for (const p of cfg.spatialPlacements) {
      if (skipIds.has(p.id) || p.wallMounted || p.position[1] > 1.2) continue;
      if (p.kind === 'architecture' && p.id.startsWith('WINDOW_')) continue;
      if (p.kind === 'architecture') continue; // Room walls handle architectural enclosure
      const yaw = p.rotation?.[1] ?? 0;
      this.obstacles.push({
        id: p.id,
        cx: p.position[0],
        cz: p.position[2],
        hx: p.bounds[0] * 0.5,
        hz: p.bounds[2] * 0.5,
        cosY: Math.cos(yaw),
        sinY: Math.sin(yaw),
      });
    }

    this.smoothCamPos.set(this.currentPos.x, 1.8, this.currentPos.z + 2.1);
  }

  public doorOpenState: Record<string, boolean> = {
    BED_DOOR_001: true,
    DOOR_GREEN_001: true,
    KITCHEN_DOOR_001: true,
    DOOR_WOOD_001: false,
    UTILITY_DOOR_001: false,
    UTILITY_DOOR_002: false,
  };

  private readonly skipObstacleIds = new Set([
    'FLOOR_001', 'CEILING_001', 'WALL_WEST_001', 'WALL_EAST_001', 'WALL_NORTH_001', 'WALL_SOUTH_001',
    'CHARACTER_001', 'REMOTE_001', 'TV_CRT_001', 'LAPTOP_001',
    'CLOCK_001', 'CALENDAR_001', 'MEDALS_001', 'ELEC_BOX_001', 'DISPLAY_NICHE_001',
    'MIRROR_SHELF_001', 'CLOTHES_LINE_001', 'WASHBASIN_001', 'WATER_PURIFIER_001', 'DISH_RACK_001',
  ]);

  public addObstacle(id: string, cx: number, cz: number, hx: number, hz: number, yaw = 0): void {
    if (this.skipObstacleIds.has(id)) return;
    const existing = this.obstacles.find((o) => o.id === id);
    if (existing) {
      existing.cx = cx; existing.cz = cz; existing.hx = hx; existing.hz = hz;
      existing.cosY = Math.cos(yaw); existing.sinY = Math.sin(yaw);
      return;
    }
    this.obstacles.push({ id, cx, cz, hx: Math.max(0.08, hx), hz: Math.max(0.08, hz), cosY: Math.cos(yaw), sinY: Math.sin(yaw) });
  }

  public updateObstacleTransform(id: string, x: number, z: number, yaw: number): void {
    const ob = this.obstacles.find((o) => o.id === id);
    if (!ob) return;
    ob.cx = x;
    ob.cz = z;
    ob.cosY = Math.cos(yaw);
    ob.sinY = Math.sin(yaw);
  }

  public removeObstacle(id: string): void {
    const idx = this.obstacles.findIndex((o) => o.id === id);
    if (idx !== -1) this.obstacles.splice(idx, 1);
  }

  public onKeyDown(code: string): void {
    this.keys.add(code);
    if (!this.enabled) return;
    if (code === 'KeyV') {
      this.setMode(this.mode === 'third-person' ? 'first-person' : 'third-person');
    } else if (code === 'Space' && this.grounded) {
      this.velY = 5.8;
      this.grounded = false;
      this.animator.transitionTo('jump', 0.08);
    }
  }

  public onKeyUp(code: string): void {
    this.keys.delete(code);
  }

  public onMouseMove(dx: number, dy: number): void {
    if (!this.enabled) return;
    this.camYaw -= dx * 0.0026;
    const minPitch = this.mode === 'first-person' ? -1.25 : -0.35;
    const maxPitch = this.mode === 'first-person' ? 1.25 : 1.05;
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * 0.0022, minPitch, maxPitch);
  }

  public onWheel(deltaY: number): void {
    if (!this.enabled || this.mode !== 'third-person') return;
    this.camDistance = THREE.MathUtils.clamp(this.camDistance + deltaY * 0.002, 1.15, 4.2);
  }

  public setMode(next: CameraMode): void {
    this.mode = next;
    for (const part of this.headAndTorsoParts) {
      part.visible = true;
    }
    if (next === 'first-person') {
      this.camPitch = THREE.MathUtils.clamp(this.camPitch, -1.25, 1.25);
    } else {
      this.camPitch = THREE.MathUtils.clamp(this.camPitch, -0.35, 1.05);
    }
  }

  private resolveCollisions(pos: THREE.Vector3): void {
    // 1. Multi-room walkable floor bounds (same-axis bedroom shifted left, door facing right into vestibule):
    //    Living room: x in [-1.70, +1.70], z in [-2.40, +2.40]
    //    Vestibule: z in [-3.52, -2.35], x in [-1.345, -0.25] (dead-end wall at z=-3.55, BED_DOOR_001 on left x=-1.345 for z in [-3.49, -2.61])
    //    Connected bedroom: x in [-4.70, -1.345], z in [-6.25, -2.55]
    const r = this.radius + 0.02;
    if (pos.x < -1.75 && pos.z >= 0.35) {
      // Inside connected KITCHEN_001 (x in [-4.45, -1.75], z in [0.95, 2.38])
      // Allow exiting back (+X) into living room ONLY when KITCHEN_DOOR_001 is open
      if (this.doorOpenState.KITCHEN_DOOR_001 && pos.z >= 0.93 && pos.z <= 1.67) {
        pos.x = Math.max(pos.x, -4.45 + r);
      } else {
        pos.x = THREE.MathUtils.clamp(pos.x, -4.45 + r, -1.75 - r * 0.5);
      }
      if (pos.x > -2.35) {
        pos.z = THREE.MathUtils.clamp(pos.z, 0.93 + r * 0.4, 2.38 - r);
      } else {
        pos.z = THREE.MathUtils.clamp(pos.z, 0.95 + r, 2.38 - r);
      }
    } else if (pos.x < -1.75 && pos.z >= -2.40) {
      // Inside connected NEXT_ROOM_001 (x in [-4.90, -1.75], z in [-2.35, 0.25])
      // Allow exiting back (+X) into living room ONLY when DOOR_GREEN_001 is open
      if (this.doorOpenState.DOOR_GREEN_001 && pos.z >= -0.96 && pos.z <= -0.20) {
        pos.x = Math.max(pos.x, -4.90 + r);
      } else {
        pos.x = THREE.MathUtils.clamp(pos.x, -4.90 + r, -1.75 - r * 0.5);
      }
      pos.z = THREE.MathUtils.clamp(pos.z, -2.35 + r, 0.25 - r);
    } else if (pos.z >= -2.40) {
      // Inside living room: allow crossing x < -1.75 ONLY through OPEN DOOR_KITCHEN_001 or OPEN DOOR_GREEN_001
      const canKitchen = this.doorOpenState.KITCHEN_DOOR_001 && pos.z >= 0.93 && pos.z <= 1.67;
      const canNextRoom = this.doorOpenState.DOOR_GREEN_001 && pos.z >= -0.96 && pos.z <= -0.20;
      if (canKitchen || canNextRoom) {
        pos.x = Math.min(pos.x, this.roomHalfW - r);
      } else {
        pos.x = THREE.MathUtils.clamp(pos.x, -this.roomHalfW + r, this.roomHalfW - r);
      }
      pos.z = Math.min(pos.z, 2.95 - r);
      if (pos.x < -1.62 || pos.x > -0.22) {
        pos.z = Math.max(pos.z, -2.40 + r);
      }
    } else if (pos.x >= -1.62) {
      // Inside vestibule behind ARCH_OPENING_001 OR L-shaped UTILITY_ROOM_001:
      // Leg 1 (+X): x in [-1.62, +1.68], z in [-3.62, -2.52]
      // Leg 2 (-Z, sharp left): x in [+0.66, +1.68], z in [-6.30, -2.52]
      pos.x = Math.min(pos.x, 1.68 - r);
      if (pos.x > 0.50) {
        pos.z = THREE.MathUtils.clamp(pos.z, -6.30 + r, -2.52 - r * 0.5);
        // Block closed bathroom/toilet doors on left wall (x = +0.62)
        const inDoor1 = this.doorOpenState.UTILITY_DOOR_001 && pos.z >= -4.75 && pos.z <= -4.00;
        const inDoor2 = this.doorOpenState.UTILITY_DOOR_002 && pos.z >= -6.10 && pos.z <= -5.35;
        if (!inDoor1 && !inDoor2 && pos.z < -3.65) {
          pos.x = Math.max(pos.x, 0.62 + r);
        } else if (inDoor1 || inDoor2) {
          pos.x = Math.max(pos.x, -1.55 + r);
        } else if (pos.z < -3.65) {
          pos.x = Math.max(pos.x, 0.15 + r);
        }
      } else if (pos.z <= -3.70 && pos.z >= -5.05 && pos.x >= -1.62) {
        // Inside BATHROOM_001 (x in [-1.55, +0.62], z in [-5.00, -3.76])
        pos.z = THREE.MathUtils.clamp(pos.z, -5.00 + r, -3.76 - r);
        pos.x = Math.max(pos.x, -1.55 + r);
        if (!this.doorOpenState.UTILITY_DOOR_001 || pos.z < -4.75 || pos.z > -4.00) {
          pos.x = Math.min(pos.x, 0.48 - r * 0.5);
        }
      } else if (pos.z < -5.05 && pos.z >= -6.40 && pos.x >= -1.62) {
        // Inside TOILET_ROOM_001 (x in [-1.55, +0.62], z in [-6.34, -5.10])
        pos.z = THREE.MathUtils.clamp(pos.z, -6.34 + r, -5.10 - r);
        pos.x = Math.max(pos.x, -1.55 + r);
        if (!this.doorOpenState.UTILITY_DOOR_002 || pos.z < -6.10 || pos.z > -5.35) {
          pos.x = Math.min(pos.x, 0.48 - r * 0.5);
        }
      } else {
        pos.z = Math.max(pos.z, -3.62 + r);
        if (pos.x > -0.22) {
          pos.z = Math.min(pos.z, -2.52 - r * 0.5);
        }
      }
      // Only allow crossing x < -1.62 through OPEN BED_DOOR_001 (z in [-3.49, -2.61])
      if (!this.doorOpenState.BED_DOOR_001 || pos.z > -2.65) {
        pos.x = Math.max(pos.x, -1.62 + r * 0.5);
      }
    } else {
      // Inside connected bedroom: allow exiting back ONLY through OPEN BED_DOOR_001 (z in [-3.49, -2.61])
      pos.z = THREE.MathUtils.clamp(pos.z, -6.25 + r, -2.55 - r);
      if (this.doorOpenState.BED_DOOR_001 && pos.z >= -3.49 && pos.z <= -2.61) {
        pos.x = Math.max(pos.x, -4.95 + r);
      } else {
        pos.x = THREE.MathUtils.clamp(pos.x, -4.95 + r, -1.62 - r * 0.5);
      }
    }

    // 2. Circle vs OBB push-out for every furniture obstacle
    for (const ob of this.obstacles) {
      const dx = pos.x - ob.cx;
      const dz = pos.z - ob.cz;
      // Transform into obstacle local XZ
      const lx = dx * ob.cosY + dz * ob.sinY;
      const lz = -dx * ob.sinY + dz * ob.cosY;

      const clampedX = THREE.MathUtils.clamp(lx, -ob.hx, ob.hx);
      const clampedZ = THREE.MathUtils.clamp(lz, -ob.hz, ob.hz);
      const diffX = lx - clampedX;
      const diffZ = lz - clampedZ;
      const distSq = diffX * diffX + diffZ * diffZ;

      if (distSq < this.radius * this.radius) {
        let pushLX = 0;
        let pushLZ = 0;
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const overlap = this.radius - dist;
          pushLX = (diffX / dist) * overlap;
          pushLZ = (diffZ / dist) * overlap;
        } else {
          // Inside OBB center: push out along nearest edge
          const penX = ob.hx - Math.abs(lx);
          const penZ = ob.hz - Math.abs(lz);
          if (penX < penZ) {
            pushLX = (lx >= 0 ? 1 : -1) * (penX + this.radius);
          } else {
            pushLZ = (lz >= 0 ? 1 : -1) * (penZ + this.radius);
          }
        }
        // Transform push back to world XZ
        pos.x += pushLX * ob.cosY - pushLZ * ob.sinY;
        pos.z += pushLX * ob.sinY + pushLZ * ob.cosY;
      }
    }
  }

  public update(dt: number): void {
    if (!this.enabled) return;

    // Horizontal input relative to camera yaw
    let inputForward = 0;
    let inputRight = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inputForward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inputForward -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inputRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inputRight -= 1;

    const isMoving = inputForward !== 0 || inputRight !== 0;
    const isRunning = isMoving && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'));
    const moveSpeed = isRunning ? 3.1 : 1.45;

    if (isMoving) {
      // Camera forward in XZ: (-sin(camYaw), -cos(camYaw))
      const fwdX = -Math.sin(this.camYaw);
      const fwdZ = -Math.cos(this.camYaw);
      const rightX = Math.cos(this.camYaw);
      const rightZ = -Math.sin(this.camYaw);

      let moveX = fwdX * inputForward + rightX * inputRight;
      let moveZ = fwdZ * inputForward + rightZ * inputRight;
      const len = Math.hypot(moveX, moveZ);
      if (len > 1e-6) {
        moveX /= len;
        moveZ /= len;
      }

      this.currentPos.x += moveX * moveSpeed * dt;
      this.currentPos.z += moveZ * moveSpeed * dt;
      this.resolveCollisions(this.currentPos);

      if (this.mode === 'third-person') {
        const targetYaw = Math.atan2(moveX, moveZ);
        const diff = normalizeAngle(targetYaw - this.character.rotation.y);
        this.character.rotation.y += diff * Math.min(1, dt * 11);
      }
    }

    if (this.mode === 'first-person') {
      // Character faces camera horizontal viewing direction (+Z is character forward)
      this.character.rotation.y = this.camYaw + Math.PI;
    }

    // Gravity, jump, and floor detection (including 0.22m raised toilet platform)
    const groundY = (this.currentPos.x >= -1.62 && this.currentPos.x <= 0.10 && this.currentPos.z < -5.05 && this.currentPos.z >= -6.40) ? 0.22 : 0;
    if (!this.grounded) {
      this.velY -= 18.0 * dt;
      this.currentPos.y += this.velY * dt;
      if (this.currentPos.y <= groundY) {
        this.currentPos.y = groundY;
        this.velY = 0;
        this.grounded = true;
        this.landTimer = 0.22;
        this.animator.transitionTo('land', 0.06);
      }
    } else {
      this.currentPos.y = groundY;
      if (this.landTimer > 0) this.landTimer -= dt;
    }

    // Update character transform
    this.character.position.copy(this.currentPos);

    // Animation state machine
    if (this.grounded && this.landTimer <= 0) {
      if (isMoving) {
        this.animator.transitionTo(isRunning ? 'run' : 'walk', 0.14);
      } else {
        this.animator.transitionTo('idle', 0.18);
      }
    }
    this.animator.update(dt);

    // Camera update
    if (this.mode === 'first-person') {
      const eyeY = this.currentPos.y + 1.43;
      const horizFwdX = -Math.sin(this.camYaw);
      const horizFwdZ = -Math.cos(this.camYaw);
      const camX = this.currentPos.x + horizFwdX * 0.13;
      const camZ = this.currentPos.z + horizFwdZ * 0.13;
      const fwdX = horizFwdX * Math.cos(this.camPitch);
      const fwdY = -Math.sin(this.camPitch);
      const fwdZ = horizFwdZ * Math.cos(this.camPitch);
      this.camera.position.set(camX, eyeY, camZ);
      this.camera.lookAt(camX + fwdX, eyeY + fwdY, camZ + fwdZ);
    } else {
      // Third-person GTA-style camera with wall/furniture collision raycast
      const pivot = new THREE.Vector3(this.currentPos.x, this.currentPos.y + 1.21, this.currentPos.z);
      const offsetX = Math.sin(this.camYaw) * Math.cos(this.camPitch) * this.camDistance;
      const offsetY = Math.sin(this.camPitch) * this.camDistance;
      const offsetZ = Math.cos(this.camYaw) * Math.cos(this.camPitch) * this.camDistance;
      const desiredCam = new THREE.Vector3(pivot.x + offsetX, Math.max(0.25, pivot.y + offsetY), pivot.z + offsetZ);

      const dir = new THREE.Vector3().subVectors(desiredCam, pivot);
      const dist = dir.length();
      if (dist > 0.05) {
        dir.normalize();
        this.raycaster.set(pivot, dir);
        this.raycaster.far = dist;
        const hits = this.raycaster.intersectObjects(this.collidableRoots, true);
        if (hits.length > 0) {
          const safeDist = Math.max(0.45, hits[0].distance - 0.15);
          desiredCam.copy(pivot).addScaledVector(dir, safeDist);
        }
      }

      this.smoothCamPos.lerp(desiredCam, Math.min(1, dt * 14));
      this.camera.position.copy(this.smoothCamPos);
      this.camera.lookAt(pivot);
    }

    this.onStateChange?.({
      mode: this.mode,
      anim: this.animator.currentState,
      speed: isMoving ? moveSpeed : 0,
      grounded: this.grounded,
    });
  }
}
