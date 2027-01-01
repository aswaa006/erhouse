import * as THREE from 'three';
import { getWoodTextures, addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createTvStandModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'tv_stand';
  const { map: wMap, bumpMap: wBump } = getWoodTextures('#855430');
  const wood = new THREE.MeshPhysicalMaterial({ map: wMap, bumpMap: wBump, bumpScale: 0.002, roughness: 0.44, clearcoat: 0.2, envMapIntensity: 0.3 });
  for (const py of [0.12, 0.42, 0.72]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.03, 0.48), wood);
    shelf.position.set(0, py, 0); g.add(shelf);
  }
  for (const [px, pz] of [[-0.34, -0.20], [0.34, -0.20], [-0.34, 0.20], [0.34, 0.20]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.73, 10), wood);
    post.position.set(px, 0.365, pz); g.add(post);
  }
  // Set-top box on middle shelf
  const stb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.15), new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.4 }));
  stb.position.set(-0.14, 0.455, 0.05); g.add(stb);
  addFloorContactShadow(g, 0.90, 0.62);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
