import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createDISPLAYNICHE001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'DISPLAY_NICHE_001';
  const tealMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#1b6d78', THREE.SRGBColorSpace), roughness: 0.45 });
  const backMat = new THREE.MeshStandardMaterial({ color: 0xd9cfc4, roughness: 0.8 });

  const W = 1.18, H = 1.18, D = 0.22;
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, 0.07, D), tealMat); top.position.set(0, H / 2, -0.04);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(W, 0.07, D), tealMat); bot.position.set(0, -H / 2, -0.04);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.07, H, D), tealMat); left.position.set(-W / 2, 0, -0.04);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.07, H, D), tealMat); right.position.set(W / 2, 0, -0.04);
  const back = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, H - 0.1, 0.03), backMat); back.position.set(0, 0, 0.04);
  const shelf1 = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.025, D - 0.04), tealMat); shelf1.position.set(0, 0.18, -0.03);
  const shelf2 = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.025, D - 0.04), tealMat); shelf2.position.set(0, -0.22, -0.03);
  group.add(top, bot, left, right, back, shelf1, shelf2);

  // Decorative items inside niche (gold trophies, framed photo, yellow pumpkin-like pot)
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 });
  for (const tx of [-0.42, -0.30]) {
    const trophy = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.022, 0.14, 12), goldMat);
    trophy.position.set(tx, 0.27, -0.02);
    group.add(trophy);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.02), new THREE.MeshStandardMaterial({ color: 0x5c3a21 }));
  frame.position.set(-0.08, 0.32, 0.01);
  const pumpkinPot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), new THREE.MeshStandardMaterial({ color: 0xd6891e, roughness: 0.6 }));
  pumpkinPot.scale.set(1.2, 0.85, 1.0);
  pumpkinPot.position.set(-0.32, -0.46, -0.02);
  group.add(frame, pumpkinPot);

  return group;
}
