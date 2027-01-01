import * as THREE from 'three';
import { getKitchenTileTextures, getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_WALL_SOUTH_001';
  const { map, bumpMap } = getKitchenTileTextures();
  const tileMat = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 0.004, roughness: 0.38, envMapIntensity: 0.35 });
  const pinkMat = getPinkWallMaterial();

  // Extruded wall with cutout for KITCHEN_WINDOW_001 (x in [0.15, 1.35], y in [1.05, 2.18])
  const shape = new THREE.Shape();
  shape.moveTo(-1.65, 0); shape.lineTo(1.65, 0); shape.lineTo(1.65, 2.95); shape.lineTo(-1.65, 2.95); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(0.15, 1.05); hole.lineTo(1.35, 1.05); hole.lineTo(1.35, 2.18); hole.lineTo(0.15, 2.18); hole.closePath();
  shape.holes.push(hole);
  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  geom.translate(0, 0, -0.07);
  const wall = new THREE.Mesh(geom, pinkMat);
  wall.receiveShadow = true; wall.castShadow = true;
  g.add(wall);

  // Tiled cladding on left of window (x in [-1.65, 0.15], y in [0.80, 2.18]) and below window
  const tileLeft = new THREE.Mesh(new THREE.BoxGeometry(1.80, 1.38, 0.02), tileMat);
  tileLeft.position.set(-0.75, 1.49, -0.08);
  tileLeft.receiveShadow = true;
  const tileBelow = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.25, 0.02), tileMat);
  tileBelow.position.set(0.75, 0.925, -0.08);
  const tileRight = new THREE.Mesh(new THREE.BoxGeometry(0.30, 1.38, 0.02), tileMat);
  tileRight.position.set(1.50, 1.49, -0.08);
  g.add(tileLeft, tileBelow, tileRight);
  return g;
}
