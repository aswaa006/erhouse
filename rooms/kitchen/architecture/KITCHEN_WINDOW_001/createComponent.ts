import * as THREE from 'three';
import { getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENWINDOW001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_WINDOW_001';
  const greenMat = getGreenTrimMaterial();
  const barMat = new THREE.MeshStandardMaterial({ color: 0xd8dcd8, metalness: 0.5, roughness: 0.42 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x1e282e, roughness: 0.12, metalness: 0.1, transmission: 0.4, transparent: true, opacity: 0.82 });

  const W = 1.20;
  const H = 1.13;
  // Outer frame + center mullion
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, 0.16), greenMat); top.position.set(0, H / 2, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(W + 0.06, 0.07, 0.20), greenMat); bot.position.set(0, -H / 2, -0.02);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.16), greenMat); left.position.set(-W / 2, 0, 0);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.16), greenMat); right.position.set(W / 2, 0, 0);
  const mid = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.14), greenMat);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, H - 0.08, 0.015), glassMat);
  g.add(top, bot, left, right, mid, glass);

  // Vertical and horizontal security grille bars
  for (let i = 0; i < 6; i++) {
    const bx = -0.48 + i * 0.192;
    if (Math.abs(bx) < 0.05) continue;
    const vbar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 0.06, 8), barMat);
    vbar.position.set(bx, 0, -0.04);
    g.add(vbar);
  }
  for (const by of [-0.28, 0.0, 0.28]) {
    const hbar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, W - 0.06, 8), barMat);
    hbar.rotation.z = Math.PI / 2;
    hbar.position.set(0, by, -0.04);
    g.add(hbar);
  }
  return g;
}
