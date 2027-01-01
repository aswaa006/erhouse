import * as THREE from 'three';
import { addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createStudyDeskModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'study_desk';
  const blue = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color().setStyle('#2a68a8', THREE.SRGBColorSpace),
    roughness: 0.40,
    clearcoat: 0.22,
    envMapIntensity: 0.3,
    wireframe: options.wireframe ?? false,
  });
  const white = new THREE.MeshStandardMaterial({
    color: 0xe6e4dc,
    roughness: 0.50,
    envMapIntensity: 0.25,
    wireframe: options.wireframe ?? false,
  });

  // Taller desk (top at y = 0.78m, hutch up to 1.00m)
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.032, 0.50), blue);
  top.position.set(0, 0.78, 0);
  const hutch = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.22, 0.16), blue);
  hutch.position.set(0, 0.90, -0.17);
  for (const sx of [-0.33, 0.33]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.78, 0.44), white);
    leg.position.set(sx, 0.39, 0);
    g.add(leg);
  }
  const deskBack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.26, 0.025), white);
  deskBack.position.set(0, 0.62, -0.20);
  g.add(top, hutch, deskBack);

  // Kids chair with full white H-frame legs, floor feet, and backrest posts
  const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.032, 0.36), blue);
  cSeat.position.set(0, 0.44, 0.28);
  const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.03), white);
  cBack.position.set(0, 0.68, 0.44);
  g.add(cSeat, cBack);

  for (const cx of [-0.17, 0.17]) {
    // Floor runner foot
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.035, 0.38), white);
    foot.position.set(cx, 0.0175, 0.28);
    // Front leg post
    const frontLeg = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.44, 0.042), white);
    frontLeg.position.set(cx, 0.22, 0.14);
    // Rear leg + backrest upright post
    const rearPost = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.74, 0.042), white);
    rearPost.position.set(cx, 0.37, 0.44);
    g.add(foot, frontLeg, rearPost);
  }

  g.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = options.castShadow ?? true;
      o.receiveShadow = options.receiveShadow ?? true;
    }
  });
  addFloorContactShadow(g, 0.90, 0.85);
  return g;
}
