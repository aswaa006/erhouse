import * as THREE from 'three';
import { getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYWINDOW001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_WINDOW_001';
  const greenMat = getGreenTrimMaterial();
  const barMat = new THREE.MeshStandardMaterial({ color: 0xd8dcd8, metalness: 0.5, roughness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x1c262b, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.85 });

  const W = 0.96;
  const H = 1.32;
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, W), greenMat); top.position.set(0, H / 2, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, W), greenMat); bot.position.set(0, -H / 2, 0);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.16, H, 0.06), greenMat); left.position.set(0, 0, -W / 2);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.16, H, 0.06), greenMat); right.position.set(0, 0, W / 2);
  const mid = new THREE.Mesh(new THREE.BoxGeometry(0.14, H, 0.06), greenMat);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.015, H - 0.08, W - 0.08), glassMat);
  g.add(top, bot, left, right, mid, glass);

  for (let i = 0; i < 6; i++) {
    const bz = -0.38 + i * 0.152;
    if (Math.abs(bz) < 0.04) continue;
    const vbar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 0.06, 8), barMat);
    vbar.position.set(-0.04, 0, bz);
    g.add(vbar);
  }
  for (const by of [-0.32, 0.0, 0.32]) {
    const hbar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, W - 0.06, 8), barMat);
    hbar.rotation.x = Math.PI / 2;
    hbar.position.set(-0.04, by, 0);
    g.add(hbar);
  }

  // Orange hanging toothbrush/paste basket on window bars (View 1 & 4)
  const basket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.12), new THREE.MeshStandardMaterial({ color: 0xd96226, roughness: 0.5 }));
  basket.position.set(-0.08, -0.18, -0.22);
  g.add(basket);
  return g;
}
