import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createDressingTableModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'DRESSING_TABLE_001';
  const wood = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#bf9e78', THREE.SRGBColorSpace), roughness: 0.45, envMapIntensity: 0.28 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3b2c22, roughness: 0.7 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.42), wood); top.position.set(0, 0.74, 0);
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.38), wood); drawer.position.set(0, 0.65, 0);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.74, 0.40), wood); sideL.position.set(-0.265, 0.37, 0);
  const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.74, 0.40), wood); sideR.position.set(0.265, 0.37, 0);
  // Tucked stool
  const stool = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.46, 0.32), wood); stool.position.set(0, 0.23, 0.02);
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.32), dark); cushion.position.set(0, 0.48, 0.02);
  g.add(top, drawer, sideL, sideR, stool, cushion);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
