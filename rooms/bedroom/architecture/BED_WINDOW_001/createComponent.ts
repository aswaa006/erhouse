import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDWINDOW001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_WINDOW_001';
  const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#66966e', THREE.SRGBColorSpace), roughness: 0.44, envMapIntensity: 0.25 });
  const barMat = new THREE.MeshStandardMaterial({ color: 0xd0d4d8, metalness: 0.5, roughness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xdcece2, transparent: true, opacity: 0.28, roughness: 0.06, clearcoat: 0.8 });

  const W = 1.65, H = 1.32;
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, 0.16), frameMat); top.position.set(0, H / 2, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, 0.16), frameMat); bot.position.set(0, -H / 2, 0);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.16), frameMat); left.position.set(-W / 2, 0, 0);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.16), frameMat); right.position.set(W / 2, 0, 0);
  const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, H, 0.12), frameMat); m1.position.set(-W / 6, 0, 0);
  const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, H, 0.12), frameMat); m2.position.set(W / 6, 0, 0);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.06, H - 0.06), glassMat);
  g.add(top, bot, left, right, m1, m2, glass);

  for (let i = -6; i <= 6; i++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 0.06, 8), barMat);
    bar.position.set(i * 0.115, 0, 0.02); g.add(bar);
  }
  for (const hy of [-0.28, 0.28]) {
    const hbar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, W - 0.06, 8), barMat);
    hbar.rotation.z = Math.PI / 2; hbar.position.set(0, hy, 0.02); g.add(hbar);
  }
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, W + 0.14, 10), barMat);
  rod.rotation.z = Math.PI / 2; rod.position.set(0, H / 2 + 0.06, 0.11); g.add(rod);
  return g;
}
