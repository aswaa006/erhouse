import * as THREE from 'three';

export type HeadBuildOptions = {
  wireframe?: boolean;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

function createRealisticSkinTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 1024;

  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;

  // Base warm South Asian medium-tan skin tone
  ctx.fillStyle = '#b47f5d';
  ctx.fillRect(0, 0, w, h);

  // Natural warm cheek, nose & ear undertone
  for (const [cx, cy, r] of [[0.425, 0.535, 72], [0.575, 0.535, 72], [0.50, 0.545, 38]] as const) {
    const g = ctx.createRadialGradient(w * cx, h * cy, 6, w * cx, h * cy, r);
    g.addColorStop(0, 'rgba(188, 114, 86, 0.24)');
    g.addColorStop(1, 'rgba(188, 114, 86, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Soft orbital & under-eye warmth
  for (const ex of [0.445, 0.555]) {
    const g = ctx.createRadialGradient(w * ex, h * 0.482, 4, w * ex, h * 0.482, 30);
    g.addColorStop(0, 'rgba(128, 82, 60, 0.24)');
    g.addColorStop(1, 'rgba(128, 82, 60, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Thick natural arched eyebrows with organic overlapping hair strokes
  for (const [dir, bx] of [[-1, w * 0.444], [1, w * 0.556]] as const) {
    ctx.save();
    ctx.translate(bx, h * 0.424);
    ctx.rotate(dir * 0.05);
    const bg = ctx.createRadialGradient(0, 0, 3, 0, 0, 36);
    bg.addColorStop(0, 'rgba(26, 22, 20, 0.62)');
    bg.addColorStop(1, 'rgba(26, 22, 20, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.ellipse(0, 0, 36, 9, 0, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(20, 18, 18, 0.78)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 65; i++) {
      const s = -30 + (i / 65) * 60;
      const jitter = ((Math.sin(i * 17.3) * 100) % 1) * 3 - 1.5;
      const arch = -Math.cos((s / 34) * Math.PI * 0.5) * 2.5;
      ctx.beginPath();
      ctx.moveTo(s, arch + 4 + jitter);
      ctx.lineTo(s + dir * 4.5, arch - 4.5 + jitter);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Natural mustache (soft feathered shadow + organic varied strokes)
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(w * 0.5 + dir * 18, h * 0.586);
    ctx.rotate(dir * 0.16);
    const mg = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
    mg.addColorStop(0, 'rgba(24, 21, 20, 0.50)');
    mg.addColorStop(1, 'rgba(24, 21, 20, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath(); ctx.ellipse(0, 0, 25, 6.5, 0, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(20, 18, 18, 0.75)';
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 42; i++) {
      const s = -21 + (i / 42) * 42;
      const jy = ((Math.sin(i * 31.7) * 100) % 1) * 2 - 1;
      ctx.beginPath();
      ctx.moveTo(s, -2.5 + jy);
      ctx.lineTo(s + dir * 3.0, 3.8 + jy);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Natural lips (warm rose-brown upper & fuller lower lip)
  const lipY = h * 0.614;
  ctx.fillStyle = '#8b564c';
  ctx.beginPath();
  ctx.moveTo(w * 0.466, lipY);
  ctx.quadraticCurveTo(w * 0.488, lipY - 9, w * 0.5, lipY - 5);
  ctx.quadraticCurveTo(w * 0.512, lipY - 9, w * 0.534, lipY);
  ctx.quadraticCurveTo(w * 0.5, lipY + 3, w * 0.466, lipY);
  ctx.fill();

  ctx.fillStyle = '#a46e62';
  ctx.beginPath();
  ctx.moveTo(w * 0.468, lipY + 1);
  ctx.quadraticCurveTo(w * 0.5, lipY + 13, w * 0.532, lipY + 1);
  ctx.quadraticCurveTo(w * 0.5, lipY + 3, w * 0.468, lipY + 1);
  ctx.fill();

  ctx.strokeStyle = 'rgba(72, 38, 32, 0.70)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(w * 0.466, lipY + 0.5);
  ctx.quadraticCurveTo(w * 0.5, lipY + 2.5, w * 0.534, lipY + 0.5);
  ctx.stroke();

  // Organic chin goatee & soft jawline stubble (natural density gradient, no comb lines)
  const chinGrad = ctx.createRadialGradient(w * 0.5, h * 0.684, 6, w * 0.5, h * 0.684, 46);
  chinGrad.addColorStop(0, 'rgba(26, 22, 20, 0.56)');
  chinGrad.addColorStop(0.55, 'rgba(34, 28, 25, 0.22)');
  chinGrad.addColorStop(1, 'rgba(180, 127, 93, 0)');
  ctx.fillStyle = chinGrad;
  ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.684, 48, 26, 0, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = 'rgba(20, 18, 18, 0.45)';
  ctx.lineWidth = 1.0;
  for (let i = 0; i < 420; i++) {
    const rx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const ry = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1;
    const t = rx * 2 - 1;
    const bx = w * (0.5 + t * 0.125);
    const by = h * (0.678 - Math.abs(t) * 0.032 + (ry - 0.5) * 0.022);
    const ang = t * 0.35 + (rx - 0.5) * 0.3;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.sin(ang) * 3.5, by + Math.cos(ang) * 3.5);
    ctx.stroke();
  }

  // Matte-natural skin roughnessMap (no shiny plastic hotspots)
  const rCan = document.createElement('canvas'); rCan.width = 512; rCan.height = 512;
  const rCtx = rCan.getContext('2d')!;
  rCtx.fillStyle = '#c8c8c8'; rCtx.fillRect(0, 0, 512, 512);
  const tZone = rCtx.createRadialGradient(256, 240, 12, 256, 240, 95);
  tZone.addColorStop(0, '#aeaeae'); tZone.addColorStop(1, '#c8c8c8');
  rCtx.fillStyle = tZone; rCtx.fillRect(0, 0, 512, 512);

  const bCan = document.createElement('canvas'); bCan.width = 512; bCan.height = 512;
  const bCtx = bCan.getContext('2d')!;
  bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1200; i++) {
    const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * 512;
    const y = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1 * 512;
    bCtx.fillStyle = i % 2 === 0 ? 'rgba(146,146,146,0.14)' : 'rgba(110,110,110,0.14)';
    bCtx.fillRect(x, y, 2, 2);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rCan);
  const bumpMap = new THREE.CanvasTexture(bCan);
  return { map, bumpMap, roughnessMap };
}

function createHairTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const s = 512;
  const c = document.createElement('canvas'); c.width = s; c.height = s;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#151517'; ctx.fillRect(0, 0, s, s);

  const b = document.createElement('canvas'); b.width = s; b.height = s;
  const bCtx = b.getContext('2d')!;
  bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, s, s);

  for (let i = 0; i < 2400; i++) {
    const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * s;
    const y = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1 * s;
    const len = 10 + (i % 14);
    ctx.strokeStyle = i % 3 === 0 ? '#242529' : '#0f0f11';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ((i % 5) - 2), y + len); ctx.stroke();

    bCtx.strokeStyle = i % 2 === 0 ? '#a8a8a8' : '#585858';
    bCtx.lineWidth = 1.5;
    bCtx.beginPath(); bCtx.moveTo(x, y); bCtx.lineTo(x + ((i % 5) - 2), y + len); bCtx.stroke();
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

function createSculptedAnatomicalHeadGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.105, 64, 56);
  geom.rotateY(-Math.PI / 2);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    x *= 0.82;
    y *= 1.14;
    z *= 0.96;

    if (y < 0) {
      const t = Math.min(1, -y / 0.12);
      x *= 1.0 - t * 0.23;
      if (z > 0) z *= 1.0 - t * 0.06;
      if (z > 0.025 && y < -0.055) {
        const chinW = Math.max(0, 1 - Math.abs(x) / 0.045);
        z += 0.014 * chinW * Math.sin(t * Math.PI * 0.8);
      }
    }

    if (z > 0.01) {
      if (y > 0.018 && y < 0.042 && Math.abs(x) < 0.062) {
        z += 0.007 * Math.cos(((y - 0.030) / 0.012) * Math.PI * 0.5);
      }

      for (const ex of [-0.030, 0.030]) {
        const d = Math.hypot((x - ex) / 1.15, y - 0.010);
        if (d < 0.020) {
          z -= (1 - d / 0.020) * 0.006;
        }
      }

      if (y > -0.028 && y < 0.030 && Math.abs(x) < 0.022) {
        const wx = Math.cos((x / 0.022) * Math.PI * 0.5);
        const wy = Math.cos(((y - 0.001) / 0.029) * Math.PI * 0.5);
        const tipBoost = y < -0.004 ? 1.32 : 0.85;
        z += 0.021 * wx * wy * tipBoost;
      }

      for (const cx of [-0.048, 0.048]) {
        const dc = Math.hypot(x - cx, y + 0.014);
        if (dc < 0.032) {
          z += (1 - dc / 0.032) * 0.006;
        }
      }

      if (y > -0.056 && y < -0.032 && Math.abs(x) < 0.028) {
        const lx = Math.cos((x / 0.028) * Math.PI * 0.5);
        const ly = Math.cos(((y + 0.044) / 0.012) * Math.PI * 0.5);
        z += 0.008 * lx * ly;
      }
    }

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

function createHairShellAndTangentialStrands(hairMat: THREE.Material): THREE.Group {
  const hairGroup = new THREE.Group();
  hairGroup.name = 'hair_assembly';

  // Full cranium hair shell covering top, sides, and BACK of skull cleanly down to nape
  const capGeom = new THREE.SphereGeometry(0.107, 48, 40);
  capGeom.rotateY(-Math.PI / 2);
  const pos = capGeom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * 0.84;
    let y = pos.getY(i) * 1.15;
    let z = pos.getZ(i) * 0.985;

    // Smooth continuous hairline boundary (no hard step/notch!)
    const foreheadLimit = 0.054 - Math.max(0, 0.025 - z) * 0.85;
    const isFaceRegion = z > -0.025 && y < foreheadLimit;
    const isNapeCut = y < -0.025;
    if (isFaceRegion || isNapeCut) {
      x *= 0.88;
      y *= 0.88;
      z *= 0.88;
    } else if (y > 0.045) {
      // Natural fuller short hair volume on top crown
      y += 0.012 * ((y - 0.045) / 0.075);
    }
    pos.setXYZ(i, x, y, z);
  }
  capGeom.computeVertexNormals();

  const capMesh = new THREE.Mesh(capGeom, hairMat);
  capMesh.position.set(0, 0.060, 0);
  hairGroup.add(capMesh);

  // Soft lying-down tangential hair locks (natural short brushed texture, no spikes)
  const strandCount = 650;
  const lockGeom = new THREE.ConeGeometry(0.009, 0.014, 4);
  lockGeom.scale(1.4, 1.0, 0.35);
  lockGeom.translate(0, 0.005, 0);
  const strands = new THREE.InstancedMesh(lockGeom, hairMat, strandCount);
  strands.name = 'hair_strands';

  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  const quat = new THREE.Quaternion();

  let placed = 0;
  for (let i = 0; i < strandCount * 3 && placed < strandCount; i++) {
    const u = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const v = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1;
    const theta = u * Math.PI * 2;
    const phi = Math.acos(1 - v * 0.78);

    const sx = Math.sin(phi) * Math.cos(theta);
    const sy = Math.cos(phi);
    const sz = Math.sin(phi) * Math.sin(theta);

    // Exclude face & lower nape
    if (sz > 0.15 && sy < 0.45) continue;
    if (sy < -0.25) continue;

    const px = sx * 0.088;
    const topBoost = sy > 0.45 ? 0.014 * ((sy - 0.45) / 0.55) : 0;
    const py = 0.060 + sy * 0.120 + topBoost;
    const pz = sz * 0.102;

    // Tangential hair flow: lay flat forward/sideways on top, downward on sides/back
    if (sy > 0.45) {
      dir.set(sx * 0.35, 0.22, 0.92).normalize();
    } else {
      dir.set(sx * 0.25, -0.88, sz * 0.25).normalize();
    }

    quat.setFromUnitVectors(up, dir);
    dummy.position.set(px, py, pz);
    dummy.quaternion.copy(quat);
    const lenScale = sy > 0.45 ? 0.9 + (i % 4) * 0.12 : 0.65 + (i % 3) * 0.1;
    dummy.scale.set(1.0, lenScale, 1.0);
    dummy.updateMatrix();
    strands.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  strands.count = placed;
  strands.instanceMatrix.needsUpdate = true;
  hairGroup.add(strands);

  return hairGroup;
}

function createRealisticEye(irisMat: THREE.Material, scleraMat: THREE.Material, corneaMat: THREE.Material, skinMat: THREE.Material): THREE.Group {
  const eye = new THREE.Group();
  const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.0110, 18, 16), scleraMat);
  const iris = new THREE.Mesh(new THREE.CylinderGeometry(0.0054, 0.0054, 0.002, 18), irisMat);
  iris.rotation.x = Math.PI / 2;
  iris.position.z = 0.0101;
  const pupil = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.0024, 14), new THREE.MeshBasicMaterial({ color: 0x070707 }));
  pupil.rotation.x = Math.PI / 2;
  pupil.position.z = 0.0103;
  const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.0114, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), corneaMat);
  cornea.rotation.x = Math.PI / 2;

  // Smooth skin-toned upper & lower eyelids (resting natural gaze covering top ~25% of iris)
  const upperLid = new THREE.Mesh(new THREE.SphereGeometry(0.0120, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.46), skinMat);
  upperLid.rotation.x = 0.08;
  const lowerLid = new THREE.Mesh(new THREE.SphereGeometry(0.0118, 16, 8, 0, Math.PI * 2, Math.PI * 0.68, Math.PI * 0.32), skinMat);
  lowerLid.rotation.x = 0.12;

  eye.add(sclera, iris, pupil, cornea, upperLid, lowerLid);
  return eye;
}

