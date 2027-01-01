import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createWINDOWGREENSIDE001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WINDOW_GREEN_SIDE_001';
  const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#7ca97c', THREE.SRGBColorSpace), roughness: 0.5 });
  const barMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd0, metalness: 0.5, roughness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x2a332e, transparent: true, opacity: 0.65, roughness: 0.2 });

  const W = 0.68, H = 1.28;
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, W), frameMat); top.position.set(0, H / 2, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, W), frameMat); bot.position.set(0, -H / 2, 0);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.16, H, 0.06), frameMat); right.position.set(0, 0, W / 2);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.04, H - 0.04), glassMat); glass.rotation.y = Math.PI / 2;
  group.add(top, bot, right, glass);

  for (let i = -2; i <= 2; i++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 0.06, 8), barMat);
    bar.position.set(0.02, 0, i * 0.11);
    group.add(bar);
  }
  return group;
}
