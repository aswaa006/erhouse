import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDWALLSOUTH001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_WALL_SOUTH_001';
  const shape = new THREE.Shape();
  shape.moveTo(-1.625, 0); shape.lineTo(1.625, 0); shape.lineTo(1.625, 2.95); shape.lineTo(-1.625, 2.95); shape.closePath();
  // Doorway opening (x in [+0.57, +1.45], y in [0, 2.08])
  const hole = new THREE.Path();
  hole.moveTo(0.57, 0.0); hole.lineTo(1.45, 0.0); hole.lineTo(1.45, 2.08); hole.lineTo(0.57, 2.08); hole.closePath();
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geom.translate(0, 0, -0.08);
  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8d8dc', THREE.SRGBColorSpace), roughness: 0.90, envMapIntensity: 0.18 });
  const wall = new THREE.Mesh(geom, wallMat); wall.castShadow = true; wall.receiveShadow = true;
  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, envMapIntensity: 0.25 });
  for (const [x0, x1] of [[-1.625, 0.57], [1.45, 1.625]]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.10, 0.02), skirtMat);
    sk.position.set((x0 + x1) / 2, 0.05, -0.09);
    g.add(sk);
  }
  // Wall bulb fixture
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfff6e8, emissive: 0xffe8c0, emissiveIntensity: 0.25 }));
  bulb.position.set(-0.22, 2.42, -0.11);
  g.add(wall, bulb);
  return g;
}
