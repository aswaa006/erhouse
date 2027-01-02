import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { stripTypeScriptTypes } from 'node:module';

const REPO_ROOT = path.resolve(import.meta.dirname, '../..');
const WORKSPACES_ROOT = path.join(REPO_ROOT, 'workspaces');
const RUNTIME_DIR = path.resolve(import.meta.dirname, '..');
const SLUG_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;

function getArg(flag, fallback) {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback;
}

const ACTIVE_OWNER = getArg('--owner', process.env.A3JS_OWNER || process.env.IMG2_OWNER || 'aswaa006');
const ACTIVE_PROJECT = getArg('--project', process.env.A3JS_PROJECT || process.env.IMG2_PROJECT || 'erhouse');
if (!SLUG_RE.test(ACTIVE_OWNER) || !SLUG_RE.test(ACTIVE_PROJECT)) {
  throw new Error(`Invalid workspace/project identifier: ${ACTIVE_OWNER}/${ACTIVE_PROJECT}`);
}

const HOUSE_DIR = REPO_ROOT;
const PROJECT_DIR = fs.existsSync(path.join(HOUSE_DIR, 'rooms', 'living-room'))
  ? path.join(HOUSE_DIR, 'rooms', 'living-room')
  : HOUSE_DIR;
const BEDROOM_DIR = path.join(HOUSE_DIR, 'rooms', 'bedroom');
const KITCHEN_DIR = path.join(HOUSE_DIR, 'rooms', 'kitchen');
const NEXT_ROOM_DIR = path.join(HOUSE_DIR, 'rooms', 'next-room');
const UTILITY_DIR = path.join(HOUSE_DIR, 'rooms', 'utility-room');
const BATHROOM_DIR = path.join(HOUSE_DIR, 'rooms', 'bathroom');
const TOILET_DIR = path.join(HOUSE_DIR, 'rooms', 'toilet');
const THREE_ROOT = path.join(REPO_ROOT, 'node_modules', 'three');
const PORT = Number(process.env.PORT || 4173);

function safeJoin(rootDir, relPath) {
  const resolvedRoot = path.resolve(rootDir);
  const candidate = path.resolve(resolvedRoot, relPath);
  if (candidate !== resolvedRoot && !candidate.startsWith(resolvedRoot + path.sep)) return null;
  return candidate;
}

