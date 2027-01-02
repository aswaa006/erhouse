import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createCombinedHouseScene } from "/house/scene/house-assembly.ts";
import { SPATIAL_LAYOUT } from "/project/scene/spatial-layout.ts";
import { CharacterController } from "/runtime/character-controller/characterController.ts";
import { InteractiveDoorManager } from "/runtime/doors/doorSystem.ts";

const loadingOverlay = document.getElementById("loading-overlay") as HTMLDivElement;
const errorBox = document.getElementById("error-box") as HTMLDivElement;
const playBtn = document.getElementById("play-btn") as HTMLButtonElement;
const camBtn = document.getElementById("cam-btn") as HTMLButtonElement;
const completeBtn = document.getElementById("complete-btn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLDivElement;
const doorPromptEl = document.getElementById("door-prompt") as HTMLDivElement;

try {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.88;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  document.body.appendChild(renderer.domElement);

  const { scene, architecture, assets } = createCombinedHouseScene(renderer);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.05, 80);
  camera.position.set(1.5, 2.2, 4.0);

  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enableDamping = true;
  orbit.enabled = false;

  const character = assets.getObjectByName("CHARACTER_001") as THREE.Group | undefined;
  const controller = character
    ? new CharacterController({
        character,
        camera,
        collidableRoots: [architecture, assets],
        spatialPlacements: SPATIAL_LAYOUT.placements,
        roomBounds: SPATIAL_LAYOUT.roomBounds,
        onStateChange: (info) => {
          camBtn.textContent = info.mode === "first-person" ? "1st Person (V)" : "3rd Person (V)";
          statusEl.textContent = `${info.anim} · ${info.mode} · WASD/E/V`;
        },
      })
    : null;

  const doorManager = new InteractiveDoorManager(scene);
  if (controller) {
    for (const d of doorManager.doors) {
      controller.doorOpenState[d.id] = d.isPassable;
    }
  }

  window.addEventListener("keydown", (e) => {
    controller?.onKeyDown(e.code);
    if (e.code === "KeyE" && controller) {
      const nearest = doorManager.findNearestDoor(controller.character.position);
      if (nearest) {
        nearest.toggle();
        controller.doorOpenState[nearest.id] = nearest.isPassable;
      }
    }
  });
  window.addEventListener("keyup", (e) => controller?.onKeyUp(e.code));
  window.addEventListener("mousemove", (e) => {
    if (document.pointerLockElement === renderer.domElement) {
      controller?.onMouseMove(e.movementX, e.movementY);
    }
  });
  renderer.domElement.addEventListener("wheel", (e) => controller?.onWheel(e.deltaY), {
    passive: true,
  });
  document.addEventListener("pointerlockchange", () => {
    playBtn.classList.toggle("active", document.pointerLockElement === renderer.domElement);
  });

  let completeView = false;
  playBtn.addEventListener("click", () => {
    if (completeView) {
      completeView = false;
      orbit.enabled = false;
      completeBtn.classList.remove("active");
    }
    if (document.pointerLockElement === renderer.domElement) {
      document.exitPointerLock();
    } else {
      renderer.domElement.requestPointerLock();
    }
  });

  camBtn.addEventListener("click", () => {
    if (!controller) return;
    controller.setMode(controller.mode === "third-person" ? "first-person" : "third-person");
  });

  completeBtn.addEventListener("click", () => {
    completeView = !completeView;
    completeBtn.classList.toggle("active", completeView);
    orbit.enabled = completeView;
    if (completeView) {
      if (document.pointerLockElement) document.exitPointerLock();
      camera.position.set(-1.5, 11.5, 6.5);
      orbit.target.set(-1.5, 0.8, -1.8);
      orbit.update();
    }
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    doorManager.update(dt);
    scene.traverse((obj) => {
      if (obj.name === "CEILING_FAN_rotor") obj.rotation.y += dt * 4.5;
    });
    if (completeView) {
      orbit.update();
      doorPromptEl.style.display = "none";
    } else {
      controller?.update(dt);
      if (controller) {
        const nearest = doorManager.findNearestDoor(controller.character.position);
        if (nearest) {
          const action = nearest.state === "LOCKED" ? "Locked" : nearest.isOpen ? "Close" : "Open";
          doorPromptEl.innerHTML = nearest.state === "LOCKED"
            ? `<b>${nearest.label}</b> (Locked)`
            : `Press <b>E</b> — ${action} <b>${nearest.label}</b>`;
          doorPromptEl.style.display = "block";
        } else {
          doorPromptEl.style.display = "none";
        }
      }
    }
    renderer.render(scene, camera);
  }
  animate();
  loadingOverlay.style.display = "none";
} catch (err) {
  errorBox.style.display = "block";
  errorBox.textContent = err instanceof Error ? err.message : "Failed to initialize 3D scene.";
}
