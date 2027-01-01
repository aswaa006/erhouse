import * as THREE from 'three';
import { createCharacterHead } from './createHead.ts';

export type CharacterModelOptions = {
  wireframe?: boolean;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

function createFaceTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Base warm medium-tan South Asian skin tone
  ctx.fillStyle = '#b88462';
  ctx.fillRect(0, 0, w, h);

  // Subtle tonal warmth on cheeks, nose, and forehead (front face is centered at u=0.5, v=0.5)
  const cheekGradL = ctx.createRadialGradient(w * 0.43, h * 0.54, 10, w * 0.43, h * 0.54, 65);
  cheekGradL.addColorStop(0, 'rgba(196, 122, 92, 0.35)');
  cheekGradL.addColorStop(1, 'rgba(196, 122, 92, 0)');
  ctx.fillStyle = cheekGradL;
  ctx.fillRect(0, 0, w, h);

  const cheekGradR = ctx.createRadialGradient(w * 0.57, h * 0.54, 10, w * 0.57, h * 0.54, 65);
  cheekGradR.addColorStop(0, 'rgba(196, 122, 92, 0.35)');
  cheekGradR.addColorStop(1, 'rgba(196, 122, 92, 0)');
  ctx.fillStyle = cheekGradR;
  ctx.fillRect(0, 0, w, h);

  // Subtle under-eye & temple shading
  for (const ex of [w * 0.445, w * 0.555]) {
    const eyeShadow = ctx.createRadialGradient(ex, h * 0.47, 6, ex, h * 0.47, 36);
    eyeShadow.addColorStop(0, 'rgba(110, 68, 48, 0.38)');
    eyeShadow.addColorStop(1, 'rgba(110, 68, 48, 0)');
    ctx.fillStyle = eyeShadow;
    ctx.fillRect(0, 0, w, h);
  }

  // Thick, dark, slightly arched eyebrows (matching close-up Image 2)
  ctx.fillStyle = '#191716';
  for (const [dir, bx] of [[-1, w * 0.445], [1, w * 0.555]] as const) {
    ctx.save();
    ctx.translate(bx, h * 0.438);
    ctx.rotate(dir * 0.08);
    ctx.beginPath();
    ctx.ellipse(0, 0, 36, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Dark mustache following upper lip curve
  ctx.fillStyle = '#181514';
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(w * 0.5 + dir * 20, h * 0.598);
    ctx.rotate(dir * 0.14);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Lips (medium-full, natural tone)
  ctx.fillStyle = '#8b564b';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.624, 28, 7.0, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9f6a5f';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.635, 26, 8.0, 0, 0, Math.PI * 2);
  ctx.fill();
  // Mouth crease
  ctx.strokeStyle = '#4e2b24';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(w * 0.470, h * 0.628);
  ctx.quadraticCurveTo(w * 0.5, h * 0.632, w * 0.530, h * 0.628);
  ctx.stroke();

  // Chin goatee & jawline stubble (matching Image 2)
  ctx.fillStyle = 'rgba(24, 21, 20, 0.72)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.654, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 650; i++) {
    const rx = ((Math.sin(i * 19.31) * 43758.54) % 1 + 1) % 1;
    const ry = ((Math.sin(i * 73.17) * 19341.12) % 1 + 1) % 1;
    const x = w * (0.37 + rx * 0.26);
    const y = h * (0.64 + ry * 0.11);
    const distCenter = Math.abs(x - w * 0.5) / (w * 0.13);
    if (y > h * 0.675 || distCenter > 0.62) {
      ctx.fillStyle = 'rgba(22, 19, 18, 0.55)';
      ctx.fillRect(x, y, 1.8, 2.8);
    }
  }

  // Subtle skin pore micro-variation
  const b = document.createElement('canvas');
  b.width = 512;
  b.height = 512;
  const bCtx = b.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * 512;
    const y = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1 * 512;
    bCtx.fillStyle = i % 2 === 0 ? 'rgba(155,155,155,0.2)' : 'rgba(100,100,100,0.2)';
    bCtx.fillRect(x, y, 2, 2);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

function createFabricBump(repeatX = 10, repeatY = 10): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, s, s);
  for (let y = 0; y < s; y += 4) {
    for (let x = 0; x < s; x += 4) {
      ctx.fillStyle = ((x + y) / 4) % 2 === 0 ? '#969696' : '#6a6a6a';
      ctx.fillRect(x, y, 3, 3);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  return t;
}

function createSculptedHeadGeometry(): THREE.BufferGeometry {
  // Sphere UV-mapped with front face at u=0.5 (+Z direction via rotation)
  const geom = new THREE.SphereGeometry(0.105, 48, 40);
  geom.rotateY(-Math.PI / 2); // puts u=0.5 directly at +Z!
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Elongate head height (approx 0.23m tall) and narrow width slightly
    y *= 1.15;
    x *= 0.84;
    z *= 0.96;

    // Taper lower jaw & chin (y < 0)
    if (y < 0) {
      const t = Math.min(1, -y / 0.12);
      x *= 1.0 - t * 0.24;
      if (z > 0) z *= 1.0 - t * 0.08;
      // Subtle chin forward projection
      if (z > 0.03 && y < -0.06) {
        z += 0.012 * (1 - Math.abs(x) / 0.06);
      }
    }

    // Cheekbones & brow ridge
    if (z > 0.02) {
      if (y > 0.015 && y < 0.045 && Math.abs(x) < 0.065) {
        z += 0.008; // brow ridge
      }
      // Subtle orbital eye socket recesses
      for (const ex of [-0.031, 0.031]) {
        const d = Math.hypot(x - ex, y - 0.008);
        if (d < 0.020) {
          z -= (1 - d / 0.020) * 0.010;
        }
      }
    }

    pos.setXYZ(i, x, y, z);
  }
  geom.computeVertexNormals();
  return geom;
}

function createEyeMesh(irisMat: THREE.Material, scleraMat: THREE.Material, corneaMat: THREE.Material): THREE.Group {
  const eye = new THREE.Group();
  const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.0115, 16, 14), scleraMat);
  const iris = new THREE.Mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.002, 16), irisMat);
  iris.rotation.x = Math.PI / 2;
  iris.position.z = 0.0106;
  const pupil = new THREE.Mesh(new THREE.CylinderGeometry(0.0024, 0.0024, 0.0024, 12), new THREE.MeshBasicMaterial({ color: 0x080808 }));
  pupil.rotation.x = Math.PI / 2;
  pupil.position.z = 0.0108;
  const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.0119, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), corneaMat);
  cornea.rotation.x = Math.PI / 2;
  eye.add(sclera, iris, pupil, cornea);
  return eye;
}

