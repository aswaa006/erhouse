import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createCleaningItemsModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'CLEANING_ITEMS_001';
  const bucketMat = new THREE.MeshStandardMaterial({ color: 0xd95838, roughness: 0.45 });
  const mopMat = new THREE.MeshStandardMaterial({ color: 0xb8b2a6, roughness: 0.92 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x727880, metalness: 0.4, roughness: 0.45 });

  // Red/orange bucket near entrance (View 1 & 4)
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.28, 16), bucketMat);
  bucket.position.set(-0.65, 0.14, 0.25);
  bucket.castShadow = true;

  // Mop leaning against east wall beside washing machine (View 1 & 4)
  const mopHead = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.26, 12), mopMat);
  mopHead.position.set(0.55, 1.15, 0.28);
  const mopStick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.15, 8), handleMat);
  mopStick.position.set(0.55, 0.58, 0.28);
  g.add(bucket, mopHead, mopStick);
  return g;
}
