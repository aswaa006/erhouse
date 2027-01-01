import * as THREE from 'three';
import { getWoodTextures } from '../../environment/materials/pbrMaterials.ts';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createDOORWOOD001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'DOOR_WOOD_001';
  const { map: wMap, bumpMap: wBump } = getWoodTextures('#9c6b43');
  const { map: tMap } = getWoodTextures('#7a4e2c');
  const woodMat = new THREE.MeshPhysicalMaterial({ map: wMap, bumpMap: wBump, bumpScale: 0.003, roughness: 0.42, clearcoat: 0.28, clearcoatRoughness: 0.30, envMapIntensity: 0.35 });
  const trimMat = new THREE.MeshPhysicalMaterial({ map: tMap, bumpMap: wBump, bumpScale: 0.003, roughness: 0.46, clearcoat: 0.24, clearcoatRoughness: 0.32, envMapIntensity: 0.35 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xc2c6cc, metalness: 0.88, roughness: 0.22 });

  const W = 1.04;
  const H = 2.22;
  const hinge = new THREE.Group();
  hinge.name = 'DOOR_WOOD_001_hinge';
  hinge.position.set(-0.02, 0, W / 2);
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.05, H, W), woodMat);
  leaf.position.set(0, H / 2, -W / 2);
  leaf.castShadow = true; leaf.receiveShadow = true;
  hinge.add(leaf);

  for (const py of [0.48, 1.68]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.68, 0.72), trimMat);
    panel.position.set(-0.005, py, -W / 2);
    hinge.add(panel);
  }
  const diamond = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.24), trimMat);
  diamond.rotation.x = Math.PI / 4;
  diamond.position.set(-0.005, 1.08, -W / 2);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.14), metalMat);
  handle.position.set(-0.045, 1.04, -W / 2 - 0.40);
  hinge.add(diamond, handle);
  group.add(hinge);
  return group;
}
