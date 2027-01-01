import * as THREE from 'three';
import { getPlasterTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function addHole(shape: THREE.Shape, x0: number, x1: number, y0: number, y1: number) {
  const p = new THREE.Path();
  p.moveTo(x0, y0); p.lineTo(x1, y0); p.lineTo(x1, y1); p.lineTo(x0, y1); p.closePath();
  shape.holes.push(p);
}

export function createWALLNORTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'WALL_NORTH_001';
  const shape = new THREE.Shape();
  shape.moveTo(-1.7, 0); shape.lineTo(1.7, 0); shape.lineTo(1.7, 2.95); shape.lineTo(-1.7, 2.95); shape.closePath();
  addHole(shape, -1.45, 0.40, 0.92, 2.22);  // Study window (width 1.85m)
  addHole(shape, 0.64, 1.70, 0.0, 2.22);    // Wider & taller balcony door (1.06m x 2.22m, aligned to window top)

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geom.translate(0, 0, -0.08);
  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#ebd3c1', THREE.SRGBColorSpace), roughness: 0.90, metalness: 0.0, envMapIntensity: 0.18, wireframe: options.wireframe ?? false });
  const wall = new THREE.Mesh(geom, wallMat);
  wall.castShadow = options.castShadow ?? true;
  wall.receiveShadow = options.receiveShadow ?? true;
  group.add(wall);

  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, metalness: 0.04, envMapIntensity: 0.25 });
  for (const [x0, x1] of [[-1.7, 0.64]]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.10, 0.02), skirtMat);
    sk.position.set((x0 + x1) / 2, 0.05, -0.09);
    group.add(sk);
  }

  return group;
}
