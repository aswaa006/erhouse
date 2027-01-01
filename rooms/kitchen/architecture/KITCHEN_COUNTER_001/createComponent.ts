import * as THREE from 'three';
import { getBlackStoneTexture } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENCOUNTER001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_COUNTER_001';
  const stoneMat = new THREE.MeshStandardMaterial({ map: getBlackStoneTexture(), roughness: 0.26, metalness: 0.08, envMapIntensity: 0.45 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8e0d2', THREE.SRGBColorSpace), roughness: 0.82 });

  // 1. Back (West) counter along x in [-1.65, -1.07], z in [-1.325, +1.325], top at y = 0.80
  const westTop = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.04, 2.65), stoneMat);
  westTop.position.set(-1.36, 0.78, 0.0);
  westTop.castShadow = true; westTop.receiveShadow = true;
  const westFascia = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 2.65), fasciaMat);
  westFascia.position.set(-1.10, 0.69, 0.0);
  g.add(westTop, westFascia);

  // Raised under-counter plinth along back wall
  const westPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 1.95), fasciaMat);
  westPlinth.position.set(-1.36, 0.03, -0.35);
  g.add(westPlinth);

  // 2. South counter along z in [+0.72, +1.325], x in [-1.07, +1.65], with sink cutout at x in [0.72, 1.35]
  const southMainTop = new THREE.Mesh(new THREE.BoxGeometry(1.79, 0.04, 0.605), stoneMat);
  southMainTop.position.set(-0.175, 0.78, 1.0225);
  southMainTop.castShadow = true; southMainTop.receiveShadow = true;
  const southRightTop = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.04, 0.605), stoneMat);
  southRightTop.position.set(1.50, 0.78, 1.0225);
  const southFrontRim = new THREE.Mesh(new THREE.BoxGeometry(0.63, 0.04, 0.08), stoneMat);
  southFrontRim.position.set(1.035, 0.78, 0.76);
  const southBackRim = new THREE.Mesh(new THREE.BoxGeometry(0.63, 0.04, 0.06), stoneMat);
  southBackRim.position.set(1.035, 0.78, 1.295);

  const southFascia = new THREE.Mesh(new THREE.BoxGeometry(1.79, 0.14, 0.06), fasciaMat);
  southFascia.position.set(-0.175, 0.69, 0.75);
  const sinkApron = new THREE.Mesh(new THREE.BoxGeometry(0.93, 0.76, 0.06), fasciaMat);
  sinkApron.position.set(1.185, 0.38, 0.75);
  const sinkSideSupport = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.76, 0.56), fasciaMat);
  sinkSideSupport.position.set(0.69, 0.38, 1.02);
  g.add(southMainTop, southRightTop, southFrontRim, southBackRim, southFascia, sinkApron, sinkSideSupport);

  // Under-counter plinth for cartons
  const southPlinth = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.06, 0.52), fasciaMat);
  southPlinth.position.set(-0.18, 0.03, 1.04);
  g.add(southPlinth);

  // 3. Two floating black corner shelves on back-left tiled wall (View 3 & 5)
  for (const sy of [1.28, 1.66]) {
    const fShelf = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.85), stoneMat);
    fShelf.position.set(-1.51, sy, 0.88);
    fShelf.castShadow = true;
    g.add(fShelf);
  }
  return g;
}
