import * as THREE from 'three';

export type AnimState = 'idle' | 'walk' | 'run' | 'jump' | 'land';

function makeQuatTrack(boneName: string, times: number[], eulerFrames: [number, number, number][]): THREE.QuaternionKeyframeTrack {
  const values: number[] = [];
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  for (const [rx, ry, rz] of eulerFrames) {
    e.set(rx, ry, rz, 'XYZ');
    q.setFromEuler(e);
    values.push(q.x, q.y, q.z, q.w);
  }
  return new THREE.QuaternionKeyframeTrack(`${boneName}.quaternion`, times, values);
}

function makePosTrack(boneName: string, times: number[], posFrames: [number, number, number][]): THREE.VectorKeyframeTrack {
  const values: number[] = [];
  for (const p of posFrames) values.push(p[0], p[1], p[2]);
  return new THREE.VectorKeyframeTrack(`${boneName}.position`, times, values);
}

export class CharacterAnimator {
  public readonly mixer: THREE.AnimationMixer;
  public readonly actions: Record<AnimState, THREE.AnimationAction>;
  public currentState: AnimState = 'idle';

  constructor(root: THREE.Object3D) {
    this.mixer = new THREE.AnimationMixer(root);

    // 1. IDLE (subtle breathing & relaxed arms)
    const idleClip = new THREE.AnimationClip('idle', 2.4, [
      makePosTrack('hips', [0, 1.2, 2.4], [[0, 0.92, 0], [0, 0.926, 0], [0, 0.92, 0]]),
      makeQuatTrack('chest', [0, 1.2, 2.4], [[0.01, 0, 0], [-0.015, 0, 0], [0.01, 0, 0]]),
      makeQuatTrack('upper_arm_l', [0, 1.2, 2.4], [[-0.06, 0, -0.11], [-0.04, 0, -0.13], [-0.06, 0, -0.11]]),
      makeQuatTrack('upper_arm_r', [0, 1.2, 2.4], [[-0.06, 0, 0.11], [-0.04, 0, 0.13], [-0.06, 0, 0.11]]),
      makeQuatTrack('forearm_l', [0, 2.4], [[-0.22, 0, 0], [-0.22, 0, 0]]),
      makeQuatTrack('forearm_r', [0, 2.4], [[-0.22, 0, 0], [-0.22, 0, 0]]),
      makeQuatTrack('thigh_l', [0, 2.4], [[0, 0, -0.03], [0, 0, -0.03]]),
      makeQuatTrack('thigh_r', [0, 2.4], [[0, 0, 0.03], [0, 0, 0.03]]),
      makeQuatTrack('shin_l', [0, 2.4], [[0, 0, 0.03], [0, 0, 0.03]]),
      makeQuatTrack('shin_r', [0, 2.4], [[0, 0, -0.03], [0, 0, -0.03]]),
    ]);

    // 2. WALK (natural opposite arm/leg swing, knee bend, hip bob)
    const wt = [0, 0.25, 0.5, 0.75, 1.0];
    const walkClip = new THREE.AnimationClip('walk', 1.0, [
      makePosTrack('hips', wt, [[0, 0.90, 0], [0, 0.935, 0], [0, 0.90, 0], [0, 0.935, 0], [0, 0.90, 0]]),
      makeQuatTrack('spine', wt, [[0, -0.05, 0], [0, 0, 0], [0, 0.05, 0], [0, 0, 0], [0, -0.05, 0]]),
      makeQuatTrack('thigh_l', wt, [[-0.42, 0, -0.02], [0.05, 0, -0.02], [0.38, 0, -0.02], [-0.15, 0, -0.02], [-0.42, 0, -0.02]]),
      makeQuatTrack('shin_l', wt, [[0.08, 0, 0.02], [0.15, 0, 0.02], [0.45, 0, 0.02], [0.55, 0, 0.02], [0.08, 0, 0.02]]),
      makeQuatTrack('thigh_r', wt, [[0.38, 0, 0.02], [-0.15, 0, 0.02], [-0.42, 0, 0.02], [0.05, 0, 0.02], [0.38, 0, 0.02]]),
      makeQuatTrack('shin_r', wt, [[0.45, 0, -0.02], [0.55, 0, -0.02], [0.08, 0, -0.02], [0.15, 0, -0.02], [0.45, 0, -0.02]]),
      makeQuatTrack('upper_arm_l', wt, [[0.32, 0, -0.10], [0, 0, -0.10], [-0.34, 0, -0.10], [0, 0, -0.10], [0.32, 0, -0.10]]),
      makeQuatTrack('upper_arm_r', wt, [[-0.34, 0, 0.10], [0, 0, 0.10], [0.32, 0, 0.10], [0, 0, 0.10], [-0.34, 0, 0.10]]),
      makeQuatTrack('forearm_l', [0, 1.0], [[-0.38, 0, 0], [-0.38, 0, 0]]),
      makeQuatTrack('forearm_r', [0, 1.0], [[-0.38, 0, 0], [-0.38, 0, 0]]),
    ]);

    // 3. RUN (faster stride, forward lean, deeper knee & elbow bend)
    const rt = [0, 0.16, 0.32, 0.48, 0.64];
    const runClip = new THREE.AnimationClip('run', 0.64, [
      makePosTrack('hips', rt, [[0, 0.87, 0], [0, 0.94, 0], [0, 0.87, 0], [0, 0.94, 0], [0, 0.87, 0]]),
      makeQuatTrack('spine', rt, [[0.14, -0.08, 0], [0.14, 0, 0], [0.14, 0.08, 0], [0.14, 0, 0], [0.14, -0.08, 0]]),
      makeQuatTrack('thigh_l', rt, [[-0.75, 0, -0.02], [0.10, 0, -0.02], [0.65, 0, -0.02], [-0.25, 0, -0.02], [-0.75, 0, -0.02]]),
      makeQuatTrack('shin_l', rt, [[0.18, 0, 0.02], [0.35, 0, 0.02], [0.85, 0, 0.02], [0.95, 0, 0.02], [0.18, 0, 0.02]]),
      makeQuatTrack('thigh_r', rt, [[0.65, 0, 0.02], [-0.25, 0, 0.02], [-0.75, 0, 0.02], [0.10, 0, 0.02], [0.65, 0, 0.02]]),
      makeQuatTrack('shin_r', rt, [[0.85, 0, -0.02], [0.95, 0, -0.02], [0.18, 0, -0.02], [0.35, 0, -0.02], [0.85, 0, -0.02]]),
      makeQuatTrack('upper_arm_l', rt, [[0.62, 0, -0.14], [0, 0, -0.14], [-0.65, 0, -0.14], [0, 0, -0.14], [0.62, 0, -0.14]]),
      makeQuatTrack('upper_arm_r', rt, [[-0.65, 0, 0.14], [0, 0, 0.14], [0.62, 0, 0.14], [0, 0, 0.14], [-0.65, 0, 0.14]]),
      makeQuatTrack('forearm_l', [0, 0.64], [[-0.95, 0, 0], [-0.95, 0, 0]]),
      makeQuatTrack('forearm_r', [0, 0.64], [[-0.95, 0, 0], [-0.95, 0, 0]]),
    ]);

    // 4. JUMP (tucked knees, raised arms)
    const jumpClip = new THREE.AnimationClip('jump', 0.4, [
      makePosTrack('hips', [0, 0.4], [[0, 0.90, 0], [0, 0.93, 0]]),
      makeQuatTrack('thigh_l', [0, 0.4], [[-0.35, 0, -0.04], [-0.45, 0, -0.04]]),
      makeQuatTrack('thigh_r', [0, 0.4], [[-0.25, 0, 0.04], [-0.35, 0, 0.04]]),
      makeQuatTrack('shin_l', [0, 0.4], [[0.55, 0, 0.04], [0.70, 0, 0.04]]),
      makeQuatTrack('shin_r', [0, 0.4], [[0.45, 0, -0.04], [0.60, 0, -0.04]]),
      makeQuatTrack('upper_arm_l', [0, 0.4], [[-0.45, 0, -0.30], [-0.55, 0, -0.35]]),
      makeQuatTrack('upper_arm_r', [0, 0.4], [[-0.45, 0, 0.30], [-0.55, 0, 0.35]]),
    ]);

    // 5. LAND (brief knee absorption)
    const landClip = new THREE.AnimationClip('land', 0.25, [
      makePosTrack('hips', [0, 0.10, 0.25], [[0, 0.84, 0], [0, 0.80, 0], [0, 0.92, 0]]),
      makeQuatTrack('thigh_l', [0, 0.10, 0.25], [[-0.32, 0, -0.03], [-0.40, 0, -0.03], [0, 0, -0.03]]),
      makeQuatTrack('thigh_r', [0, 0.10, 0.25], [[-0.32, 0, 0.03], [-0.40, 0, 0.03], [0, 0, 0.03]]),
      makeQuatTrack('shin_l', [0, 0.10, 0.25], [[0.55, 0, 0.03], [0.68, 0, 0.03], [0, 0, 0.03]]),
      makeQuatTrack('shin_r', [0, 0.10, 0.25], [[0.55, 0, -0.03], [0.68, 0, -0.03], [0, 0, -0.03]]),
    ]);

    this.actions = {
      idle: this.mixer.clipAction(idleClip),
      walk: this.mixer.clipAction(walkClip),
      run: this.mixer.clipAction(runClip),
      jump: this.mixer.clipAction(jumpClip),
      land: this.mixer.clipAction(landClip),
    };
    this.actions.jump.setLoop(THREE.LoopOnce, 1);
    this.actions.jump.clampWhenFinished = true;
    this.actions.land.setLoop(THREE.LoopOnce, 1);
    this.actions.land.clampWhenFinished = true;

    this.actions.idle.play();
  }

  public transitionTo(next: AnimState, fadeSeconds = 0.16): void {
    if (this.currentState === next) return;
    const prevAction = this.actions[this.currentState];
    const nextAction = this.actions[next];
    nextAction.reset().play();
    prevAction.crossFadeTo(nextAction, fadeSeconds, true);
    this.currentState = next;
  }

  public update(dt: number): void {
    this.mixer.update(dt);
  }
}
