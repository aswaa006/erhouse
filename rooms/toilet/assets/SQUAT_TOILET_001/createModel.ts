import * as THREE from 'three';

export function createSquatToiletModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'SQUAT_TOILET_001';

  // Mauve-brown glazed ceramic matching the reference photos
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0x7c6260, roughness: 0.22, metalness: 0.04, envMapIntensity: 0.45 });
  const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x8b706d, roughness: 0.30, metalness: 0.02 });
  const drainMat = new THREE.MeshStandardMaterial({ color: 0x101214, roughness: 0.85 });

  // Outer contoured ceramic rim (0.42m wide x 0.52m long)
  const outer = new THREE.Shape();
  outer.moveTo(-0.20, -0.25);
  outer.lineTo(0.20, -0.25);
  outer.quadraticCurveTo(0.22, -0.25, 0.22, -0.22);
  outer.lineTo(0.22, 0.22);
  outer.quadraticCurveTo(0.22, 0.25, 0.20, 0.25);
  outer.lineTo(-0.20, 0.25);
  outer.quadraticCurveTo(-0.22, 0.25, -0.22, 0.22);
  outer.lineTo(-0.22, -0.22);
  outer.quadraticCurveTo(-0.22, -0.25, -0.20, -0.25);

  // Inner oval basin cutout
  const basinHole = new THREE.Path();
  basinHole.absellipse(0, 0.02, 0.095, 0.175, 0, Math.PI * 2, true, 0);
  outer.holes.push(basinHole);

  const panGeom = new THREE.ExtrudeGeometry(outer, { depth: 0.032, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3 });
  panGeom.rotateX(-Math.PI / 2);
  const pan = new THREE.Mesh(panGeom, ceramicMat);
  pan.position.y = 0.005;
  pan.castShadow = true; pan.receiveShadow = true;

  // Inner sloped basin floor + dark central drain opening
  const basinFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.065, 0.03, 20), ceramicMat);
  basinFloor.scale.set(1, 1, 1.82);
  basinFloor.position.set(0, 0.012, 0.02);

  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.035, 18), drainMat);
  drain.scale.set(1, 1, 1.45);
  drain.position.set(0, 0.015, 0.045);

  // Front splash hood / raised lip at -Z (front)
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, 0.025, 18, 1, false, 0, Math.PI), ceramicMat);
  hood.rotation.y = Math.PI / 2;
  hood.position.set(0, 0.038, -0.155);

  // Left & right ridged foot-rest platforms
  for (const sx of [-0.145, 0.145]) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.012, 0.24), ridgeMat);
    pad.position.set(sx, 0.044, 0.02);
    g.add(pad);
    for (let r = -3; r <= 3; r++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.006, 0.012), ceramicMat);
      rib.position.set(sx, 0.052, 0.02 + r * 0.03);
      g.add(rib);
    }
  }

  g.add(pan, basinFloor, drain, hood);
  return g;
}
