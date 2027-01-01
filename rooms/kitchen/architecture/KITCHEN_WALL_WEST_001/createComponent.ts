import * as THREE from 'three';
import { getKitchenTileTextures, getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENWALLWEST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_WALL_WEST_001';
  const { map, bumpMap } = getKitchenTileTextures();
  const tileMat = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 0.004, roughness: 0.38, envMapIntensity: 0.35 });
  const pinkMat = getPinkWallMaterial();

  const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.95, 2.65), pinkMat);
  wall.position.set(0, 1.475, 0);
  wall.receiveShadow = true;
  g.add(wall);

  const tiles = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.38, 2.65), tileMat);
  tiles.position.set(0.08, 1.49, 0);
  tiles.receiveShadow = true;
  g.add(tiles);

  // Wall electrical switchboard (View 4 & 5)
  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: 0x4e3529, roughness: 0.6 }));
  sb.position.set(0.095, 1.42, 0.10);
  const sbFace = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.20), new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.45 }));
  sbFace.position.set(0.097, 1.42, 0.10);
  g.add(sb, sbFace);

  // Hanging red kitchen towel on hook (View 5)
  const towel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.42, 0.16), new THREE.MeshStandardMaterial({ color: 0x8f242c, roughness: 0.85 }));
  towel.position.set(0.10, 1.24, -0.35);
  g.add(towel);
  return g;
}
