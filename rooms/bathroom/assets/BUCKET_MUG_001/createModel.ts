import * as THREE from 'three';

export function createBucketMugModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'BUCKET_MUG_001';

  // Red-and-white striped bucket texture
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e8e2dc'; ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#c82832';
  for (let i = 0; i < 8; i += 2) {
    ctx.fillRect(i * 32, 0, 32, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const bucketMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.34, metalness: 0.02, side: THREE.DoubleSide });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xc82832, roughness: 0.32 });
  const mugMat = new THREE.MeshStandardMaterial({ color: 0xebe3c8, roughness: 0.35, side: THREE.DoubleSide });

  // Open-top tapered bucket
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.112, 0.30, 24, 1, true), bucketMat);
  body.position.y = 0.15;
  body.castShadow = true; body.receiveShadow = true;
  const base = new THREE.Mesh(new THREE.CircleGeometry(0.112, 24), rimMat);
  base.rotation.x = -Math.PI / 2;
  base.position.y = 0.005;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.011, 10, 24), rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.30;

  // Cream plastic mug resting inside the bucket
  const mug = new THREE.Group();
  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.044, 0.115, 18, 1, true), mugMat);
  const mugBase = new THREE.Mesh(new THREE.CircleGeometry(0.044, 18), mugMat);
  mugBase.rotation.x = -Math.PI / 2; mugBase.position.y = -0.057;
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.007, 8, 14, Math.PI), mugMat);
  mugHandle.rotation.z = -Math.PI / 2;
  mugHandle.position.set(0.05, 0, 0);
  mug.add(mugBody, mugBase, mugHandle);
  mug.position.set(-0.02, 0.23, 0.01);
  mug.rotation.set(0.28, 0.2, -0.35);

  g.add(body, base, rim, mug);
  return g;
}
