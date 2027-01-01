import * as THREE from 'three';

export function createCEILINGFAN001(options: { castShadow?: boolean; receiveShadow?: boolean } = {}): THREE.Group {
  const g = new THREE.Group();
  g.name = 'CEILING_FAN_001';

  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#231c18', THREE.SRGBColorSpace),
    roughness: 0.36,
    metalness: 0.38,
    envMapIntensity: 0.35,
  });
  const bladeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setStyle('#2b231e', THREE.SRGBColorSpace),
    roughness: 0.34,
    metalness: 0.34,
    envMapIntensity: 0.38,
  });

  // Ceiling canopy cup (origin y=0 at ceiling)
  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.062, 0.055, 18), bodyMat);
  canopy.position.y = -0.0275;

  // Downrod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.28, 12), bodyMat);
  rod.position.y = -0.17;

  // Lower canopy collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.040, 0.035, 16), bodyMat);
  collar.position.y = -0.295;

  // Rotating motor hub + 3 blades
  const rotor = new THREE.Group();
  rotor.name = 'CEILING_FAN_rotor';
  rotor.position.y = -0.34;

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.072, 24), bodyMat);
  hub.castShadow = options.castShadow ?? true;
  rotor.add(hub);

  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.012, 24), bodyMat);
  hubCap.position.y = -0.040;
  rotor.add(hubCap);

  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Group();
    arm.rotation.y = (i * Math.PI * 2) / 3;

    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.05), bodyMat);
    bracket.position.set(0.12, 0.004, 0);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.012, 0.135), bladeMat);
    blade.position.set(0.36, 0.004, 0);
    blade.rotation.x = 0.08;
    blade.castShadow = options.castShadow ?? true;
    blade.receiveShadow = options.receiveShadow ?? true;

    arm.add(bracket, blade);
    rotor.add(arm);
  }

  g.add(canopy, rod, collar, rotor);
  return g;
}
