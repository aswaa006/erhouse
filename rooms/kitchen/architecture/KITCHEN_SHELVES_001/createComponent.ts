import * as THREE from 'three';
import { getBlackStoneTexture, getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENSHELVES001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_SHELVES_001';
  const pinkMat = getPinkWallMaterial();
  const stoneMat = new THREE.MeshStandardMaterial({ map: getBlackStoneTexture(), roughness: 0.28, metalness: 0.08, envMapIntensity: 0.45 });

  // 3 vertical columns spanning x in [-1.05, +1.25], thinner depth 0.34 flush against north wall
  const xMin = -1.05;
  const xMax = 1.25;
  const W = xMax - xMin;
  const D = 0.34;
  const divXs = [-0.28, 0.52, 1.24];
  for (const dx of divXs) {
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.80, D), pinkMat);
    div.position.set(dx, 0.90, 0);
    div.castShadow = true; div.receiveShadow = true;
    g.add(div);
  }

  // 3 black stone shelf slabs at y = 0.55, 1.15, 1.78
  for (const sy of [0.55, 1.15, 1.78]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(W, 0.035, D + 0.02), stoneMat);
    shelf.position.set((xMin + xMax) / 2, sy, 0.01);
    shelf.castShadow = true; shelf.receiveShadow = true;
    g.add(shelf);
  }

  // Overhead loft slab (y = 2.25) spanning full width
  const loft = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.07, 0.44), pinkMat);
  loft.position.set(-0.15, 2.25, 0.04);
  loft.castShadow = true; loft.receiveShadow = true;
  g.add(loft);

  // Draped patterned brown/floral loft curtain above y = 2.28
  const curtainMat = new THREE.MeshStandardMaterial({ color: 0x5c4732, roughness: 0.88 });
  for (let i = 0; i < 12; i++) {
    const pleat = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.58, 10), curtainMat);
    pleat.position.set(-1.42 + i * 0.23, 2.59, 0.22 + (i % 2) * 0.02);
    g.add(pleat);
  }
  return g;
}
