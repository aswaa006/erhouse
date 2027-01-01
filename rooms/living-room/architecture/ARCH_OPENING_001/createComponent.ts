import * as THREE from 'three';
export type ArchitectureBuildOptions = { wireframe?: boolean; castShadow?: boolean; receiveShadow?: boolean };

export function createARCHOPENING001(options: ArchitectureBuildOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.name = 'ARCH_OPENING_001';
  const trimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#5b8559', THREE.SRGBColorSpace),
    roughness: 0.48,
    envMapIntensity: 0.25,
    wireframe: options.wireframe ?? false,
  });
  const hallMat = new THREE.MeshStandardMaterial({ color: 0xe6dac5, roughness: 0.88, envMapIntensity: 0.18 });

  // Green vertical arch jambs (left jamb attached to WALL_WEST_001 at local x = -0.94)
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.70, 0.18), trimMat);
  jambL.position.set(-0.94, 0.85, 0);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.70, 0.18), trimMat);
  jambR.position.set(0.48, 0.85, 0);

  // Green curved top arch trim matching expanded WALL_SOUTH_001 cutout
  const archShape = new THREE.Shape();
  archShape.moveTo(-0.96, 1.68);
  archShape.quadraticCurveTo(-0.63, 2.05, -0.23, 2.19);
  archShape.quadraticCurveTo(0.17, 2.05, 0.50, 1.68);
  archShape.lineTo(0.46, 1.68);
  archShape.quadraticCurveTo(0.15, 2.01, -0.23, 2.145);
  archShape.quadraticCurveTo(-0.61, 2.01, -0.92, 1.68);
  archShape.closePath();

  const archGeom = new THREE.ExtrudeGeometry(archShape, { depth: 0.18, bevelEnabled: false, curveSegments: 24 });
  archGeom.translate(0, 0, -0.09);
  const archCrown = new THREE.Mesh(archGeom, trimMat);

  // Inner hallway alcove aligned flush with UTILITY_WALL_NORTH_001 (z = -3.70 -> local z = -1.28)
  const backWallMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setStyle('#edd6d8', THREE.SRGBColorSpace), roughness: 0.88, envMapIntensity: 0.18 });
  const hallBack = new THREE.Mesh(new THREE.BoxGeometry(1.58, 2.95, 0.14), backWallMat);
  hallBack.position.set(-0.20, 1.475, -1.28);

  // Speckled terrazzo floor matching bedroom & L-shaped utility corridor
  const tc = document.createElement('canvas');
  tc.width = 256; tc.height = 256;
  const tctx = tc.getContext('2d')!;
  tctx.fillStyle = '#97927e';
  tctx.fillRect(0, 0, 256, 256);
  const pal = ['#676254', '#c5c0ae', '#464338', '#b0a790', '#7e7866'];
  let seed = 31;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 1400; i++) {
    tctx.fillStyle = pal[Math.floor(rand() * pal.length)];
    const s = 1 + rand() * 3.2;
    tctx.fillRect(rand() * 256, rand() * 256, s, s * (0.6 + rand() * 0.7));
  }
  const terTex = new THREE.CanvasTexture(tc);
  terTex.colorSpace = THREE.SRGBColorSpace;
  terTex.wrapS = terTex.wrapT = THREE.RepeatWrapping;
  terTex.repeat.set(1.6, 1.3);

  const hallFloor = new THREE.Mesh(
    new THREE.BoxGeometry(1.82, 0.08, 1.45),
    new THREE.MeshStandardMaterial({ map: terTex, roughness: 0.56, metalness: 0.04, envMapIntensity: 0.28 })
  );
  hallFloor.position.set(-0.11, -0.042, -0.605);
  hallFloor.receiveShadow = true;

  group.add(jambL, jambR, archCrown, hallBack, hallFloor);
  return group;
}
