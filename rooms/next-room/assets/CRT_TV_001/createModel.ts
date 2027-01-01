import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createCrtTvModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'CRT_TV_001';
  const beigeMat = new THREE.MeshStandardMaterial({ color: 0xc2b89a, roughness: 0.48 });
  const screenMat = new THREE.MeshPhysicalMaterial({ color: 0x1e2626, roughness: 0.14, metalness: 0.12, clearcoat: 0.7 });
  const bookMat = new THREE.MeshStandardMaterial({ color: 0x5c3e32, roughness: 0.78 });

  // Pedestal base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.04, 16), beigeMat);
  base.position.set(0, 0.02, 0);
  // Thick front bezel + convex screen
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.33, 0.14), beigeMat);
  bezel.position.set(0, 0.20, 0.08);
  bezel.castShadow = true;
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.25, 0.02), screenMat);
  screen.position.set(0, 0.205, 0.148);
  // Tapered rear CRT housing
  const rear = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.22), beigeMat);
  rear.position.set(0, 0.20, -0.09);
  // Stacked books on top (View 1 & 2)
  const books = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.16), bookMat);
  books.position.set(0, 0.395, 0.04);
  g.add(base, bezel, screen, rear, books);
  return g;
}
