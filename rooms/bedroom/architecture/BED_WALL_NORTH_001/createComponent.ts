import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDWALLNORTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_WALL_NORTH_001';
  const shape = new THREE.Shape();
  shape.moveTo(-1.625, 0); shape.lineTo(1.625, 0); shape.lineTo(1.625, 2.95); shape.lineTo(-1.625, 2.95); shape.closePath();
  // Window opening (width 1.65, x in [-0.745, +0.905], y in [0.90, 2.22])
  const hole = new THREE.Path();
  hole.moveTo(-0.745, 0.90); hole.lineTo(0.905, 0.90); hole.lineTo(0.905, 2.22); hole.lineTo(-0.745, 2.22); hole.closePath();
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geom.translate(0, 0, -0.08);
  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8d8dc', THREE.SRGBColorSpace), roughness: 0.90, envMapIntensity: 0.18 });
  const wall = new THREE.Mesh(geom, wallMat); wall.castShadow = true; wall.receiveShadow = true;
  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, envMapIntensity: 0.25 });
  const sk = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.10, 0.02), skirtMat); sk.position.set(0, 0.05, 0.09);
  g.add(wall, sk);
  return g;
}
