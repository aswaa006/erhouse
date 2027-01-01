import * as THREE from 'three';
import { addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createLaptopTableModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'laptop_table';
  const pink = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#d97a7e', THREE.SRGBColorSpace), roughness: 0.45 });
  const redFrame = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#b83c48', THREE.SRGBColorSpace), roughness: 0.4, metalness: 0.4 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.025, 0.38), pink); top.position.set(0, 0.56, 0);
  for (const sz of [-0.15, 0.15]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.56, 8), redFrame); post.position.set(-0.20, 0.28, sz);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), redFrame); foot.rotation.z = Math.PI / 2; foot.position.set(0.0, 0.012, sz);
    g.add(post, foot);
  }
  g.add(top);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  addFloorContactShadow(g, 0.66, 0.52);
  return g;
}
