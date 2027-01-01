import * as THREE from 'three';
import { getPinkWallMaterial, getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_WALL_EAST_001';
  const pinkMat = getPinkWallMaterial();
  const skirtMat = getGreenTrimMaterial();

  // Full east wall spanning z in [-3.31, +0.61] with window cutout at Leg 1 end (z in [-0.48, +0.48], y in [0.92, 2.24])
  const shape = new THREE.Shape();
  shape.moveTo(-3.31, 0); shape.lineTo(0.61, 0); shape.lineTo(0.61, 2.95); shape.lineTo(-3.31, 2.95); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-0.48, 0.92); hole.lineTo(0.48, 0.92); hole.lineTo(0.48, 2.24); hole.lineTo(-0.48, 2.24); hole.closePath();
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  geom.translate(0, 0, -0.07);
  geom.rotateY(-Math.PI / 2);
  const wall = new THREE.Mesh(geom, pinkMat);
  wall.receiveShadow = true; wall.castShadow = true;
  const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 3.92), skirtMat);
  sk.position.set(-0.08, 0.05, -1.35);

  // Wall light above mirror & switchboard along Leg 2 east wall (same side as washing machine)
  const bulb = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.16, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 0.85 })
  );
  bulb.rotation.z = Math.PI / 2;
  bulb.position.set(-0.14, 2.32, -1.05);
  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.18), new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.45 }));
  sb.position.set(-0.085, 1.52, -2.25);

  g.add(wall, sk, bulb, sb);
  return g;
}
