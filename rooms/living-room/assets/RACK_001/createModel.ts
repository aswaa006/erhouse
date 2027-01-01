import * as THREE from 'three';
import { addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createStorageRackModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'storage_rack';
  const metal = new THREE.MeshStandardMaterial({ color: 0x2e3338, roughness: 0.42, metalness: 0.68, envMapIntensity: 0.45 });
  const W = 0.92, D = 0.42, H = 1.38;
  for (const [px, pz] of [[-W/2, -D/2], [W/2, -D/2], [-W/2, D/2], [W/2, D/2]]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.032, H, 0.032), metal);
    post.position.set(px, H / 2, pz); g.add(post);
  }
  for (const sy of [0.16, 0.52, 0.88, 1.24]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(W, 0.025, D), metal);
    shelf.position.set(0, sy, 0); g.add(shelf);
  }
  // Luminous blue/grey box on bottom shelf
  const lumBox = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.32), new THREE.MeshStandardMaterial({ color: 0x1e4c7a, roughness: 0.6 }));
  lumBox.position.set(0.18, 0.29, 0); g.add(lumBox);
  // Bags on middle & upper shelves
  const bagMat = new THREE.MeshStandardMaterial({ color: 0xd6cfb8, roughness: 0.85 });
  for (const [bx, by] of [[-0.22, 0.98], [0.18, 0.98], [0.14, 0.62]]) {
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.30), bagMat);
    bag.position.set(bx, by, 0); g.add(bag);
  }
  const topBag = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.32), new THREE.MeshStandardMaterial({ color: 0x181a1f, roughness: 0.8 }));
  topBag.position.set(-0.18, 1.31, 0); g.add(topBag);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  addFloorContactShadow(g, 1.06, 0.56);
  return g;
}
