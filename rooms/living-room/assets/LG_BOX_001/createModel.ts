import * as THREE from 'three';
import { addFloorContactShadow } from '../../environment/materials/pbrMaterials.ts';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function createCardboardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#926f48'; ctx.fillRect(0, 0, 512, 512);
  // White strapping bands
  ctx.fillStyle = '#e8e4dc';
  ctx.fillRect(110, 0, 14, 512); ctx.fillRect(388, 0, 14, 512);
  // LG logo circle + text
  ctx.fillStyle = '#241c15';
  ctx.beginPath(); ctx.arc(85, 110, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#926f48'; ctx.font = 'bold 26px sans-serif'; ctx.fillText('L', 76, 119);
  ctx.fillStyle = '#241c15'; ctx.font = 'bold 40px sans-serif'; ctx.fillText('LG', 122, 124);
  ctx.font = '18px monospace'; ctx.fillText('WASHING MACHINE', 240, 108);
  ctx.strokeStyle = '#241c15'; ctx.lineWidth = 3;
  ctx.strokeRect(50, 270, 90, 90); ctx.strokeRect(160, 270, 90, 90);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLgCartonModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'lg_box';
  const mat = new THREE.MeshStandardMaterial({ map: createCardboardTexture(), roughness: 0.92, envMapIntensity: 0.15 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.96, 0.66), mat);
  box.position.set(0, 0.48, 0);
  box.castShadow = true; box.receiveShadow = true;
  g.add(box);
  addFloorContactShadow(g, 0.82, 0.8);
  return g;
}