function createHandMesh(side: 'left' | 'right', skinMat: THREE.Material): THREE.Group {
  const sign = side === 'left' ? -1 : 1;
  const hand = new THREE.Group();
  hand.name = side === 'left' ? 'hand_mesh_l' : 'hand_mesh_r';

  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.088, 0.072), skinMat);
  palm.position.set(0, -0.044, 0);
  hand.add(palm);

  // 4 fingers
  for (let f = 0; f < 4; f++) {
    const fz = -0.024 + f * 0.016;
    const fLen = f === 1 ? 0.076 : (f === 3 ? 0.058 : 0.068);
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0055, fLen, 8), skinMat);
    finger.position.set(0, -0.088 - fLen * 0.45, fz);
    finger.rotation.z = -sign * 0.08;
    hand.add(finger);
  }

  // Thumb
  const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0065, 0.054, 8), skinMat);
  thumb.position.set(-sign * 0.008, -0.055, 0.044);
  thumb.rotation.x = 0.48;
  hand.add(thumb);

  return hand;
}

function createSneakerMesh(side: 'left' | 'right'): THREE.Group {
  const shoe = new THREE.Group();
  shoe.name = side === 'left' ? 'sneaker_l' : 'sneaker_r';

  const soleMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#c5bca8', THREE.SRGBColorSpace), roughness: 0.78 });
  const upperMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#d8d2c3', THREE.SRGBColorSpace), roughness: 0.72 });
  const accentMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#9e9584', THREE.SRGBColorSpace), roughness: 0.80 });
  const laceMat = new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.85 });

  // Chunky midsole resting at y = 0.000
  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.032, 0.255), soleMat);
  sole.position.set(0, 0.016, 0.035);
  shoe.add(sole);

  // Main upper body
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.062, 0.235), upperMat);
  upper.position.set(0, 0.058, 0.030);
  shoe.add(upper);

  // Rounded toe cap
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 10), upperMat);
  toe.scale.set(1.0, 0.65, 1.15);
  toe.position.set(0, 0.046, 0.135);
  shoe.add(toe);

  // Heel collar & side overlay accent
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.094, 0.042, 0.075), accentMat);
  collar.position.set(0, 0.084, -0.055);
  shoe.add(collar);

  // Laces
  for (let i = 0; i < 4; i++) {
    const lace = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.056, 6), laceMat);
    lace.rotation.z = Math.PI / 2;
    lace.position.set(0, 0.090 - i * 0.004, 0.02 + i * 0.022);
    shoe.add(lace);
  }

  return shoe;
}

