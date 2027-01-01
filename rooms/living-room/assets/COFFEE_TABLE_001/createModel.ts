import * as THREE from 'three';
import { addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };
export function createCoffeeTableModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'coffee_table';
  const cream = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#d2cdb8', THREE.SRGBColorSpace), roughness: 0.38, envMapIntensity: 0.3 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.44), cream); top.position.set(0, 0.38, 0);
  for (const [lx, lz] of [[-0.29, -0.17], [0.29, -0.17], [-0.29, 0.17], [0.29, 0.17]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.38, 10), cream);
    leg.position.set(lx, 0.19, lz); g.add(leg);
  }
  g.add(top);
  g.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  addFloorContactShadow(g, 0.82, 0.58);
  return g;
}
