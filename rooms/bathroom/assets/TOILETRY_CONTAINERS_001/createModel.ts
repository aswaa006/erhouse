import * as THREE from 'three';

export function createToiletryContainersModel(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'TOILETRY_CONTAINERS_001';

  // Top shelf (y = +0.26): tall yellow-label jar, clear jar with yellow lid, small blue-cap bottle
  const tallJar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 16), new THREE.MeshStandardMaterial({ color: 0xe6dca8, roughness: 0.35 }));
  tallJar.position.set(0.05, 0.37, -0.04);
  const tallLid = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.026, 16), new THREE.MeshStandardMaterial({ color: 0x8d5b3a, roughness: 0.4 }));
  tallLid.position.set(0.05, 0.49, -0.04);

  const clearJar = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0xdbe2e6, roughness: 0.25, transparent: true, opacity: 0.78 }));
  clearJar.position.set(-0.04, 0.33, -0.06);
  const yellowLid = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.022, 16), new THREE.MeshStandardMaterial({ color: 0xe6c835, roughness: 0.35 }));
  yellowLid.position.set(-0.04, 0.41, -0.06);

  const smallBlue = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.026), new THREE.MeshStandardMaterial({ color: 0xf4f4f6, roughness: 0.3 }));
  smallBlue.position.set(-0.11, 0.315, -0.07);
  const blueCap = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.025, 10), new THREE.MeshStandardMaterial({ color: 0x2048a8, roughness: 0.35 }));
  blueCap.position.set(-0.11, 0.382, -0.07);

  // Bottom shelf (y = -0.26): white Pantene-style shampoo bottle, green mug, dark bottle, soap dish
  const shampoo = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.17, 0.038), new THREE.MeshStandardMaterial({ color: 0xf5f2eb, roughness: 0.3 }));
  shampoo.position.set(0.07, -0.175, 0.04);
  const shampooBand = new THREE.Mesh(new THREE.BoxGeometry(0.057, 0.05, 0.040), new THREE.MeshStandardMaterial({ color: 0x9b3668, roughness: 0.35 }));
  shampooBand.position.set(0.07, -0.175, 0.04);

  const greenMug = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.075, 14), new THREE.MeshStandardMaterial({ color: 0x2ca048, roughness: 0.35 }));
  greenMug.position.set(-0.04, -0.22, -0.05);

  const darkBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.085, 12), new THREE.MeshStandardMaterial({ color: 0x2e2524, roughness: 0.3 }));
  darkBottle.position.set(0.01, -0.215, -0.04);

  const soapDish = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.016, 0.055), new THREE.MeshStandardMaterial({ color: 0x67c4b8, roughness: 0.35 }));
  soapDish.position.set(0.03, -0.25, 0.01);

  g.add(tallJar, tallLid, clearJar, yellowLid, smallBlue, blueCap, shampoo, shampooBand, greenMug, darkBottle, soapDish);
  return g;
}
