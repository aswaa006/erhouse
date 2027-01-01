import * as THREE from 'three';
import { getPlasterTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function addHole(shape: THREE.Shape, z0: number, z1: number, y0: number, y1: number) {
  const p = new THREE.Path();
  p.moveTo(z0, y0); p.lineTo(z1, y0); p.lineTo(z1, y1); p.lineTo(z0, y1); p.closePath();
  shape.holes.push(p);
}

export function createWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WALL_EAST_001';
  const shape = new THREE.Shape();
  shape.moveTo(-2.4, 0); shape.lineTo(2.95, 0); shape.lineTo(2.95, 2.95); shape.lineTo(-2.4, 2.95); shape.closePath();
  addHole(shape, -0.92, 0.92, 0.92, 2.24); // Large 3-bay window shifted slightly left (-Z)

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geom.rotateY(-Math.PI / 2);
  geom.translate(0.08, 0, 0);

  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#ebd3c1', THREE.SRGBColorSpace), roughness: 0.90, metalness: 0.0, envMapIntensity: 0.18, wireframe: options.wireframe ?? false });
  const wall = new THREE.Mesh(geom, wallMat);
  wall.castShadow = options.castShadow ?? true;
  wall.receiveShadow = options.receiveShadow ?? true;
  group.add(wall);

  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, metalness: 0.04, envMapIntensity: 0.25 });
  const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 5.35), skirtMat);
  sk.position.set(-0.09, 0.05, 0.275);
  group.add(sk);

  // High wall-mounted fluorescent tube light fixture
  const fixMat = new THREE.MeshStandardMaterial({ color: 0xdbe6de, roughness: 0.4 });
  const batten = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.15), fixMat);
  batten.position.set(-0.10, 2.66, 0.0);
  group.add(batten);
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8ee, emissiveIntensity: 0.45 });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.10, 12), tubeMat);
  tube.rotation.x = Math.PI / 2;
  tube.position.set(-0.12, 2.64, 0.0);
  group.add(tube);

  return group;
}
