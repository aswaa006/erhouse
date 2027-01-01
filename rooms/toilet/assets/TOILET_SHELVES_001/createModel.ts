import * as THREE from 'three';

export function createToiletShelvesModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILET_SHELVES_001';
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.35, metalness: 0.15 });

  // Rounded triangular corner shelf fitting into (+X, +Z) south-east corner
  const s = new THREE.Shape();
  s.moveTo(0.14, 0.14);
  s.lineTo(-0.14, 0.14);
  s.quadraticCurveTo(-0.08, -0.04, 0.14, -0.16);
  s.closePath();

  const geom = new THREE.ExtrudeGeometry(s, { depth: 0.018, bevelEnabled: false });
  geom.rotateX(Math.PI / 2);

  for (const yOff of [-0.20, 0.20]) {
    const shelf = new THREE.Mesh(geom, blackMat);
    shelf.position.set(0, yOff, 0);
    shelf.castShadow = true; shelf.receiveShadow = true;
    g.add(shelf);
  }
  return g;
}
