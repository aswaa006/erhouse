import * as THREE from 'three';
export type ModelOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

function createStripedSheetTexture(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const w = 512, h = 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  const stripes = [
    ['#e6e2da', 18], ['#1e6e48', 26], ['#d42f78', 22], ['#f0ece4', 14],
    ['#1d4996', 24], ['#8c5438', 18], ['#e8588c', 22], ['#198254', 24],
    ['#f0ece4', 16], ['#2456a8', 22], ['#c92a6a', 26], ['#7c4a32', 18],
  ];
  let y = 0, idx = 0;
  while (y < h) {
    const [col, bh] = stripes[idx % stripes.length];
    ctx.fillStyle = col;
    ctx.fillRect(0, y, w, bh);
    y += bh; idx++;
  }
  const b = document.createElement('canvas'); b.width = 256; b.height = 256;
  const bCtx = b.getContext('2d')!; bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 18; i++) {
    bCtx.fillStyle = i % 2 === 0 ? 'rgba(200,200,200,0.25)' : 'rgba(60,60,60,0.25)';
    bCtx.fillRect(0, i * 14, 256, 6);
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

export function createBedsheetModel(options: ModelOptions = {}): THREE.Group {
  const g = new THREE.Group(); g.name = 'BEDSHEET_001';
  const { map, bumpMap } = createStripedSheetTexture();
  const mat = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 0.004, roughness: 0.86, envMapIntensity: 0.18 });

  // Sculpted draped sheet with subtle fabric wrinkles over mattress + side overhangs
  const geom = new THREE.BoxGeometry(0.96, 0.11, 1.80, 20, 4, 28);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
    if (py > 0.03) {
      const wrinkle = Math.sin(pz * 14 + px * 5) * 0.005 + Math.cos(pz * 24) * 0.003;
      pos.setY(i, py + wrinkle);
    }
  }
  geom.computeVertexNormals();
  const sheet = new THREE.Mesh(geom, mat);
  sheet.position.set(0, -0.02, 0.02);
  sheet.castShadow = true; sheet.receiveShadow = true;
  g.add(sheet);
  return g;
}
