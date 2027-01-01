import * as THREE from 'three';
import { getPlasterTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WALL_SOUTH_001';
  // Trace outer contour around arched opening (-1.66 to -0.24) so no bottom sill is generated at y=0
  const shape = new THREE.Shape();
  shape.moveTo(-1.7, 0);
  shape.lineTo(-1.66, 0);
  shape.lineTo(-1.66, 1.68);
  shape.quadraticCurveTo(-1.35, 2.02, -0.95, 2.15);
  shape.quadraticCurveTo(-0.55, 2.02, -0.24, 1.68);
  shape.lineTo(-0.24, 0);
  shape.lineTo(1.7, 0);
  shape.lineTo(1.7, 2.95);
  shape.lineTo(-1.7, 2.95);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geom.translate(0, 0, -0.08);
  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#ebd3c1', THREE.SRGBColorSpace), roughness: 0.90, metalness: 0.0, envMapIntensity: 0.18, wireframe: options.wireframe ?? false });
  const wall = new THREE.Mesh(geom, wallMat);
  wall.castShadow = options.castShadow ?? true;
  wall.receiveShadow = options.receiveShadow ?? true;
  group.add(wall);

  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, metalness: 0.04, envMapIntensity: 0.25 });
  for (const [x0, x1] of [[-0.24, 1.7]]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.10, 0.02), skirtMat);
    sk.position.set((x0 + x1) / 2, 0.05, 0.09);
    group.add(sk);
  }
  return group;
}
