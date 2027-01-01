import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createCrtTelevisionModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'crt_television';
  const silver = new THREE.MeshStandardMaterial({ color: 0xb2b7bd, roughness: 0.32, metalness: 0.55, envMapIntensity: 0.45 });
  const darkBack = new THREE.MeshStandardMaterial({ color: 0x2a2d32, roughness: 0.65 });
  const screenMat = new THREE.MeshPhysicalMaterial({ color: 0x181e22, roughness: 0.06, metalness: 0.1, clearcoat: 0.92, clearcoatRoughness: 0.08, envMapIntensity: 0.85 });

  const frontFrame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.50, 0.14), silver);
  frontFrame.position.set(0, 0.25, 0.10);
  const rearHousing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.26), darkBack);
  rearHousing.position.set(0, 0.23, -0.09);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.38, 0.02), screenMat);
  screen.position.set(0, 0.26, 0.17);
  g.add(frontFrame, rearHousing, screen);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
