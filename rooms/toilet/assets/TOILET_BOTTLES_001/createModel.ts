import * as THREE from 'three';

export function createToiletBottlesModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_BOTTLES_001';

  // Top shelf (y = +0.20): blue Harpic-style toilet cleaner bottle + steel bowl
  const harpic = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.19, 14), new THREE.MeshStandardMaterial({ color: 0x1649a8, roughness: 0.32 }));
  harpic.position.set(0.02, 0.295, 0.03);
  const harpicCap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.045, 10), new THREE.MeshStandardMaterial({ color: 0xd62b2b, roughness: 0.35 }));
  harpicCap.position.set(0.02, 0.41, 0.03);

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.042, 0.055, 16), new THREE.MeshStandardMaterial({ color: 0xc2c6cc, metalness: 0.85, roughness: 0.25 }));
  bowl.position.set(-0.05, 0.228, 0.06);

  // Bottom shelf (y = -0.20): white Dettol pump bottle + pink refill pouch
  const dettol = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.13, 0.042), new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.35 }));
  dettol.position.set(0.03, -0.135, 0.02);
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.03, 10), new THREE.MeshStandardMaterial({ color: 0x2f8f46, roughness: 0.35 }));
  pump.position.set(0.03, -0.055, 0.02);

  const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.14, 0.034), new THREE.MeshStandardMaterial({ color: 0xe6889e, roughness: 0.38 }));
  pouch.position.set(-0.05, -0.13, 0.06);

  g.add(harpic, harpicCap, bowl, dettol, pump, pouch);
  return g;
}
