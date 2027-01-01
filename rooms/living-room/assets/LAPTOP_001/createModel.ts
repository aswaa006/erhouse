import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createLaptopModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'laptop';
  const body = new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.4, metalness: 0.3 });
  const keys = new THREE.MeshStandardMaterial({ color: 0xbfc4c9, roughness: 0.5 });
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x161c24, emissive: 0x1d2b3a, emissiveIntensity: 0.35, roughness: 0.2 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.016, 0.24), keys); base.position.set(0, 0.008, 0);
  const lid = new THREE.Group(); lid.position.set(0, 0.016, -0.115); lid.rotation.x = -0.32;
  const lidBack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.23, 0.01), body); lidBack.position.set(0, 0.115, 0);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.20), screenMat); disp.position.set(0, 0.115, 0.006);
  lid.add(lidBack, disp);
  g.add(base, lid);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
