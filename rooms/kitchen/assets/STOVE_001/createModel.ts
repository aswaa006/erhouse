import * as THREE from 'three';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createGasStoveModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'STOVE_001';
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x181a1d, roughness: 0.45, metalness: 0.55 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x1f8a5b, roughness: 0.12, metalness: 0.15, clearcoat: 0.85, clearcoatRoughness: 0.1 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.65, metalness: 0.7 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xb89648, roughness: 0.35, metalness: 0.82 });

  // Main body + green toughened glass top
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.075, 0.38), bodyMat);
  body.position.set(0, 0.048, 0);
  body.castShadow = true; body.receiveShadow = true;
  const glassTop = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.012, 0.36), glassMat);
  glassTop.position.set(0, 0.09, 0);
  g.add(body, glassTop);

  // 4 rubber feet
  for (const fx of [-0.34, 0.34]) {
    for (const fz of [-0.15, 0.15]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.012, 10), ironMat);
      foot.position.set(fx, 0.006, fz);
      g.add(foot);
    }
  }

  // 3 separate burner assemblies + pan support rings + 4-prong grates + 3 front knobs
  const burnerPositions: [number, number, number][] = [
    [-0.24, 0.096, 0.03],
    [0.0, 0.096, -0.05],
    [0.24, 0.096, 0.03],
  ];
  for (const [bx, by, bz] of burnerPositions) {
    const dripTray = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.064, 0.008, 18), new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.85, roughness: 0.25 }));
    dripTray.position.set(bx, by + 0.004, bz);
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.032, 0.014, 16), brassMat);
    burner.position.set(bx, by + 0.012, bz);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.005, 8, 20), ironMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(bx, by + 0.022, bz);
    g.add(dripTray, burner, ring);
    for (let p = 0; p < 4; p++) {
      const ang = (p * Math.PI) / 2 + Math.PI / 4;
      const prong = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.008, 0.007), ironMat);
      prong.position.set(bx + Math.cos(ang) * 0.052, by + 0.022, bz + Math.sin(ang) * 0.052);
      prong.rotation.y = -ang;
      g.add(prong);
    }
  }

  for (const kx of [-0.24, 0.0, 0.24]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.018, 14), bodyMat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(kx, 0.048, 0.198);
    g.add(knob);
  }
  return g;
}
