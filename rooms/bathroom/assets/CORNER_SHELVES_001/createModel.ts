import * as THREE from 'three';

export function createCornerShelvesModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'CORNER_SHELVES_001';
  const blackStoneMat = new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.35, metalness: 0.15 });

  // Triangular corner shelf shape fitting into (+X, -Z) corner
  const s = new THREE.Shape();
  s.moveTo(0.14, -0.14);
  s.lineTo(-0.20, -0.14);
  s.quadraticCurveTo(-0.08, 0.04, 0.14, 0.20);
  s.closePath();

  const geom = new THREE.ExtrudeGeometry(s, { depth: 0.024, bevelEnabled: false });
  geom.rotateX(Math.PI / 2);

  for (const yOff of [-0.26, 0.26]) {
    const shelf = new THREE.Mesh(geom, blackStoneMat);
    shelf.position.set(0, yOff, 0);
    shelf.castShadow = true;
    shelf.receiveShadow = true;
    g.add(shelf);
  }
  return g;
}
