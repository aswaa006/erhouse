import * as THREE from 'three';

const _texCache = new Map<string, THREE.CanvasTexture>();

function cachedTex(key: string, build: () => THREE.CanvasTexture): THREE.CanvasTexture {
  let tex = _texCache.get(key);
  if (!tex) {
    tex = build();
    _texCache.set(key, tex);
  }
  return tex;
}

/** Subtle matte interior plaster texture (color + micro-bump) */
export function getPlasterTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const map = cachedTex('plaster_map', () => {
    const s = 256;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#e2c7b3';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 400; i++) {
      const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,245,235,0.08)' : 'rgba(185,150,130,0.06)';
      ctx.beginPath(); ctx.arc(x, y, 6 + (i % 12), 0, Math.PI * 2); ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 2);
    return t;
  });
  const bumpMap = cachedTex('plaster_bump', () => {
    const s = 256;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 500; i++) {
      const x = ((Math.sin(i * 21.13) * 15731.7) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 91.7) * 32145.3) % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(200,200,200,0.12)' : 'rgba(60,60,60,0.12)';
      ctx.fillRect(x, y, 3, 3);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 3);
    return t;
  });
  return { map, bumpMap };
}

/** Realistic grey-beige ceramic floor tiles with mottled stone veins and recessed grout */
export function getFloorTileTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const map = cachedTex('floor_map', () => {
    const s = 512;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#a8a28c';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 800; i++) {
      const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1 * s;
      const r = 4 + (i % 16);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(130, 124, 102, 0.22)' : (i % 3 === 1 ? 'rgba(195, 190, 168, 0.18)' : 'rgba(155, 148, 125, 0.16)');
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#6f6a5a';
    ctx.lineWidth = 6;
    ctx.strokeRect(0, 0, s, s);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(7.5, 10.6);
    t.anisotropy = 8;
    return t;
  });

  const bumpMap = cachedTex('floor_bump', () => {
    const s = 512;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#303030'; ctx.lineWidth = 8; ctx.strokeRect(0, 0, s, s);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(7.5, 10.6);
    return t;
  });

  const roughnessMap = cachedTex('floor_rough', () => {
    const s = 512;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#585858'; ctx.fillRect(0, 0, s, s); // glossy-satin tile (~0.34)
    ctx.strokeStyle = '#d8d8d8'; ctx.lineWidth = 8; ctx.strokeRect(0, 0, s, s); // matte grout
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(7.5, 10.6);
    return t;
  });

  return { map, bumpMap, roughnessMap };
}

/** Warm varnished wood grain texture for wooden door & TV stand */
export function getWoodTextures(baseHex = '#8c5b34'): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const map = cachedTex(`wood_map_${baseHex}`, () => {
    const s = 512;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 2) {
      const wave = Math.sin(x * 0.11) * 0.5 + 0.5;
      ctx.fillStyle = wave > 0.5 ? 'rgba(65, 36, 16, 0.14)' : 'rgba(185, 130, 82, 0.10)';
      ctx.fillRect(x, 0, 2, s);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
  const bumpMap = cachedTex('wood_bump', () => {
    const s = 256;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 2) {
      ctx.fillStyle = (x % 6 === 0) ? '#989898' : '#6c6c6c';
      ctx.fillRect(x, 0, 1, s);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
  return { map, bumpMap };
}

/** Pleated brown patterned curtain fabric texture */
export function getCurtainTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const map = cachedTex('curtain_map', () => {
    const s = 256;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    for (let x = 0; x < s; x++) {
      const fold = Math.sin((x / s) * Math.PI * 10);
      const shade = Math.round(98 + fold * 26);
      ctx.fillStyle = `rgb(${shade}, ${Math.round(shade * 0.72)}, ${Math.round(shade * 0.56)})`;
      ctx.fillRect(x, 0, 1, s);
    }
    // Subtle woven motif dots
    ctx.fillStyle = 'rgba(215, 185, 155, 0.14)';
    for (let y = 12; y < s; y += 24) {
      for (let x = 8; x < s; x += 24) {
        ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
  const bumpMap = cachedTex('curtain_bump', () => {
    const s = 256;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    for (let x = 0; x < s; x++) {
      const v = Math.round(128 + Math.sin((x / s) * Math.PI * 10) * 90);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, 0, 1, s);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
  return { map, bumpMap };
}

/** Soft radial contact shadow decal texture for anchoring furniture legs & boxes to the floor */
export function getContactShadowTexture(): THREE.CanvasTexture {
  return cachedTex('contact_shadow', () => {
    const s = 128;
    const c = document.createElement('canvas'); c.width = s; c.height = s;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    grad.addColorStop(0, 'rgba(20, 18, 15, 0.32)');
    grad.addColorStop(0.55, 'rgba(20, 18, 15, 0.14)');
    grad.addColorStop(1, 'rgba(20, 18, 15, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    return new THREE.CanvasTexture(c);
  });
}

export function addFloorContactShadow(group: THREE.Group, width: number, depth: number): void {
  const mat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    depthWrite: false,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), mat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = 0.002;
  plane.name = `${group.name}_contact_shadow`;
  group.add(plane);
}
