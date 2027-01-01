import * as THREE from 'three';
import { getPlasterTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function addHole(shape: THREE.Shape, z0: number, z1: number, y0: number, y1: number) {
  const p = new THREE.Path();
  p.moveTo(z0, y0); p.lineTo(z1, y0); p.lineTo(z1, y1); p.lineTo(z0, y1); p.closePath();
  shape.holes.push(p);
}

export function createWALLWEST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WALL_WEST_001';
  // Shape in (Z, Y) plane, extruded along X — trace around doorways so no bottom sill is generated at y=0
  const shape = new THREE.Shape();
  shape.moveTo(-2.4, 0);
  shape.lineTo(-1.02, 0);
  shape.lineTo(-1.02, 2.08);
  shape.lineTo(-0.14, 2.08);
  shape.lineTo(-0.14, 0);
  shape.lineTo(0.85, 0);
  shape.lineTo(0.85, 2.08);
  shape.lineTo(1.75, 2.08);
  shape.lineTo(1.75, 0);
  shape.lineTo(2.95, 0);
  shape.lineTo(2.95, 2.95);
  shape.lineTo(-2.4, 2.95);
  shape.closePath();
  addHole(shape, -1.72, -1.04, 0.80, 2.08);  // Side barred window

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geom.rotateY(-Math.PI / 2);
  geom.translate(0.08, 0, 0);

  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#ebd3c1', THREE.SRGBColorSpace), roughness: 0.90, metalness: 0.0, envMapIntensity: 0.18, wireframe: options.wireframe ?? false });
  const wall = new THREE.Mesh(geom, wallMat);
  wall.castShadow = options.castShadow ?? true;
  wall.receiveShadow = options.receiveShadow ?? true;
  group.add(wall);

  // Green skirting segments
  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, metalness: 0.04, envMapIntensity: 0.25 });
  for (const [z0, z1] of [[-2.4, -1.02], [-0.14, 0.85], [1.75, 2.95]]) {
    const len = z1 - z0;
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, len), skirtMat);
    sk.position.set(0.09, 0.05, (z0 + z1) / 2);
    group.add(sk);
  }
  return group;
}