export function createCharacterModel(options: CharacterModelOptions = {}): THREE.Group {
  const wireframe = options.wireframe ?? false;
  const castShadow = options.castShadow ?? true;
  const receiveShadow = options.receiveShadow ?? true;

  const { map: faceMap, bumpMap: faceBump } = createFaceTextures();
  const shirtBump = createFabricBump(12, 12);
  const pantsBump = createFabricBump(10, 14);

  const faceSkinMat = new THREE.MeshPhysicalMaterial({
    map: faceMap,
    bumpMap: faceBump,
    bumpScale: 0.0012,
    roughness: 0.56,
    metalness: 0.0,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xe8a888),
    sheenRoughness: 0.65,
    clearcoat: 0.08,
    clearcoatRoughness: 0.45,
    envMapIntensity: 0.32,
    wireframe,
  });

  const bodySkinMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color().setStyle('#b47f5d', THREE.SRGBColorSpace),
    bumpMap: faceBump,
    bumpScale: 0.001,
    roughness: 0.58,
    sheen: 0.32,
    sheenColor: new THREE.Color(0xe8a888),
    sheenRoughness: 0.65,
    envMapIntensity: 0.30,
    wireframe,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#161618', THREE.SRGBColorSpace),
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.25,
    wireframe,
  });

  const shirtMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color().setStyle('#1d1f23', THREE.SRGBColorSpace),
    bumpMap: shirtBump,
    bumpScale: 0.0018,
    roughness: 0.86,
    metalness: 0.02,
    sheen: 0.25,
    sheenColor: new THREE.Color(0x454952),
    sheenRoughness: 0.75,
    envMapIntensity: 0.22,
    wireframe,
  });

  const pantsMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#131417', THREE.SRGBColorSpace),
    bumpMap: pantsBump,
    bumpScale: 0.0016,
    roughness: 0.88,
    metalness: 0.01,
    envMapIntensity: 0.20,
    wireframe,
  });

  const scleraMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd8, roughness: 0.25 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x281810, roughness: 0.15 });
  const corneaMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.03, clearcoat: 1.0 });

  const root = new THREE.Group();
  root.name = 'CHARACTER_001';

  // Skeletal Bone Hierarchy
  const hips = new THREE.Bone(); hips.name = 'hips'; hips.position.set(0, 0.92, 0);
  const spine = new THREE.Bone(); spine.name = 'spine'; spine.position.set(0, 0.18, 0);
  const chest = new THREE.Bone(); chest.name = 'chest'; chest.position.set(0, 0.22, 0);
  const neck = new THREE.Bone(); neck.name = 'neck'; neck.position.set(0, 0.16, 0);
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 0.11, 0);

  hips.add(spine);
  spine.add(chest);
  chest.add(neck);
  neck.add(head);

  const shoulderL = new THREE.Bone(); shoulderL.name = 'shoulder_l'; shoulderL.position.set(-0.20, 0.10, 0);
  const upperArmL = new THREE.Bone(); upperArmL.name = 'upper_arm_l'; upperArmL.position.set(0, 0, 0);
  const forearmL = new THREE.Bone(); forearmL.name = 'forearm_l'; forearmL.position.set(0, -0.27, 0);
  const handL = new THREE.Bone(); handL.name = 'hand_l'; handL.position.set(0, -0.24, 0);
  chest.add(shoulderL); shoulderL.add(upperArmL); upperArmL.add(forearmL); forearmL.add(handL);

  const shoulderR = new THREE.Bone(); shoulderR.name = 'shoulder_r'; shoulderR.position.set(0.20, 0.10, 0);
  const upperArmR = new THREE.Bone(); upperArmR.name = 'upper_arm_r'; upperArmR.position.set(0, 0, 0);
  const forearmR = new THREE.Bone(); forearmR.name = 'forearm_r'; forearmR.position.set(0, -0.27, 0);
  const handR = new THREE.Bone(); handR.name = 'hand_r'; handR.position.set(0, -0.24, 0);
  chest.add(shoulderR); shoulderR.add(upperArmR); upperArmR.add(forearmR); forearmR.add(handR);

  const thighL = new THREE.Bone(); thighL.name = 'thigh_l'; thighL.position.set(-0.105, -0.04, 0);
  const shinL = new THREE.Bone(); shinL.name = 'shin_l'; shinL.position.set(0, -0.42, 0);
  const footL = new THREE.Bone(); footL.name = 'foot_l'; footL.position.set(0, -0.41, 0);
  hips.add(thighL); thighL.add(shinL); shinL.add(footL);

  const thighR = new THREE.Bone(); thighR.name = 'thigh_r'; thighR.position.set(0.105, -0.04, 0);
  const shinR = new THREE.Bone(); shinR.name = 'shin_r'; shinR.position.set(0, -0.42, 0);
  const footR = new THREE.Bone(); footR.name = 'foot_r'; footR.position.set(0, -0.41, 0);
  hips.add(thighR); thighR.add(shinR); shinR.add(footR);

  root.add(hips);
  const skeleton = new THREE.Skeleton([
    hips, spine, chest, neck, head,
    shoulderL, upperArmL, forearmL, handL,
    shoulderR, upperArmR, forearmR, handR,
    thighL, shinL, footL, thighR, shinR, footR,
  ]);

  // Torso & Shirt Meshes (closed waist overlap, smooth shoulders)
  const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.168, 0.18, 20), pantsMat);
  pelvisMesh.scale.set(1.12, 1, 0.78);
  pelvisMesh.position.set(0, -0.02, 0);
  hips.add(pelvisMesh);

  const waistMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.160, 0.164, 0.30, 22), shirtMat);
  waistMesh.scale.set(1.14, 1, 0.78);
  waistMesh.position.set(0, -0.01, 0);
  spine.add(waistMesh);

  const chestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.188, 0.160, 0.25, 22), shirtMat);
  chestMesh.scale.set(1.18, 1, 0.74);
  chestMesh.position.set(0, 0.02, 0);
  chest.add(chestMesh);

  // Open V-neck chest skin & shirt collar flaps
  const vChestSkin = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.036, 0.13, 14), bodySkinMat);
  vChestSkin.position.set(0, 0.085, 0.078);
  chest.add(vChestSkin);

  for (const sx of [-1, 1]) {
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.025), shirtMat);
    collar.position.set(sx * 0.055, 0.14, 0.08);
    collar.rotation.set(0.3, sx * 0.4, sx * 0.2);
    chest.add(collar);
  }

  // Neck (smoothly tapers into jaw & collar)
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.13, 18), bodySkinMat);
  neckMesh.position.set(0, 0.055, -0.004);
  neck.add(neckMesh);

  // Modular Anatomical Head, Face & Instanced Short Hair
  const headAssembly = createCharacterHead({ wireframe, castShadow, receiveShadow });
  head.add(headAssembly);
  const headMesh = headAssembly.getObjectByName('head_mesh') as THREE.Mesh;

  // Arms (rounded shoulder cap + rolled black shirt sleeves + bare forearms + articulated hands)
  for (const [side, upperB, foreB, handB, sgn] of [
    ['left', upperArmL, forearmL, handL, -1],
    ['right', upperArmR, forearmR, handR, 1],
  ] as const) {
    // Natural relaxed standing arm pose
    upperB.rotation.z = sgn * 0.11;
    upperB.rotation.x = -0.06;
    foreB.rotation.x = -0.22;

    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), shirtMat);
    upperB.add(shoulderCap);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.27, 14), shirtMat);
    sleeve.position.set(0, -0.135, 0);
    upperB.add(sleeve);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.042, 0.05, 14), shirtMat);
    cuff.position.set(0, -0.025, 0);
    foreB.add(cuff);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.030, 0.21, 14), bodySkinMat);
    forearm.position.set(0, -0.135, 0);
    foreB.add(forearm);

    const handMesh = createHandMesh(side, bodySkinMat);
    handB.add(handMesh);
  }

  // Legs (black trousers + white/off-white chunky sneakers grounded at y=0)
  for (const [side, thB, shB, ftB, sgn] of [
    ['left', thighL, shinL, footL, -1],
    ['right', thighR, shinR, footR, 1],
  ] as const) {
    thB.rotation.z = sgn * 0.03; // natural shoulder-width stance
    shB.rotation.z = -sgn * 0.03;

    const thighMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.068, 0.43, 16), pantsMat);
    thighMesh.position.set(0, -0.215, 0);
    thB.add(thighMesh);

    const shinMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.050, 0.41, 16), pantsMat);
    shinMesh.position.set(0, -0.205, 0);
    shB.add(shinMesh);

    const shoe = createSneakerMesh(side);
    shoe.position.set(0, -0.05, 0); // aligns sole bottom to y = 0.000
    ftB.add(shoe);
  }

  root.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = castShadow;
      o.receiveShadow = receiveShadow;
    }
  });

  root.userData.sculptRuntime = {
    skeleton,
    nodes: { hips, spine, chest, neck, head, headMesh, handL, handR, footL, footR },
    colliders: { body_bounds: { type: 'box', center: [0, 0.87, 0], size: [0.52, 1.74, 0.34] } },
  };

  return root;
}
