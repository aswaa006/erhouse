import * as THREE from 'three';

export function createToiletBucketsModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_BUCKETS_001';

  const terraMat = new THREE.MeshStandardMaterial({ color: 0xb8664b, roughness: 0.42, metalness: 0.02, side: THREE.DoubleSide });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xd6b85a, roughness: 0.38, metalness: 0.02, side: THREE.DoubleSide });

  // Larger terracotta-brown bucket
  const b1Body = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.095, 0.24, 22, 1, true), terraMat);
  b1Body.position.set(-0.04, 0.12, -0.02);
  b1Body.castShadow = true; b1Body.receiveShadow = true;
  const b1Base = new THREE.Mesh(new THREE.CircleGeometry(0.095, 22), terraMat);
  b1Base.rotation.x = -Math.PI / 2; b1Base.position.set(-0.04, 0.004, -0.02);
  const b1Rim = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.009, 8, 22), terraMat);
  b1Rim.rotation.x = Math.PI / 2; b1Rim.position.set(-0.04, 0.24, -0.02);

  // Smaller yellow bucket/mug next to it
  const b2Body = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.14, 18, 1, true), yellowMat);
  b2Body.position.set(0.11, 0.07, 0.05);
  b2Body.castShadow = true; b2Body.receiveShadow = true;
  const b2Base = new THREE.Mesh(new THREE.CircleGeometry(0.056, 18), yellowMat);
  b2Base.rotation.x = -Math.PI / 2; b2Base.position.set(0.11, 0.004, 0.05);
  const b2Rim = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.007, 8, 18), yellowMat);
  b2Rim.rotation.x = Math.PI / 2; b2Rim.position.set(0.11, 0.14, 0.05);

  g.add(b1Body, b1Base, b1Rim, b2Body, b2Base, b2Rim);
  return g;
}
