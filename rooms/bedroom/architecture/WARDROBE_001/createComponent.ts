import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function createWaveDoorTexture(flipWave = false): THREE.CanvasTexture {
  const w = 256, h = 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  // Light turquoise-blue upper door
  ctx.fillStyle = '#7acae2';
  ctx.fillRect(0, 0, w, h);

  // Darker blue curved wave lower panel
  ctx.fillStyle = '#1294ce';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.72);
  if (flipWave) {
    ctx.bezierCurveTo(w * 0.35, h * 0.80, w * 0.65, h * 0.64, w, h * 0.72);
  } else {
    ctx.bezierCurveTo(w * 0.35, h * 0.64, w * 0.65, h * 0.80, w, h * 0.72);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Subtle door border groove
  ctx.strokeStyle = '#3b8da8';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWARDROBE001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'WARDROBE_001';
  const frameMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color().setStyle('#6bc0d9', THREE.SRGBColorSpace), roughness: 0.36, clearcoat: 0.18, envMapIntensity: 0.3 });
  const doorMatA = new THREE.MeshPhysicalMaterial({ map: createWaveDoorTexture(false), roughness: 0.34, clearcoat: 0.22, envMapIntensity: 0.3 });
  const doorMatB = new THREE.MeshPhysicalMaterial({ map: createWaveDoorTexture(true), roughness: 0.34, clearcoat: 0.22, envMapIntensity: 0.3 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xd0d5dc, metalness: 0.88, roughness: 0.20 });

  const D = 0.52;
  // 1. Main Wardrobe Carcass (spans z in [-0.75, +1.825], leaving z in [-1.825, -0.75] open for dressing table alcove!)
  const mainLen = 2.575;
  const mainCenterZ = 0.5375;
  const carcass = new THREE.Mesh(new THREE.BoxGeometry(D - 0.03, 2.18, mainLen), frameMat);
  carcass.position.set(-0.015, 1.09, mainCenterZ);
  carcass.castShadow = true; carcass.receiveShadow = true;
  g.add(carcass);

  // 2. Upper Loft Cabinets spanning ENTIRE wall (z in [-1.825, +1.825], y in [2.18, 2.95])
  const loftCarcass = new THREE.Mesh(new THREE.BoxGeometry(D, 0.77, 3.65), frameMat);
  loftCarcass.position.set(0, 2.565, 0);
  loftCarcass.castShadow = true; loftCarcass.receiveShadow = true;
  g.add(loftCarcass);

  // 6 upper loft doors (3 double-door bays)
  for (let i = 0; i < 6; i++) {
    const dw = 3.60 / 6 - 0.02;
    const cz = -1.80 + (i + 0.5) * (3.60 / 6);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.68, dw), i % 2 === 0 ? doorMatA : doorMatB);
    door.position.set(D / 2 + 0.005, 2.56, cz);
    const hnd = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.10, 8), handleMat);
    hnd.position.set(D / 2 + 0.028, 2.34, cz + (i % 2 === 0 ? dw * 0.35 : -dw * 0.35));
    g.add(door, hnd);
  }

  // 4 middle wardrobe doors (y in [0.66, 2.12]) + 4 bottom cabinet doors (y in [0.04, 0.62])
  const bayW = mainLen / 4 - 0.025;
  for (let i = 0; i < 4; i++) {
    const cz = -0.75 + (i + 0.5) * (mainLen / 4);
    const midDoor = new THREE.Mesh(new THREE.BoxGeometry(0.028, 1.44, bayW), i % 2 === 0 ? doorMatA : doorMatB);
    midDoor.position.set(D / 2 + 0.005, 1.38, cz);
    const hndM = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.15, 8), handleMat);
    hndM.position.set(D / 2 + 0.030, 1.30, cz + (i % 2 === 0 ? bayW * 0.38 : -bayW * 0.38));

    const botDoor = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.56, bayW), i % 2 === 0 ? doorMatA : doorMatB);
    botDoor.position.set(D / 2 + 0.005, 0.33, cz);
    const hndB = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.10, 8), handleMat);
    hndB.position.set(D / 2 + 0.030, 0.48, cz + (i % 2 === 0 ? bayW * 0.38 : -bayW * 0.38));

    g.add(midDoor, hndM, botDoor, hndB);
  }

  return g;
}
