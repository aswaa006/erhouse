import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createRemoteModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'remote_control';
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.018, 0.17), new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.45 }));
  body.position.set(0, 0.009, 0);
  g.add(body);
  return g;
}
