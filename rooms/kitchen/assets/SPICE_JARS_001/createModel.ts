import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createSpiceJarsModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'SPICE_JARS_001';

  const pinkLidMat = new THREE.MeshStandardMaterial({ color: 0xd9669a, roughness: 0.45 });
  const clearPlasticMat = new THREE.MeshPhysicalMaterial({ color: 0xf4f6f8, roughness: 0.18, transparent: true, opacity: 0.62 });
  const greenLidMat = new THREE.MeshStandardMaterial({ color: 0x3b8c52, roughness: 0.45 });
  const brownSpiceMat = new THREE.MeshStandardMaterial({ color: 0x7a421e, roughness: 0.7 });
  const redSpiceMat = new THREE.MeshStandardMaterial({ color: 0xa82e22, roughness: 0.7 });

  // Large pink-lid floral tub on top shelf (View 1 & 2)
  const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.095, 0.24, 18), clearPlasticMat);
  tub.position.set(-0.28, 1.92, 0.02);
  const tubLid = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 18), pinkLidMat);
  tubLid.position.set(-0.28, 2.05, 0.02);
  g.add(tub, tubLid);

  // Row of spice jars in left shelf column (y = 1.17)
  const jarMats = [greenLidMat, brownSpiceMat, redSpiceMat, greenLidMat, brownSpiceMat];
  for (let i = 0; i < 5; i++) {
    const jx = -0.95 + i * 0.14;
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 14), clearPlasticMat);
    jar.position.set(jx, 1.225, 0.03);
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.07, 12), jarMats[i]);
    fill.position.set(jx, 1.205, 0.03);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.022, 14), i % 2 === 0 ? greenLidMat : redSpiceMat);
    lid.position.set(jx, 1.29, 0.03);
    g.add(jar, fill, lid);
  }
  return g;
}
