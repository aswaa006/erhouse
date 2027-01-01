import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createBEDWALLEAST001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BED_WALL_EAST_001';
  const wallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#e8d8dc', THREE.SRGBColorSpace), roughness: 0.90, envMapIntensity: 0.18 });
  const skirtMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#6f966c', THREE.SRGBColorSpace), roughness: 0.48, envMapIntensity: 0.25 });
  const w = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.95, 3.65), wallMat); w.position.set(0, 1.475, 0); w.receiveShadow = true; w.castShadow = true;
  const sk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 3.65), skirtMat); sk.position.set(-0.09, 0.05, 0);
  g.add(w, sk);

  // Wall-mounted electrical switchboard (Image 4 & 5)
  const sbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.20, 0.28), new THREE.MeshStandardMaterial({ color: 0x4e3529, roughness: 0.6 }));
  sbFrame.position.set(-0.095, 1.32, 1.25);
  const sbFace = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.16, 0.24), new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.45 }));
  sbFace.position.set(-0.096, 1.32, 1.25);
  g.add(sbFrame, sbFace);

  // High wall-mounted tube light
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.10, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8ee, emissiveIntensity: 0.5 }));
  tube.rotation.x = Math.PI / 2; tube.position.set(-0.11, 2.65, 0.15);
  g.add(tube);
  return g;
}
