import * as THREE from 'three';
import { getKitchenTileTextures, getPinkWallMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createKITCHENWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'KITCHEN_WALL_EAST_001';
  const { map, bumpMap } = getKitchenTileTextures();
  const tileMat = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 0.004, roughness: 0.38, envMapIntensity: 0.35 });
  const pinkMat = getPinkWallMaterial();

  // Extruded wall along Z in [-1.325, +1.325] — trace around doorway z in [-0.79, +0.05] so no sill at y=0
  const shape = new THREE.Shape();
  shape.moveTo(-1.325, 0);
  shape.lineTo(-0.79, 0);
  shape.lineTo(-0.79, 2.08);
  shape.lineTo(0.05, 2.08);
  shape.lineTo(0.05, 0);
  shape.lineTo(1.325, 0);
  shape.lineTo(1.325, 2.95);
  shape.lineTo(-1.325, 2.95);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  geom.translate(0, 0, -0.07);
  geom.rotateY(-Math.PI / 2);
  const wall = new THREE.Mesh(geom, pinkMat);
  wall.receiveShadow = true; wall.castShadow = true;
  g.add(wall);

  // Tiled section near RO purifier & sink (z in [0.15, 1.325], y in [0.80, 2.18])
  const tiles = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.38, 1.18), tileMat);
  tiles.position.set(-0.08, 1.49, 0.74);
  g.add(tiles);

  // Electrical switchboard next to doorway
  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: 0x4e3529, roughness: 0.6 }));
  sb.position.set(-0.09, 1.45, 0.20);
  const sbFace = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.20), new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.45 }));
  sbFace.position.set(-0.092, 1.45, 0.20);
  g.add(sb, sbFace);
  return g;
}
