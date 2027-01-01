import * as THREE from 'three';

export function createGeyserModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'GEYSER_001';

  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f5f7, roughness: 0.32, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xd0d4da, roughness: 0.38, metalness: 0.15 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x2a6699, roughness: 0.35, metalness: 0.2 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xc8cdd4, roughness: 0.2, metalness: 0.9 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb4, roughness: 0.55, metalness: 0.1 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.7 });

  // Rounded vertical cylindrical-capsule body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.38, 20), whiteMat);
  body.castShadow = true;
  const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), whiteMat);
  topCap.position.y = 0.19;
  const botCap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), whiteMat);
  botCap.position.y = -0.19;

  // Front contoured cover + control dial & indicator LED
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.025), trimMat);
  panel.position.set(0, -0.04, 0.132);
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.015), accentMat);
  badge.position.set(0, 0.08, 0.136);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.018, 16), whiteMat);
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0, -0.06, 0.146);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), new THREE.MeshStandardMaterial({ color: 0xff3b30, emissive: 0xff2200, emissiveIntensity: 0.9 }));
  led.position.set(0.035, -0.01, 0.146);

  // Wall mounting bracket
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.03), trimMat);
  bracket.position.set(0, 0.02, -0.145);

  // Inlet/outlet nipples + curved braided hoses
  for (const sx of [-0.045, 0.045]) {
    const nip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 10), chromeMat);
    nip.position.set(sx, -0.24, 0.02);
    g.add(nip);
  }
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.045, -0.26, 0.02),
    new THREE.Vector3(-0.07, -0.40, 0.05),
    new THREE.Vector3(-0.03, -0.52, -0.02),
    new THREE.Vector3(-0.06, -0.56, -0.11),
  ]);
  const hose1 = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 16, 0.009, 8, false), pipeMat);
  const hoseCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.045, -0.26, 0.02),
    new THREE.Vector3(0.06, -0.42, 0.04),
    new THREE.Vector3(-0.02, -0.54, -0.04),
    new THREE.Vector3(0.02, -0.55, -0.11),
  ]);
  const hose2 = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve2, 16, 0.009, 8, false), pipeMat);

  // Power cord looping left to wall socket
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.09, -0.22, -0.03),
    new THREE.Vector3(-0.18, -0.34, -0.02),
    new THREE.Vector3(-0.26, -0.24, -0.09),
    new THREE.Vector3(-0.28, -0.14, -0.12),
  ]);
  const cord = new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 14, 0.005, 6, false), wireMat);

  g.add(body, topCap, botCap, panel, badge, dial, led, bracket, hose1, hose2, cord);
  return g;
}