export function createCharacterHead(options: HeadBuildOptions = {}): THREE.Group {
  const wireframe = options.wireframe ?? false;
  const { map: faceMap, bumpMap: faceBump, roughnessMap: faceRough } = createRealisticSkinTextures();
  const { map: hairMap, bumpMap: hairBump } = createHairTextures();

  const faceSkinMat = new THREE.MeshPhysicalMaterial({
    map: faceMap,
    bumpMap: faceBump,
    bumpScale: 0.0008,
    roughnessMap: faceRough,
    roughness: 0.80,
    metalness: 0.0,
    sheen: 0.28,
    sheenColor: new THREE.Color(0xe2a282),
    sheenRoughness: 0.72,
    clearcoat: 0.0,
    envMapIntensity: 0.24,
    wireframe,
  });

  const plainSkinMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color().setStyle('#b47f5d', THREE.SRGBColorSpace),
    bumpMap: faceBump,
    bumpScale: 0.0006,
    roughness: 0.78,
    sheen: 0.28,
    sheenColor: new THREE.Color(0xe2a282),
    sheenRoughness: 0.72,
    clearcoat: 0.0,
    envMapIntensity: 0.24,
    wireframe,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    map: hairMap,
    bumpMap: hairBump,
    bumpScale: 0.002,
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.20,
    wireframe,
  });

  const scleraMat = new THREE.MeshStandardMaterial({ color: 0xe4dcd4, roughness: 0.28 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x261710, roughness: 0.14 });
  const corneaMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.04, clearcoat: 1.0 });

  const headGroup = new THREE.Group();
  headGroup.name = 'head_assembly';

  const headMesh = new THREE.Mesh(createSculptedAnatomicalHeadGeometry(), faceSkinMat);
  headMesh.name = 'head_mesh';
  headMesh.position.set(0, 0.06, 0);
  headGroup.add(headMesh);

  for (const ex of [-0.030, 0.030]) {
    const eye = createRealisticEye(irisMat, scleraMat, corneaMat, plainSkinMat);
    eye.position.set(ex, 0.068, 0.084);
    headGroup.add(eye);
  }

  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.023, 14, 12), plainSkinMat);
    ear.scale.set(0.32, 1.15, 0.68);
    ear.position.set(sx * 0.085, 0.056, -0.008);
    ear.rotation.y = sx * 0.18;
    headGroup.add(ear);
  }

  const hair = createHairShellAndTangentialStrands(hairMat);
  headGroup.add(hair);

  headGroup.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = options.castShadow ?? true;
      o.receiveShadow = options.receiveShadow ?? true;
    }
  });

  return headGroup;
}
