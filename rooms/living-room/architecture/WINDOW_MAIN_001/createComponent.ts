import * as THREE from 'three';
import { getCurtainTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createWINDOWMAIN001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WINDOW_MAIN_001';
  const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#66966e', THREE.SRGBColorSpace), roughness: 0.44, envMapIntensity: 0.25 });
  const barMat = new THREE.MeshStandardMaterial({ color: 0xd0d4d8, metalness: 0.5, roughness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xdcece2, transparent: true, opacity: 0.28, roughness: 0.06, metalness: 0.05, clearcoat: 0.8, envMapIntensity: 0.65 });
  const { map: cMap, bumpMap: cBump } = getCurtainTextures();
  const curtainMat = new THREE.MeshStandardMaterial({ map: cMap, bumpMap: cBump, bumpScale: 0.012, roughness: 0.88, envMapIntensity: 0.15, side: THREE.DoubleSide });

  const W = 1.84, H = 1.32;
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, W), frameMat); top.position.set(0, H / 2, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, W), frameMat); bot.position.set(0, -H / 2, 0);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.16, H, 0.06), frameMat); left.position.set(0, 0, -W / 2);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.16, H, 0.06), frameMat); right.position.set(0, 0, W / 2);
  const mul1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, H, 0.05), frameMat); mul1.position.set(0, 0, -W / 6);
  const mul2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, H, 0.05), frameMat); mul2.position.set(0, 0, W / 6);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.06, H - 0.06), glassMat); glass.rotation.y = -Math.PI / 2;
  group.add(top, bot, left, right, mul1, mul2, glass);

  for (let i = -7; i <= 7; i++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 0.06, 8), barMat);
    bar.position.set(-0.02, 0, i * 0.11);
    group.add(bar);
  }
  for (const hy of [-0.30, 0.30]) {
    const hbar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, W - 0.06, 8), barMat);
    hbar.rotation.x = Math.PI / 2; hbar.position.set(-0.02, hy, 0);
    group.add(hbar);
  }

  // Brown curtains on left & right bays
  for (const cz of [-0.68, 0.68]) {
    const curt = new THREE.Mesh(new THREE.BoxGeometry(0.06, H + 0.18, 0.42), curtainMat);
    curt.position.set(-0.11, -0.06, cz);
    group.add(curt);
  }
  return group;
}
