import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createStorageCartonsModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'STORAGE_CARTONS_001';
  const cartonMat = new THREE.MeshStandardMaterial({ color: 0x9e7d56, roughness: 0.85 });
  const redCartonMat = new THREE.MeshStandardMaterial({ color: 0x9e322a, roughness: 0.78 });

  // Under-counter cardboard cartons (View 6)
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.32), cartonMat);
  c1.position.set(-0.35, 0.14, 0.0);
  c1.castShadow = true;
  const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.32), redCartonMat);
  c2.position.set(0.02, 0.19, 0.0);
  c2.castShadow = true;
  const c3 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.32), cartonMat);
  c3.position.set(0.40, 0.12, 0.0);
  c3.castShadow = true;
  g.add(c1, c2, c3);
  return g;
}
