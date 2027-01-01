import * as THREE from 'three';
import { getSteelMaterial } from '../../environment/materials/pbrMaterials.ts';

export type ModelBuildOptions = { castShadow?: boolean; receiveShadow?: boolean };

export function createSteelCanistersModel(options: ModelBuildOptions = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'STEEL_CANISTERS_001';
  const steelMat = getSteelMaterial();

  // Top shelf items (y = 1.80 relative to shelf unit base): idli steamer + large steel pots
  const idliPot = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.125, 0.17, 20), steelMat);
  idliPot.position.set(-0.68, 1.885, 0);
  const idliDome = new THREE.Mesh(new THREE.SphereGeometry(0.135, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), steelMat);
  idliDome.scale.set(1, 0.55, 1);
  idliDome.position.set(-0.68, 1.97, 0);
  g.add(idliPot, idliDome);

  for (const [px, py, r, h] of [
    [0.18, 1.90, 0.11, 0.20],
    [0.36, 1.94, 0.085, 0.28],
    [0.62, 1.89, 0.13, 0.18],
    [0.96, 1.91, 0.14, 0.22],
  ] as [number, number, number, number][]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.96, h, 18), steelMat);
    pot.position.set(px, py, 0);
    pot.castShadow = true;
    g.add(pot);
  }

  // Middle-top shelf (y = 1.17): row of steel dabba canisters in center column
  const dabbaCols: [number, number, number][] = [
    [-0.14, 0.075, 0.16],
    [0.0, 0.068, 0.14],
    [0.13, 0.072, 0.15],
    [0.27, 0.062, 0.13],
    [0.39, 0.078, 0.17],
  ];
  for (const [dx, r, h] of dabbaCols) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 18), steelMat);
    c.position.set(dx, 1.17 + h / 2, 0.02);
    c.castShadow = true;
    g.add(c);
  }

  // Middle-bottom shelf (y = 0.57): bowls, tumblers, and upright steel plates
  for (const [px, py, r] of [
    [0.12, 0.65, 0.085],
    [0.28, 0.64, 0.075],
    [0.44, 0.70, 0.13],
  ] as [number, number, number][]) {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.014, 20), steelMat);
    plate.rotation.x = Math.PI / 2;
    plate.position.set(px, py, -0.08);
    g.add(plate);
  }
  for (const bx of [-0.15, -0.04, 0.12, 0.68, 0.85, 0.98]) {
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.048, 0.09, 16), steelMat);
    bowl.position.set(bx, 0.615, 0.04);
    g.add(bowl);
  }
  return g;
}
