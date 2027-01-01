import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createWallAccessoriesModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'WALL_ACCESSORIES_001';
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x26282a, roughness: 0.55 });
  const sbMat = new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.45 });

  // Hook rail + hanging rainbow feather duster (View 1 & 2)
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.03, 0.48), darkMat);
  rail.position.set(0, 1.72, 0.10);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 8), new THREE.MeshStandardMaterial({ color: 0xd9c238, roughness: 0.5 }));
  handle.position.set(0.03, 1.62, -0.06);
  const colors = [0x3b82f6, 0x84cc16, 0xec4899];
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.12, 12), new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.9 }));
    puff.position.set(0.035, 1.48 - i * 0.11, -0.06);
    g.add(puff);
  }
  // Electrical switchboard below hooks (View 1 & 2)
  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.12, 0.28), sbMat);
  sb.position.set(0.02, 1.05, 0.05);
  g.add(rail, handle, sb);
  return g;
}
