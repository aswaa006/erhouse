import * as THREE from 'three';
import { getPinkWallMaterial, getGreenTrimMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createUTILITYWALLNORTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'UTILITY_WALL_NORTH_001';
  const pinkMat = getPinkWallMaterial();
  const skirtMat = getGreenTrimMaterial();

  // Corner wall closing gap between ARCH_OPENING_001 (x=-0.13) and Leg 2 west wall (x=+0.56)
  const w1 = new THREE.Mesh(new THREE.BoxGeometry(0.76, 2.95, 0.14), pinkMat);
  w1.position.set(-1.41, 1.475, 0);
  w1.receiveShadow = true;
  const sk1 = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.10, 0.02), skirtMat);
  sk1.position.set(-1.41, 0.05, 0.08);

  // Leg 2 west wall (x = -1.06, local z in [-2.77, 0.0] -> world z in [-6.47, -3.70])
  // Trace around doorways [-1.045, -0.305] and [-2.395, -1.655] centered in each 1.35m room
  const wShape = new THREE.Shape();
  wShape.moveTo(-2.77, 0);
  wShape.lineTo(-2.395, 0);
  wShape.lineTo(-2.395, 2.08);
  wShape.lineTo(-1.655, 2.08);
  wShape.lineTo(-1.655, 0);
  wShape.lineTo(-1.045, 0);
  wShape.lineTo(-1.045, 2.08);
  wShape.lineTo(-0.305, 2.08);
  wShape.lineTo(-0.305, 0);
  wShape.lineTo(0.0, 0);
  wShape.lineTo(0.0, 2.95);
  wShape.lineTo(-2.77, 2.95);
  wShape.closePath();
  const w2Geom = new THREE.ExtrudeGeometry(wShape, { depth: 0.14, bevelEnabled: false });
  w2Geom.translate(0, 0, -0.07);
  w2Geom.rotateY(-Math.PI / 2);
  const w2 = new THREE.Mesh(w2Geom, pinkMat);
  w2.position.set(-1.06, 0, 0);
  w2.receiveShadow = true; w2.castShadow = true;
  for (const [z0, z1] of [[-2.77, -2.395], [-1.655, -1.045], [-0.305, 0.0]]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, z1 - z0), skirtMat);
    sk.position.set(-0.98, 0.05, (z0 + z1) / 2);
    g.add(sk);
  }

  // Leg 2 far north wall (z = -2.70 relative -> world -6.40) with window cutout (x in [-0.90, +0.02], y in [0.92, 2.24])
  const shape = new THREE.Shape();
  shape.moveTo(-1.12, 0); shape.lineTo(0.22, 0); shape.lineTo(0.22, 2.95); shape.lineTo(-1.12, 2.95); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-0.90, 0.92); hole.lineTo(0.02, 0.92); hole.lineTo(0.02, 2.24); hole.lineTo(-0.90, 2.24); hole.closePath();
  shape.holes.push(hole);
  const wFarGeom = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  wFarGeom.translate(0, 0, -2.77);
  const wFar = new THREE.Mesh(wFarGeom, pinkMat);
  wFar.receiveShadow = true; wFar.castShadow = true;
  const skFar = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.10, 0.02), skirtMat);
  skFar.position.set(-0.45, 0.05, -2.62);

  g.add(w1, sk1, w2, wFar, skFar);
  return g;
}
