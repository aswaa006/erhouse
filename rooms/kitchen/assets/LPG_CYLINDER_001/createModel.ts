import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createLpgCylinderModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'LPG_CYLINDER_001';
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb82e22, roughness: 0.48, metalness: 0.25 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x3b3d40, roughness: 0.55, metalness: 0.7 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29c46, roughness: 0.35, metalness: 0.85 });

  // Foot ring
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.06, 20), redMat);
  foot.position.set(0, 0.03, 0);
  // Main cylindrical body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.38, 22), redMat);
  body.position.set(0, 0.25, 0);
  body.castShadow = true; body.receiveShadow = true;
  // Curved shoulder dome
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), redMat);
  dome.scale.set(1, 0.65, 1);
  dome.position.set(0, 0.44, 0);
  // Valve + 3-post protective top collar ring
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.055, 10), brassMat);
  valve.position.set(0, 0.54, 0);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.012, 8, 18), redMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.61, 0);
  g.add(foot, body, dome, valve, collar);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.10, 0.012), redMat);
    post.position.set(Math.cos(a) * 0.088, 0.56, Math.sin(a) * 0.088);
    post.rotation.y = -a;
    g.add(post);
  }
  // Yellow/grey regulator cap hint
  const reg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.022, 10), darkMetal);
  reg.position.set(0, 0.57, 0);
  g.add(reg);
  return g;
}
