import * as THREE from 'three';
import { getCurtainTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createWINDOWBALCONY001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WINDOW_BALCONY_001';
  const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#66966e', THREE.SRGBColorSpace), roughness: 0.44, envMapIntensity: 0.25 });
  const barMat = new THREE.MeshStandardMaterial({ color: 0xd0d4d8, metalness: 0.5, roughness: 0.4 });
  const { map: cMap, bumpMap: cBump } = getCurtainTextures();
  const curtainMat = new THREE.MeshStandardMaterial({ map: cMap, bumpMap: cBump, bumpScale: 0.012, roughness: 0.88, envMapIntensity: 0.15 });

  const W = 1.85, H = 1.30;
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, 0.16), frameMat); top.position.set(0, H / 2, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, 0.16), frameMat); bot.position.set(0, -H / 2, 0);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.16), frameMat); left.position.set(-W / 2, 0, 0);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.16), frameMat); right.position.set(W / 2, 0, 0);
  const mul1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, H, 0.12), frameMat); mul1.position.set(-W / 6, 0, 0);
  const mul2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, H, 0.12), frameMat); mul2.position.set(W / 6, 0, 0);
  group.add(top, bot, left, right, mul1, mul2);

  for (let i = -8; i <= 8; i++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 0.06, 8), barMat);
    bar.position.set(i * 0.11, 0, 0.02);
    group.add(bar);
  }
  for (const cx of [-W / 2 + 0.22, W / 2 - 0.22]) {
    const curt = new THREE.Mesh(new THREE.BoxGeometry(0.34, H + 0.14, 0.06), curtainMat);
    curt.position.set(cx, -0.05, -0.11);
    group.add(curt);
  }
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, W + 0.14, 10), barMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0, H / 2 + 0.05, -0.11);
  group.add(rod);
  return group;
}