const VIEWER_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>img2threejs — Interactive GTA-Style Room & Character</title>
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #141418; font-family: system-ui, -apple-system, sans-serif; color: #f4f4f5; }
    #hud {
      position: fixed; top: 12px; left: 12px; z-index: 10;
      background: rgba(18, 18, 24, 0.84); backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.12); border-radius: 10px;
      padding: 10px 12px; width: 295px; font-size: 12px; line-height: 1.4;
    }
    h1 { margin: 0 0 6px; font-size: 13px; font-weight: 600; color: #fff; }
    .row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
    button {
      background: #27272f; color: #e4e4e7; border: 1px solid #3f3f46; border-radius: 6px;
      padding: 4px 8px; font-size: 11px; cursor: pointer;
    }
    button:hover { background: #3b3b47; }
    button.active { background: #2563eb; border-color: #3b82f6; color: #fff; }
    .pill { display: inline-block; padding: 2px 6px; border-radius: 4px; background: #1e293b; color: #38bdf8; font-weight: 600; font-size: 11px; }
    .muted { color: #a1a1aa; font-size: 11px; }
    #inspector { margin-top: 6px; padding-top: 6px; border-top: 1px solid rgba(255,255,255,0.12); }
    code { background: rgba(255,255,255,0.08); padding: 1px 4px; border-radius: 4px; font-size: 10px; word-break: break-all; }
  </style>
  <script type="importmap">
  {
    "imports": {
      "three": "/three/build/three.module.js",
      "three/examples/jsm/": "/three/examples/jsm/"
    }
  }
  </script>
</head>
<body>
  <div id="door-prompt" style="display:none;position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:12;background:rgba(18,18,24,0.88);border:1px solid rgba(255,255,255,0.22);border-radius:8px;padding:6px 14px;font-size:12px;color:#fff;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,0.4);"></div>
  <div id="hud">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
      <h1 style="margin:0;">ROOM_001 — Playable Character</h1>
      <button id="toggle-hud" title="Toggle HUD (H)">Hide (H)</button>
    </div>
    <div id="hud-body">
    <div class="row">
      <button id="btn-play" class="active">Disable Play / Unlock</button>
      <button id="btn-cam-mode">3rd Person (V)</button>
      <button id="btn-complete-view">Complete View</button>
      <button id="btn-arrange">Edit Objects</button>
    </div>
    <div class="row" style="margin-bottom:4px;">
      <button id="btn-scene">Scene &amp; Controls</button>
      <button id="btn-catalog">Catalog</button>
    </div>
    <div id="scene-panel" style="display:none;margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.12);">
      <div style="margin-bottom:6px;">
        Camera: <span id="status-mode" class="pill">third-person</span>
        Anim: <span id="status-anim" class="pill">idle</span>
      </div>
      <div class="muted" style="margin-bottom:6px;">
        <b>WASD</b> Move · <b>Shift</b> Run · <b>Space</b> Jump · <b>Mouse</b> Look · <b>Scroll</b> Zoom · <b>V</b> View · <b>E</b> Door · <b>H</b> HUD · <b>Esc</b> Release
      </div>
      <div class="row" style="margin-bottom:0;">
        <button id="toggle-ceiling">Hide Ceiling</button>
        <button id="toggle-door">Close Door (E)</button>
      </div>
    </div>
    <div id="catalog-panel" style="display:none;margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.12);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;">
        <span class="muted"><b>Built Assets Catalog</b> (<span id="catalog-count">0</span>)</span>
        <select id="catalog-cat" style="background:#27272f;color:#e4e4e7;border:1px solid #3f3f46;border-radius:4px;font-size:11px;padding:2px 4px;"></select>
      </div>
      <div id="catalog-list" style="max-height:170px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;"></div>
    </div>
    <div id="inspector" style="display:none;">
      <div class="muted">Click any component in Inspector mode to view its module path.</div>
    </div>
    <div id="arrange-bar" style="display:none;margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.12);">
      <div class="muted" id="arrange-status" style="margin-bottom:5px;">Click any object to move (Shift+drag=height), rotate, or delete</div>
      <div class="row" style="margin-bottom:4px;align-items:center;">
        <label class="muted">X° <input id="rot-x-input" type="number" step="1" value="0" style="width:46px;background:#27272f;color:#fff;border:1px solid #3f3f46;border-radius:4px;padding:2px 4px;font-size:11px;" /></label>
        <label class="muted">Y° <input id="rot-y-input" type="number" step="1" value="0" style="width:46px;background:#27272f;color:#fff;border:1px solid #3f3f46;border-radius:4px;padding:2px 4px;font-size:11px;" /></label>
        <label class="muted">Z° <input id="rot-z-input" type="number" step="1" value="0" style="width:46px;background:#27272f;color:#fff;border:1px solid #3f3f46;border-radius:4px;padding:2px 4px;font-size:11px;" /></label>
        <label class="muted">Y m <input id="pos-y-input" type="number" step="0.05" min="0" value="0" style="width:50px;background:#27272f;color:#fff;border:1px solid #3f3f46;border-radius:4px;padding:2px 4px;font-size:11px;" /></label>
      </div>
      <div class="row" style="margin-bottom:4px;">
        <button id="arrange-x-left">Left</button>
        <button id="arrange-x-right">Right</button>
        <button id="arrange-z-fwd">Fwd</button>
        <button id="arrange-z-back">Back</button>
        <button id="arrange-y-up">Up (U)</button>
        <button id="arrange-y-down">Down (J)</button>
      </div>
      <div class="row" style="margin-bottom:4px;">
        <button id="arrange-scale-down">Size -10%</button>
        <button id="arrange-scale-up">Size +10%</button>
      </div>
      <div class="row" style="margin-bottom:0;">
        <button id="arrange-undo">Undo (Ctrl+Z)</button>
        <button id="arrange-redo">Redo (Ctrl+Y)</button>
        <button id="arrange-delete" style="background:#7f1d1d;border-color:#991b1b;">Delete</button>
        <button id="arrange-save" class="active">Save Layout</button>
        <button id="arrange-reset">Reset</button>
      </div>
    </div>
    </div>
  </div>

  <script type="module">
    import * as THREE from 'three';
    import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
    import { createCombinedHouseScene, bedroomLocalToWorld } from '/house/scene/house-assembly.ts';
    import { CAMERA_CONFIG } from '/project/scene/camera-config.ts';
    import { CAMERA_CONFIG as BEDROOM_CAMS } from '/bedroom/scene/camera-config.ts';
    import { ASSET_REGISTRY } from '/project/scene/asset-registry.ts';
    import { SPATIAL_LAYOUT } from '/project/scene/spatial-layout.ts';
    import { CharacterController } from '/runtime/character-controller/characterController.ts';

    const renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.appendChild(renderer.domElement);

    const { scene, architecture, assets, bedroomGroup, bedroomPlacements, kitchenGroup, kitchenPlacements, nextRoomGroup, nextRoomPlacements, utilityGroup, utilityPlacements, bathroomGroup, bathroomPlacements, toiletGroup, toiletPlacements } = createCombinedHouseScene(renderer);
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 60);

    const character = assets.getObjectByName('CHARACTER_001');
    const collidableRoots = [architecture, bedroomGroup, kitchenGroup, nextRoomGroup, utilityGroup, bathroomGroup, toiletGroup, ...assets.children.filter((c) => c.name !== 'CHARACTER_001')];

    const statusModeEl = document.getElementById('status-mode');
    const statusAnimEl = document.getElementById('status-anim');
    const btnCamMode = document.getElementById('btn-cam-mode');
    const btnPlay = document.getElementById('btn-play');
    const inspectorEl = document.getElementById('inspector');

    const controller = new CharacterController({
      character,
      camera,
      collidableRoots,
      spatialPlacements: [...SPATIAL_LAYOUT.placements, ...bedroomPlacements, ...kitchenPlacements, ...nextRoomPlacements, ...utilityPlacements, ...bathroomPlacements, ...toiletPlacements],
      roomBounds: SPATIAL_LAYOUT.roomBounds,
      onStateChange: ({ mode, anim }) => {
        statusModeEl.textContent = mode;
        statusAnimEl.textContent = anim;
        btnCamMode.textContent = mode === 'third-person' ? '3rd Person (V)' : '1st Person (V)';
      },
    });

    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enabled = false;
    orbit.enableDamping = true;

    const btnArrange = document.getElementById('btn-arrange');
    const btnCompleteView = document.getElementById('btn-complete-view');
    const arrangeBar = document.getElementById('arrange-bar');
    const arrangeStatus = document.getElementById('arrange-status');

    let playMode = true;
    let completeView = false;
    let arrangeMode = false;

    function setCompleteView(enabled) {
      completeView = enabled;
      playMode = !enabled;
      controller.enabled = !enabled;
      orbit.enabled = enabled;
      btnCompleteView.classList.toggle('active', enabled);
      btnCompleteView.textContent = enabled ? 'Person View' : 'Complete View';
      btnPlay.classList.toggle('active', playMode);
      btnPlay.textContent = playMode ? 'Disable Play / Unlock' : 'Play / Lock Mouse';
      if (ceilingObj) ceilingObj.visible = enabled ? false : ceilingVisible;
      if (bedCeilingObj) bedCeilingObj.visible = enabled ? false : ceilingVisible;
      if (kitCeilingObj) kitCeilingObj.visible = enabled ? false : ceilingVisible;
      if (nextCeilingObj) nextCeilingObj.visible = enabled ? false : ceilingVisible;
      if (utilCeilingObj) utilCeilingObj.visible = enabled ? false : ceilingVisible;
      if (bathCeilingObj) bathCeilingObj.visible = enabled ? false : ceilingVisible;
      if (toiletCeilingObj) toiletCeilingObj.visible = enabled ? false : ceilingVisible;
      if (enabled) {
        if (document.pointerLockElement) document.exitPointerLock();
        camera.fov = 58;
        camera.position.set(-1.5, 7.6, 2.8);
        orbit.target.set(-1.5, 0.4, -2.0);
        camera.updateProjectionMatrix();
        orbit.update();
      } else {
        camera.fov = 58;
        camera.updateProjectionMatrix();
        controller.setMode(controller.mode);
      }
    }

    function setArrangeMode(active) {
      arrangeMode = active;
      btnArrange.classList.toggle('active', active);
      arrangeBar.style.display = active ? 'block' : 'none';
      if (!active && selectedHelper) {
        scene.remove(selectedHelper);
        selectedHelper = null;
      }
    }

    btnPlay.addEventListener('click', () => {
      if (completeView) setCompleteView(false);
      if (document.pointerLockElement === renderer.domElement) {
        document.exitPointerLock();
        btnPlay.textContent = 'Play / Lock Mouse';
        btnPlay.classList.remove('active');
      } else {
        controller.enabled = true;
        playMode = true;
        btnPlay.textContent = 'Disable Play / Unlock';
        btnPlay.classList.add('active');
        renderer.domElement.requestPointerLock?.();
      }
    });

    btnCamMode.addEventListener('click', () => {
      if (completeView) setCompleteView(false);
      controller.setMode(controller.mode === 'third-person' ? 'first-person' : 'third-person');
    });

    btnCompleteView.addEventListener('click', () => setCompleteView(!completeView));
    btnArrange.addEventListener('click', () => setArrangeMode(!arrangeMode));

    const ceilingObj = architecture.getObjectByName('CEILING_001');
    const bedCeilingObj = bedroomGroup.getObjectByName('BED_CEILING_001');
    const kitCeilingObj = kitchenGroup.getObjectByName('KITCHEN_CEILING_001');
    const nextCeilingObj = nextRoomGroup.getObjectByName('NEXT_CEILING_001');
    const utilCeilingObj = utilityGroup.getObjectByName('UTILITY_CEILING_001');
    const bathCeilingObj = bathroomGroup.getObjectByName('BATH_CEILING_001');
    const toiletCeilingObj = toiletGroup.getObjectByName('TOILET_CEILING_001');
    let ceilingVisible = true;
    document.getElementById('toggle-ceiling').addEventListener('click', (e) => {
      ceilingVisible = !ceilingVisible;
      if (ceilingObj) ceilingObj.visible = ceilingVisible;
      if (bedCeilingObj) bedCeilingObj.visible = ceilingVisible;
      if (kitCeilingObj) kitCeilingObj.visible = ceilingVisible;
      if (nextCeilingObj) nextCeilingObj.visible = ceilingVisible;
      if (utilCeilingObj) utilCeilingObj.visible = ceilingVisible;
      if (bathCeilingObj) bathCeilingObj.visible = ceilingVisible;
      if (toiletCeilingObj) toiletCeilingObj.visible = ceilingVisible;
      e.target.textContent = ceilingVisible ? 'Hide Ceiling' : 'Show Ceiling';
    });

    const interactiveDoors = [
      { id: 'BED_DOOR_001', label: 'Bedroom Door', hinge: bedroomGroup.getObjectByName('BED_DOOR_001_hinge'), open: true, openAngle: 1.42, closedAngle: 0 },
      { id: 'DOOR_GREEN_001', label: 'Computer Room Door', hinge: architecture.getObjectByName('DOOR_GREEN_001_hinge'), open: true, openAngle: 1.42, closedAngle: 0 },
      { id: 'KITCHEN_DOOR_001_L', label: 'Kitchen Door', hinge: kitchenGroup.getObjectByName('KITCHEN_DOOR_001_hinge_l'), open: true, openAngle: 0.06, closedAngle: Math.PI / 2 },
      { id: 'KITCHEN_DOOR_001_R', label: 'Kitchen Door', hinge: kitchenGroup.getObjectByName('KITCHEN_DOOR_001_hinge_r'), open: true, openAngle: -0.06, closedAngle: -Math.PI / 2 },
      { id: 'DOOR_WOOD_001', label: 'Wooden Door', hinge: architecture.getObjectByName('DOOR_WOOD_001_hinge'), open: false, openAngle: 1.42, closedAngle: 0 },
      { id: 'UTILITY_DOOR_001', label: 'Bathroom Door 1', hinge: utilityGroup.getObjectByName('UTILITY_DOOR_001')?.getObjectByName('UTILITY_DOOR_hinge'), open: false, openAngle: 1.42, closedAngle: 0 },
      { id: 'UTILITY_DOOR_002', label: 'Bathroom Door 2', hinge: utilityGroup.getObjectByName('UTILITY_DOOR_002')?.getObjectByName('UTILITY_DOOR_hinge'), open: false, openAngle: 1.42, closedAngle: 0 },
    ].filter((d) => d.hinge);

    const doorPromptEl = document.getElementById('door-prompt');
    const toggleDoorBtn = document.getElementById('toggle-door');
    let hoveredDoor = null;

    function toggleDoor(targetDoor) {
      const door = targetDoor || hoveredDoor || interactiveDoors[0];
      if (!door) return;
      door.open = !door.open;
      if (door.id.startsWith('KITCHEN_DOOR_001')) {
        for (const kd of interactiveDoors) {
          if (kd.id.startsWith('KITCHEN_DOOR_001')) kd.open = door.open;
        }
        controller.doorOpenState.KITCHEN_DOOR_001 = door.open;
      } else {
        controller.doorOpenState[door.id] = door.open;
      }
      if (door.id === 'BED_DOOR_001') {
        toggleDoorBtn.textContent = door.open ? 'Close Door (E)' : 'Open Door (E)';
      }
      updateDoorPrompt();
    }
    toggleDoorBtn.addEventListener('click', () => toggleDoor(interactiveDoors[0]));

    function updateDoorPrompt() {
      if (!hoveredDoor) {
        doorPromptEl.style.display = 'none';
        if (!arrangeMode) renderer.domElement.style.cursor = 'default';
        return;
      }
      const action = hoveredDoor.open ? 'Close' : 'Open';
      doorPromptEl.innerHTML = \`Press <b>E</b> — \${action} <b>\${hoveredDoor.label}</b>\`;
      doorPromptEl.style.display = 'block';
      if (!arrangeMode) renderer.domElement.style.cursor = 'default';
    }

    function updateHoveredDoor(clientX, clientY) {
      if (document.pointerLockElement === renderer.domElement) {
        pointer.set(0, 0);
      } else {
        pointer.x = (clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(clientY / window.innerHeight) * 2 + 1;
      }
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveDoors.map((d) => d.hinge), true);
      let found = null;
      if (hits.length > 0 && hits[0].distance <= 5.5) {
        let obj = hits[0].object;
        while (obj && !interactiveDoors.some((d) => d.hinge === obj)) obj = obj.parent;
        found = interactiveDoors.find((d) => d.hinge === obj) || null;
      }
      if (found !== hoveredDoor) {
        hoveredDoor = found;
        updateDoorPrompt();
      }
    }

    const hudBody = document.getElementById('hud-body');
    const toggleHudBtn = document.getElementById('toggle-hud');
    let hudExpanded = true;
    function toggleHud() {
      hudExpanded = !hudExpanded;
      hudBody.style.display = hudExpanded ? 'block' : 'none';
      toggleHudBtn.textContent = hudExpanded ? 'Hide (H)' : 'Show (H)';
    }
    toggleHudBtn.addEventListener('click', toggleHud);

    // Universal object editing (move, rotate X/Y/Z, delete) for all room & bedroom components
    const movableIds = new Set(['CHAIR_PLASTIC_001', 'CHAIR_PLASTIC_002', 'COFFEE_TABLE_001', 'LAPTOP_TABLE_001']);
    const kitchenAssetsGroup = kitchenGroup.getObjectByName('KITCHEN_001_ASSETS') || kitchenGroup.children[1];
    const nextRoomAssetsGroup = nextRoomGroup.getObjectByName('NEXT_ROOM_001_ASSETS') || nextRoomGroup.children[1];
    const utilityAssetsGroup = utilityGroup.getObjectByName('UTILITY_ROOM_001_ASSETS') || utilityGroup.children[1];
    const bathroomAssetsGroup = bathroomGroup.getObjectByName('BATHROOM_001_ASSETS') || bathroomGroup.children[1];
    const toiletAssetsGroup = toiletGroup.getObjectByName('TOILET_ROOM_001_ASSETS') || toiletGroup.children[1];
    const bedroomAssetsGroup = bedroomGroup.getObjectByName('BEDROOM_001_ASSETS') || bedroomGroup.children[1];
    const initialFurniture = {};
    for (const id of movableIds) {
      const m = assets.getObjectByName(id);
      if (m) initialFurniture[id] = { x: m.position.x, y: m.position.y, z: m.position.z, ry: m.rotation.y };
    }
    let arrangedItem = assets.getObjectByName('CHAIR_PLASTIC_001') || null;
    let draggingItem = false;
    let dragStartY = 0;
    let dragStartClientY = 0;
    let dragStartTransform = null;
    const undoStack = [];
    const redoStack = [];
    const deletedIds = new Set();
    const modifiedIds = new Set();
    const addedMeta = new Map();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const dragOffset = new THREE.Vector3();
    const dragPoint = new THREE.Vector3();

    function snapTransform(obj) {
      return {
        px: obj.position.x, py: obj.position.y, pz: obj.position.z,
        rx: obj.rotation.x, ry: obj.rotation.y, rz: obj.rotation.z,
        sx: obj.scale.x, sy: obj.scale.y, sz: obj.scale.z,
      };
    }

    const tempBox = new THREE.Box3();
    const tempSize = new THREE.Vector3();
    const tempWorldPos = new THREE.Vector3();
    function registerObstacleForObject(obj) {
      if (!obj || !obj.name) return;
      if (obj.position.y > 1.2) return;
      obj.updateWorldMatrix(true, false);
      const savedRot = obj.rotation.y;
      obj.rotation.y = 0;
      tempBox.setFromObject(obj);
      tempBox.getSize(tempSize);
      obj.rotation.y = savedRot;
      obj.updateWorldMatrix(true, false);
      obj.getWorldPosition(tempWorldPos);
      controller.addObstacle(obj.name, tempWorldPos.x, tempWorldPos.z, tempSize.x * 0.5, tempSize.z * 0.5, savedRot);
    }

    let pendingPlace = null;
    function cancelPendingPlace() {
      if (!pendingPlace) return;
      assets.remove(pendingPlace.obj);
      pendingPlace = null;
      doorPromptEl.style.display = 'none';
    }

    function applyTransform(obj, t) {
      obj.position.set(t.px, t.py, t.pz);
      obj.rotation.set(t.rx, t.ry, t.rz);
      if (t.sx !== undefined) obj.scale.set(t.sx, t.sy, t.sz);
      registerObstacleForObject(obj);
      if (selectedHelper) selectedHelper.update();
    }

    function pushAction(action) {
      undoStack.push(action);
      redoStack.length = 0;
    }

    function performUndo() {
      const act = undoStack.pop();
      if (!act) return;
      redoStack.push(act);
      if (act.type === 'transform') {
        applyTransform(act.obj, act.prev);
        selectArranged(act.obj);
      } else if (act.type === 'delete') {
        deletedIds.delete(act.obj.name);
        act.parent.add(act.obj);
        applyTransform(act.obj, act.prev);
        selectArranged(act.obj);
      } else if (act.type === 'add') {
        act.parent.remove(act.obj);
        controller.removeObstacle(act.obj.name);
        if (arrangedItem === act.obj) selectArranged(null);
      }
    }

    function performRedo() {
      const act = redoStack.pop();
      if (!act) return;
      undoStack.push(act);
      if (act.type === 'transform') {
        applyTransform(act.obj, act.next);
        selectArranged(act.obj);
      } else if (act.type === 'delete') {
        deletedIds.add(act.obj.name);
        controller.removeObstacle(act.obj.name);
        act.parent.remove(act.obj);
        if (arrangedItem === act.obj) selectArranged(null);
      } else if (act.type === 'add') {
        act.parent.add(act.obj);
        applyTransform(act.obj, act.next);
        selectArranged(act.obj);
      }
    }

    function getEditableRoots() {
      const list = assets.children.filter((c) => c.name !== 'CHARACTER_001');
      if (bedroomAssetsGroup) list.push(...bedroomAssetsGroup.children);
      if (kitchenAssetsGroup) list.push(...kitchenAssetsGroup.children);
      if (nextRoomAssetsGroup) list.push(...nextRoomAssetsGroup.children);
      if (utilityAssetsGroup) list.push(...utilityAssetsGroup.children);
      if (bathroomAssetsGroup) list.push(...bathroomAssetsGroup.children);
      if (toiletAssetsGroup) list.push(...toiletAssetsGroup.children);
      return list;
    }

    const rotInputs = {
      x: document.getElementById('rot-x-input'),
      y: document.getElementById('rot-y-input'),
      z: document.getElementById('rot-z-input'),
    };
    const posYInput = document.getElementById('pos-y-input');
    function syncRotInputs(item) {
      for (const ax of ['x', 'y', 'z']) {
        rotInputs[ax].value = item ? String(Math.round(THREE.MathUtils.radToDeg(item.rotation[ax]))) : '0';
      }
      if (posYInput) posYInput.value = item ? String(Number(item.position.y.toFixed(2))) : '0';
    }

    function selectArranged(item) {
      arrangedItem = item;
      if (selectedHelper) scene.remove(selectedHelper);
      selectedHelper = null;
      syncRotInputs(item);
      if (item) {
        selectedHelper = new THREE.BoxHelper(item, 0x22c55e);
        scene.add(selectedHelper);
        arrangeStatus.innerHTML = \`Selected: <b>\${item.name || 'Object'}</b> · Drag / Shift+Drag(Y) · <b>Q/R</b>\`;
      } else {
        arrangeStatus.innerHTML = 'Click any object to move, rotate, or delete';
      }
    }

    function rotateArranged(axis, deltaRad) {
      if (!arrangedItem) return;
      const prev = snapTransform(arrangedItem);
      arrangedItem.rotation[axis] += deltaRad;
      modifiedIds.add(arrangedItem.name);
      syncRotInputs(arrangedItem);
      if (selectedHelper) selectedHelper.update();
      controller.updateObstacleTransform(arrangedItem.name, arrangedItem.position.x, arrangedItem.position.z, arrangedItem.rotation.y);
      pushAction({ type: 'transform', obj: arrangedItem, prev, next: snapTransform(arrangedItem) });
    }

    for (const ax of ['x', 'y', 'z']) {
      let prevSnap = null;
      rotInputs[ax].addEventListener('focus', () => {
        if (arrangedItem) prevSnap = snapTransform(arrangedItem);
      });
      rotInputs[ax].addEventListener('input', () => {
        if (!arrangedItem) return;
        const deg = Number(rotInputs[ax].value);
        if (!Number.isFinite(deg)) return;
        arrangedItem.rotation[ax] = THREE.MathUtils.degToRad(deg);
        modifiedIds.add(arrangedItem.name);
        if (selectedHelper) selectedHelper.update();
        controller.updateObstacleTransform(arrangedItem.name, arrangedItem.position.x, arrangedItem.position.z, arrangedItem.rotation.y);
      });
      rotInputs[ax].addEventListener('change', () => {
        if (!arrangedItem) return;
        const deg = Number(rotInputs[ax].value);
        if (!Number.isFinite(deg)) return;
        const prev = prevSnap || snapTransform(arrangedItem);
        arrangedItem.rotation[ax] = THREE.MathUtils.degToRad(deg);
        modifiedIds.add(arrangedItem.name);
        if (selectedHelper) selectedHelper.update();
        controller.updateObstacleTransform(arrangedItem.name, arrangedItem.position.x, arrangedItem.position.z, arrangedItem.rotation.y);
        pushAction({ type: 'transform', obj: arrangedItem, prev, next: snapTransform(arrangedItem) });
        prevSnap = snapTransform(arrangedItem);
      });
    }

    function scaleArranged(factor) {
      if (!arrangedItem) return;
      const prev = snapTransform(arrangedItem);
      const nextS = THREE.MathUtils.clamp(arrangedItem.scale.x * factor, 0.25, 4.0);
      arrangedItem.scale.set(nextS, nextS, nextS);
      modifiedIds.add(arrangedItem.name);
      registerObstacleForObject(arrangedItem);
      if (selectedHelper) selectedHelper.update();
      pushAction({ type: 'transform', obj: arrangedItem, prev, next: snapTransform(arrangedItem) });
    }

    function moveYArranged(deltaY) {
      if (!arrangedItem) return;
      const prev = snapTransform(arrangedItem);
      arrangedItem.position.y = Math.max(0, Number((arrangedItem.position.y + deltaY).toFixed(3)));
      modifiedIds.add(arrangedItem.name);
      syncRotInputs(arrangedItem);
      if (selectedHelper) selectedHelper.update();
      pushAction({ type: 'transform', obj: arrangedItem, prev, next: snapTransform(arrangedItem) });
    }

    if (posYInput) {
      let prevYSnap = null;
      posYInput.addEventListener('focus', () => { if (arrangedItem) prevYSnap = snapTransform(arrangedItem); });
      posYInput.addEventListener('input', () => {
        if (!arrangedItem) return;
        const y = Number(posYInput.value);
        if (!Number.isFinite(y)) return;
        arrangedItem.position.y = Math.max(0, y);
        modifiedIds.add(arrangedItem.name);
        if (selectedHelper) selectedHelper.update();
      });
      posYInput.addEventListener('change', () => {
        if (!arrangedItem) return;
        const y = Number(posYInput.value);
        if (!Number.isFinite(y)) return;
        const prev = prevYSnap || snapTransform(arrangedItem);
        arrangedItem.position.y = Math.max(0, y);
        modifiedIds.add(arrangedItem.name);
        if (selectedHelper) selectedHelper.update();
        pushAction({ type: 'transform', obj: arrangedItem, prev, next: snapTransform(arrangedItem) });
        prevYSnap = snapTransform(arrangedItem);
      });
    }

    function nudgeArranged(dx, dy, dz) {
      if (!arrangedItem) return;
      const prev = snapTransform(arrangedItem);
      arrangedItem.position.x = Number((arrangedItem.position.x + dx).toFixed(3));
      arrangedItem.position.y = Math.max(0, Number((arrangedItem.position.y + dy).toFixed(3)));
      arrangedItem.position.z = Number((arrangedItem.position.z + dz).toFixed(3));
      modifiedIds.add(arrangedItem.name);
      syncRotInputs(arrangedItem);
      registerObstacleForObject(arrangedItem);
      if (selectedHelper) selectedHelper.update();
      pushAction({ type: 'transform', obj: arrangedItem, prev, next: snapTransform(arrangedItem) });
    }

    document.getElementById('arrange-x-left').addEventListener('click', () => nudgeArranged(-0.05, 0, 0));
    document.getElementById('arrange-x-right').addEventListener('click', () => nudgeArranged(0.05, 0, 0));
    document.getElementById('arrange-z-fwd').addEventListener('click', () => nudgeArranged(0, 0, -0.05));
    document.getElementById('arrange-z-back').addEventListener('click', () => nudgeArranged(0, 0, 0.05));
    document.getElementById('arrange-y-up').addEventListener('click', () => moveYArranged(0.05));
    document.getElementById('arrange-y-down').addEventListener('click', () => moveYArranged(-0.05));
    document.getElementById('arrange-undo').addEventListener('click', performUndo);
    document.getElementById('arrange-redo').addEventListener('click', performRedo);
    document.getElementById('arrange-scale-down').addEventListener('click', () => scaleArranged(0.9));
    document.getElementById('arrange-scale-up').addEventListener('click', () => scaleArranged(1.1));
    document.getElementById('arrange-delete').addEventListener('click', () => {
      if (!arrangedItem) return;
      const target = arrangedItem;
      const parent = target.parent || assets;
      const prev = snapTransform(target);
      if (!addedMeta.has(target.name)) deletedIds.add(target.name);
      controller.removeObstacle(target.name);
      parent.remove(target);
      pushAction({ type: 'delete', obj: target, parent, prev });
      selectArranged(null);
    });
    document.getElementById('arrange-save').addEventListener('click', async () => {
      const positions = {};
      for (const id of movableIds) {
        const m = assets.getObjectByName(id);
        if (!m) continue;
        positions[id] = {
          x: Number(m.position.x.toFixed(4)),
          y: Number(m.position.y.toFixed(4)),
          z: Number(m.position.z.toFixed(4)),
          ry: Number(m.rotation.y.toFixed(4)),
        };
      }
      const transforms = {};
      for (const id of modifiedIds) {
        if (deletedIds.has(id) || addedMeta.has(id)) continue;
        const m = assets.getObjectByName(id) || bedroomAssetsGroup?.getObjectByName(id) || kitchenAssetsGroup?.getObjectByName(id) || nextRoomAssetsGroup?.getObjectByName(id) || utilityAssetsGroup?.getObjectByName(id) || bathroomAssetsGroup?.getObjectByName(id) || toiletAssetsGroup?.getObjectByName(id);
        if (m) transforms[id] = snapTransform(m);
      }
      const added = [];
      for (const [uid, meta] of addedMeta.entries()) {
        const m = assets.getObjectByName(uid);
        if (m) added.push({ uid, ...meta, ...snapTransform(m) });
      }
      const res = await fetch('/api/save-furniture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ positions, deleted: [...deletedIds], transforms, added }),
      });
      if (res.ok) {
        for (const [id, p] of Object.entries(positions)) {
          initialFurniture[id] = { ...p };
        }
        arrangeStatus.innerHTML = '<b>Saved permanently!</b> (Persists across refresh)';
      } else {
        arrangeStatus.innerHTML = '<b>Save failed</b>';
      }
    });
    document.getElementById('arrange-reset').addEventListener('click', () => {
      for (const [id, t] of Object.entries(initialFurniture)) {
        const m = assets.getObjectByName(id);
        if (!m) continue;
        m.position.set(t.x, t.y, t.z);
        m.rotation.y = t.ry;
        controller.updateObstacleTransform(id, t.x, t.z, t.ry);
      }
      if (selectedHelper) selectedHelper.update();
    });

    const catalogPanel = document.getElementById('catalog-panel');
    const catalogCat = document.getElementById('catalog-cat');
    const catalogList = document.getElementById('catalog-list');
    const catalogCount = document.getElementById('catalog-count');
    let catalogItems = [];
    let catalogOpen = false;

    function renderCatalog() {
      const cat = catalogCat.value || 'All';
      const filtered = cat === 'All' ? catalogItems : catalogItems.filter((i) => i.category === cat);
      catalogCount.textContent = String(filtered.length);
      catalogList.innerHTML = '';
      for (const item of filtered) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(255,255,255,0.05);padding:4px 6px;border-radius:5px;';
        const label = document.createElement('span');
        label.style.cssText = 'font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
        label.textContent = \`\${item.id} (\${item.category})\`;
        const btn = document.createElement('button');
        btn.textContent = '+ Place';
        btn.addEventListener('click', async () => {
          cancelPendingPlace();
          const mod = await import(item.moduleUrl + '?t=' + Date.now());
          const factory = mod[item.exportName] || mod.default;
          if (typeof factory !== 'function') return;
          const obj = factory({ castShadow: true, receiveShadow: true });
          const uid = \`\${item.id}_COPY_\${Math.floor(Math.random() * 900 + 100)}\`;
          obj.name = uid;
          const fwdX = -Math.sin(controller.camYaw);
          const fwdZ = -Math.cos(controller.camYaw);
          obj.position.set(
            THREE.MathUtils.clamp(controller.character.position.x + fwdX * 1.1, -4.6, 1.5),
            0,
            THREE.MathUtils.clamp(controller.character.position.z + fwdZ * 1.1, -6.0, 2.7)
          );
          assets.add(obj);
          pendingPlace = { obj, uid, moduleUrl: item.moduleUrl, exportName: item.exportName };
          doorPromptEl.innerHTML = \`Move mouse to aim <b>\${item.id}</b> — Click floor to Place (<b>Esc</b> cancel)\`;
          doorPromptEl.style.display = 'block';
        });
        row.append(label, btn);
        catalogList.appendChild(row);
      }
    }

    async function loadCatalog() {
      const res = await fetch('/api/catalog');
      if (!res.ok) return;
      catalogItems = await res.json();
      const cats = ['All', ...new Set(catalogItems.map((i) => i.category))];
      catalogCat.innerHTML = cats.map((c) => \`<option value="\${c}">\${c}</option>\`).join('');
      renderCatalog();
    }

    const scenePanel = document.getElementById('scene-panel');
    const btnScene = document.getElementById('btn-scene');
    const btnCatalog = document.getElementById('btn-catalog');

    function toggleSection(name) {
      const nextScene = name === 'scene' && scenePanel.style.display === 'none';
      const nextCatalog = name === 'catalog' && catalogPanel.style.display === 'none';
      scenePanel.style.display = nextScene ? 'block' : 'none';
      catalogPanel.style.display = nextCatalog ? 'block' : 'none';
      btnScene.classList.toggle('active', nextScene);
      btnCatalog.classList.toggle('active', nextCatalog);
      return nextCatalog;
    }

    btnScene.addEventListener('click', () => toggleSection('scene'));
    btnCatalog.addEventListener('click', async () => {
      const opened = toggleSection('catalog');
      if (opened && catalogItems.length === 0) await loadCatalog();
    });
    catalogCat.addEventListener('change', renderCatalog);

    // Keyboard & Mouse inputs
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      if (e.code === 'Escape' && pendingPlace) {
        cancelPendingPlace();
        return;
      }
      if (e.code === 'KeyE') {
        if (hoveredDoor) toggleDoor(hoveredDoor);
        else {
          // Fallback to nearest door if cursor isn't directly on one
          let nearest = null;
          let bestDist = 2.8;
          const wp = new THREE.Vector3();
          for (const d of interactiveDoors) {
            d.hinge.getWorldPosition(wp);
            const dist = wp.distanceTo(controller.character.position);
            if (dist < bestDist) { bestDist = dist; nearest = d; }
          }
          if (nearest) toggleDoor(nearest);
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ' && !e.shiftKey) {
        e.preventDefault();
        performUndo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (e.code === 'KeyY' || (e.code === 'KeyZ' && e.shiftKey))) {
        e.preventDefault();
        performRedo();
        return;
      }
      if (e.code === 'KeyH') toggleHud();
      if (arrangeMode && e.code === 'KeyQ') rotateArranged('y', Math.PI / 12);
      if (arrangeMode && e.code === 'KeyR') rotateArranged('y', -Math.PI / 12);
      if (arrangeMode && e.code === 'KeyU') moveYArranged(0.05);
      if (arrangeMode && e.code === 'KeyJ') moveYArranged(-0.05);
      if (arrangeMode && (e.code === 'Delete' || e.code === 'Backspace')) {
        document.getElementById('arrange-delete').click();
      }
      controller.onKeyDown(e.code);
    });
    window.addEventListener('keyup', (e) => controller.onKeyUp(e.code));

    let dragging = false;
    renderer.domElement.addEventListener('pointerdown', (e) => {
      dragging = true;
      if (arrangeMode && e.button === 0) {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const editable = getEditableRoots();
        const hits = raycaster.intersectObjects(editable, true);
        if (hits.length > 0) {
          let node = hits[0].object;
          while (node && node.parent && node.parent !== assets && node.parent !== bedroomAssetsGroup && node.parent !== kitchenAssetsGroup && node.parent !== nextRoomAssetsGroup && node.parent !== utilityAssetsGroup && node.parent !== bathroomAssetsGroup && node.parent !== toiletAssetsGroup) node = node.parent;
          if (node && node.name !== 'CHARACTER_001') {
            selectArranged(node);
            dragStartY = node.position.y;
            dragStartClientY = e.clientY;
            dragStartTransform = snapTransform(node);
            if (raycaster.ray.intersectPlane(floorPlane, dragPoint)) {
              dragOffset.copy(node.position).sub(dragPoint);
            }
            draggingItem = true;
            orbit.enabled = false;
          }
        }
      }
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
      if (draggingItem) {
        draggingItem = false;
        if (arrangedItem && dragStartTransform) {
          const next = snapTransform(arrangedItem);
          if (Math.abs(next.px - dragStartTransform.px) > 1e-4 || Math.abs(next.py - dragStartTransform.py) > 1e-4 || Math.abs(next.pz - dragStartTransform.pz) > 1e-4) {
            modifiedIds.add(arrangedItem.name);
            pushAction({ type: 'transform', obj: arrangedItem, prev: dragStartTransform, next });
          }
        }
        dragStartTransform = null;
        if (!playMode) orbit.enabled = true;
      }
    });
    window.addEventListener('mousemove', (e) => {
      if (pendingPlace) {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        if (raycaster.ray.intersectPlane(floorPlane, dragPoint)) {
          pendingPlace.obj.position.x = THREE.MathUtils.clamp(dragPoint.x, -4.6, 1.5);
          pendingPlace.obj.position.z = THREE.MathUtils.clamp(dragPoint.z, -6.0, 2.7);
        }
        return;
      }
      if (arrangeMode && draggingItem && arrangedItem) {
        if (e.shiftKey) {
          arrangedItem.position.y = Math.max(0, dragStartY + (dragStartClientY - e.clientY) * 0.008);
          syncRotInputs(arrangedItem);
          if (selectedHelper) selectedHelper.update();
          return;
        }
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        if (raycaster.ray.intersectPlane(floorPlane, dragPoint)) {
          arrangedItem.position.x = THREE.MathUtils.clamp(dragPoint.x + dragOffset.x, -4.6, 1.6);
          arrangedItem.position.z = THREE.MathUtils.clamp(dragPoint.z + dragOffset.z, -6.1, 2.3);
          if (selectedHelper) selectedHelper.update();
          controller.updateObstacleTransform(arrangedItem.name, arrangedItem.position.x, arrangedItem.position.z, arrangedItem.rotation.y);
        }
        return;
      }
      updateHoveredDoor(e.clientX, e.clientY);
      if (!playMode) return;
      if (document.pointerLockElement === renderer.domElement || dragging) {
        controller.onMouseMove(e.movementX, e.movementY);
      }
    });
    renderer.domElement.addEventListener('click', (e) => {
      if (pendingPlace) {
        const { obj, uid, moduleUrl, exportName } = pendingPlace;
        pendingPlace = null;
        doorPromptEl.style.display = 'none';
        movableIds.add(uid);
        addedMeta.set(uid, { moduleUrl, exportName });
        registerObstacleForObject(obj);
        pushAction({ type: 'add', obj, parent: assets, next: snapTransform(obj) });
        setArrangeMode(true);
        selectArranged(obj);
        return;
      }
      if (draggingItem) return;
      updateHoveredDoor(e.clientX, e.clientY);
    });
    renderer.domElement.addEventListener('wheel', (e) => {
      if (playMode) controller.onWheel(e.deltaY);
    }, { passive: true });

    // Inspector click raycasting
    const registryById = Object.fromEntries(ASSET_REGISTRY.map((r) => [r.id, r]));
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let selectedHelper = null;
    renderer.domElement.addEventListener('click', (e) => {
      if (playMode) return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([...architecture.children, ...assets.children], true);
      if (!hits.length) return;
      let node = hits[0].object;
      while (node && node.parent && node.parent !== architecture && node.parent !== assets) node = node.parent;
      if (!node) return;
      if (selectedHelper) scene.remove(selectedHelper);
      selectedHelper = new THREE.BoxHelper(node, 0x38bdf8);
      scene.add(selectedHelper);
      const reg = registryById[node.name] || {};
      inspectorEl.innerHTML = \`<div><strong>\${node.name}</strong></div><div class="muted">Module: <code>\${reg.factoryPath || 'N/A'}</code></div>\`;
    });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      for (const d of interactiveDoors) {
        const targetAngle = d.open ? d.openAngle : d.closedAngle;
        d.hinge.rotation.y += (targetAngle - d.hinge.rotation.y) * Math.min(1, dt * 8);
      }
      scene.traverse((obj) => {
        if (obj.name === 'CEILING_FAN_rotor') obj.rotation.y += dt * 4.5;
      });
      if (playMode) controller.update(dt);
      else orbit.update();
      renderer.render(scene, camera);
    }

    async function restoreSavedEdits() {
      try {
        const res = await fetch('/api/saved-edits', { cache: 'no-store' });
        if (!res.ok) return;
        const saved = await res.json();
        const findEditable = (id) => assets.getObjectByName(id) || bedroomAssetsGroup?.getObjectByName(id) || kitchenAssetsGroup?.getObjectByName(id) || nextRoomAssetsGroup?.getObjectByName(id) || utilityAssetsGroup?.getObjectByName(id) || bathroomAssetsGroup?.getObjectByName(id) || toiletAssetsGroup?.getObjectByName(id);
        for (const id of saved.deleted || []) {
          deletedIds.add(id);
          controller.removeObstacle(id);
          const obj = findEditable(id);
          obj?.parent?.remove(obj);
        }
        for (const [id, t] of Object.entries(saved.transforms || {})) {
          if (deletedIds.has(id)) continue;
          const obj = findEditable(id);
          if (obj) {
            modifiedIds.add(id);
            applyTransform(obj, t);
          }
        }
        for (const item of saved.added || []) {
          if (deletedIds.has(item.uid)) continue;
          const existing = findEditable(item.uid);
          if (existing) {
            movableIds.add(item.uid);
            addedMeta.set(item.uid, { moduleUrl: item.moduleUrl, exportName: item.exportName });
            applyTransform(existing, item);
            continue;
          }
          const mod = await import(item.moduleUrl + '?t=' + Date.now());
          const factory = mod[item.exportName] || mod.default;
          if (typeof factory !== 'function') continue;
          const obj = factory({ castShadow: true, receiveShadow: true });
          obj.name = item.uid;
          assets.add(obj);
          movableIds.add(item.uid);
          addedMeta.set(item.uid, { moduleUrl: item.moduleUrl, exportName: item.exportName });
          applyTransform(obj, item);
        }
      } catch {}
    }

    await restoreSavedEdits();
    window.__VIEWER_READY__ = true;
    window.__CONTROLLER__ = controller;
    window.__VIEWER_STATS__ = () => ({
      archCount: architecture.children.length,
      assetCount: assets.children.length,
      triangles: renderer.info.render.triangles,
      mode: controller.mode,
      anim: controller.animator.currentState,
      charPos: [controller.character.position.x, controller.character.position.y, controller.character.position.z],
    });

    animate();
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  if (cleanUrl === '/api/catalog' && req.method === 'GET') {
    const items = [];
    const categorize = (id, kind) => {
      if (kind === 'architecture') return 'Architecture';
      if (/CHARACTER/i.test(id)) return 'Character';
      if (/CHAIR|TABLE|DESK|RACK/i.test(id)) return 'Furniture';
      if (/BED|MATTRESS|PILLOW|BLANKET|SHEET|DRESSING|MIRROR|CLOTHES|WARDROBE/i.test(id)) return 'Bedroom & Bedding';
      if (/TV|LAPTOP|AC|ELEC|REMOTE/i.test(id)) return 'Electronics & Appliances';
      return 'Decor & Storage';
    };
    const scanDir = (baseDir, urlPrefix, subDir, kind, sourceLabel) => {
      const dir = path.join(baseDir, subDir);
      if (!fs.existsSync(dir)) return;
      for (const id of fs.readdirSync(dir)) {
        const entryDir = path.join(dir, id);
        if (!fs.statSync(entryDir).isDirectory()) continue;
        const fileName = fs.existsSync(path.join(entryDir, 'createModel.ts'))
          ? 'createModel.ts'
          : fs.existsSync(path.join(entryDir, 'createComponent.ts'))
            ? 'createComponent.ts'
            : null;
        if (!fileName) continue;
        const src = fs.readFileSync(path.join(entryDir, fileName), 'utf8');
        const m = src.match(/export\s+function\s+(\w+)/);
        items.push({
          id,
          source: sourceLabel,
          category: categorize(id, kind),
          moduleUrl: `${urlPrefix}/${subDir}/${id}/${fileName}`,
          exportName: m ? m[1] : 'default',
        });
      }
    };
    scanDir(PROJECT_DIR, '/project', 'assets', 'object', 'room');
    scanDir(PROJECT_DIR, '/project', 'architecture', 'architecture', 'room');
    scanDir(BEDROOM_DIR, '/bedroom', 'assets', 'object', 'bedroom');
    scanDir(BEDROOM_DIR, '/bedroom', 'architecture', 'architecture', 'bedroom');
    scanDir(KITCHEN_DIR, '/kitchen', 'assets', 'object', 'kitchen');
    scanDir(KITCHEN_DIR, '/kitchen', 'architecture', 'architecture', 'kitchen');
    scanDir(NEXT_ROOM_DIR, '/next-room', 'assets', 'object', 'next-room');
    scanDir(NEXT_ROOM_DIR, '/next-room', 'architecture', 'architecture', 'next-room');
    scanDir(UTILITY_DIR, '/utility', 'assets', 'object', 'utility');
    scanDir(UTILITY_DIR, '/utility', 'architecture', 'architecture', 'utility');
    scanDir(BATHROOM_DIR, '/bathroom', 'assets', 'object', 'bathroom');
    scanDir(BATHROOM_DIR, '/bathroom', 'architecture', 'architecture', 'bathroom');
    scanDir(TOILET_DIR, '/toilet', 'assets', 'object', 'toilet');
    scanDir(TOILET_DIR, '/toilet', 'architecture', 'architecture', 'toilet');
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(items));
    return;
  }
  if (cleanUrl === '/api/projects') {
    const out = [];
    if (fs.existsSync(WORKSPACES_ROOT)) {
      for (const owner of fs.readdirSync(WORKSPACES_ROOT, { withFileTypes: true })) {
        if (!owner.isDirectory()) continue;
        const pRoot = path.join(WORKSPACES_ROOT, owner.name, 'projects');
        if (!fs.existsSync(pRoot)) continue;
        for (const proj of fs.readdirSync(pRoot, { withFileTypes: true })) {
          if (proj.isDirectory()) out.push({ owner: owner.name, project: proj.name });
        }
      }
    }
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ active: { owner: ACTIVE_OWNER, project: ACTIVE_PROJECT }, projects: out }));
    return;
  }
  if (cleanUrl === '/api/saved-edits' && req.method === 'GET') {
    const editsPath = path.join(HOUSE_DIR, 'scene', 'saved-edits.json');
    if (fs.existsSync(editsPath)) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(fs.readFileSync(editsPath, 'utf8'));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ deleted: [], transforms: {}, added: [] }));
    }
    return;
  }
  if (cleanUrl === '/api/save-furniture' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        const { positions, deleted, transforms, added } = JSON.parse(body || '{}');
        const editsPath = path.join(HOUSE_DIR, 'scene', 'saved-edits.json');
        fs.writeFileSync(editsPath, JSON.stringify({
          deleted: deleted || [],
          transforms: transforms || {},
          added: added || [],
        }, null, 2), 'utf8');
        const asmPath = path.join(PROJECT_DIR, 'scene', 'scene-assembly.ts');
        let asmSrc = fs.readFileSync(asmPath, 'utf8');
        for (const [id, pos] of Object.entries(positions || {})) {
          const re = new RegExp(
            `(\\.name = "${id}";\\s+\\w+\\.position\\.set\\()[^)]+(\\);\\s+\\w+\\.rotation\\.set\\([^,]+,\\s*)[^,]+(,\\s*[^)]+\\);)`,
            'm'
          );
          asmSrc = asmSrc.replace(re, `$1${pos.x}, ${pos.y}, ${pos.z}$2${pos.ry}$3`);
        }
        fs.writeFileSync(asmPath, asmSrc, 'utf8');

        const layoutPath = path.join(PROJECT_DIR, 'scene', 'spatial-layout.ts');
        const layoutRaw = fs.readFileSync(layoutPath, 'utf8');
        const prefix = 'export const SPATIAL_LAYOUT = ';
        if (layoutRaw.startsWith(prefix)) {
          const jsonText = layoutRaw.slice(prefix.length).replace(/;\s*$/, '');
          const layout = JSON.parse(jsonText);
          for (const p of layout.placements || []) {
            if (positions && positions[p.id]) {
              p.position[0] = positions[p.id].x;
              p.position[1] = positions[p.id].y;
              p.position[2] = positions[p.id].z;
              p.rotation[1] = positions[p.id].ry;
            }
          }
          fs.writeFileSync(layoutPath, `${prefix}${JSON.stringify(layout, null, 2)};\n`, 'utf8');
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: String(err) }));
      }
    });
    return;
  }
  if (cleanUrl === '/' || cleanUrl === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(VIEWER_HTML);
    return;
  }
  if (cleanUrl.startsWith('/three/')) {
    const fp = path.join(THREE_ROOT, cleanUrl.slice('/three/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end(fs.readFileSync(fp));
      return;
    }
  }
  if (cleanUrl.startsWith('/bedroom/')) {
    const fp = path.join(BEDROOM_DIR, cleanUrl.slice('/bedroom/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/kitchen/')) {
    const fp = path.join(KITCHEN_DIR, cleanUrl.slice('/kitchen/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/next-room/')) {
    const fp = path.join(NEXT_ROOM_DIR, cleanUrl.slice('/next-room/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/utility/')) {
    const fp = path.join(UTILITY_DIR, cleanUrl.slice('/utility/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/bathroom/')) {
    const fp = path.join(BATHROOM_DIR, cleanUrl.slice('/bathroom/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/toilet/')) {
    const fp = path.join(TOILET_DIR, cleanUrl.slice('/toilet/'.length));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/runtime/')) {
    const fp = safeJoin(RUNTIME_DIR, cleanUrl.slice('/runtime/'.length));
    if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/house/')) {
    const fp = safeJoin(HOUSE_DIR, cleanUrl.slice('/house/'.length));
    if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/rooms/')) {
    const fp = safeJoin(path.join(HOUSE_DIR, 'rooms'), cleanUrl.slice('/rooms/'.length));
    if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  if (cleanUrl.startsWith('/project/')) {
    const fp = safeJoin(PROJECT_DIR, cleanUrl.slice('/project/'.length));
    if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const raw = fs.readFileSync(fp, 'utf8');
      const code = fp.endsWith('.ts') ? stripTypeScriptTypes(raw, { mode: 'strip' }) : raw;
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(code);
      return;
    }
  }
  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Shared img2threejs viewer [${ACTIVE_OWNER}/${ACTIVE_PROJECT}] running at http://127.0.0.1:${PORT}/`);
});
