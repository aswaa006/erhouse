export const SPATIAL_LAYOUT = {
  "kind": "img2threejs.spatial-layout",
  "version": 1,
  "roomId": "KITCHEN_001",
  "roomBounds": {
    "width": 3.30,
    "depth": 2.65,
    "height": 2.95,
    "estimated": true
  },
  "placements": [
    { "id": "KITCHEN_FLOOR_001", "kind": "architecture", "position": [0, -0.04, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.30, 0.08, 2.65] },
    { "id": "KITCHEN_CEILING_001", "kind": "architecture", "position": [0, 2.95, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.30, 0.08, 2.65] },
    { "id": "KITCHEN_WALL_NORTH_001", "kind": "architecture", "position": [0, 0, -1.325], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.30, 2.95, 0.14] },
    { "id": "KITCHEN_WALL_SOUTH_001", "kind": "architecture", "position": [0, 0, 1.325], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.30, 2.95, 0.14] },
    { "id": "KITCHEN_WALL_WEST_001", "kind": "architecture", "position": [-1.65, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 2.65] },
    { "id": "KITCHEN_WALL_EAST_001", "kind": "architecture", "position": [1.65, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 2.65] },
    { "id": "KITCHEN_SHELVES_001", "kind": "architecture", "position": [0, 0, -1.10], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.85, 2.95, 0.36] },
    { "id": "KITCHEN_COUNTER_001", "kind": "architecture", "position": [0, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.30, 0.80, 2.65] },
    { "id": "KITCHEN_WINDOW_001", "kind": "architecture", "position": [0.75, 1.615, 1.28], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [1.20, 1.13, 0.18] },
    { "id": "KITCHEN_DOOR_001", "kind": "architecture", "position": [1.62, 0, -0.72], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.18, 2.08, 0.90] },
    { "id": "STOVE_001", "kind": "object", "position": [-0.15, 0.80, 0.98], "rotation": [0, Math.PI, 0], "scale": [1, 1, 1], "bounds": [0.76, 0.14, 0.38] },
    { "id": "SINK_001", "kind": "object", "position": [1.035, 0.80, 1.02], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.58, 0.40, 0.44] },
    { "id": "LPG_CYLINDER_001", "kind": "object", "position": [-1.36, 0.06, 0.56], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.32, 0.62, 0.32] },
    { "id": "LPG_CYLINDER_002", "kind": "object", "position": [-1.36, 0.06, 0.16], "rotation": [0, 0.8, 0], "scale": [1, 1, 1], "bounds": [0.32, 0.62, 0.32] },
    { "id": "PRESSURE_COOKER_001", "kind": "object", "position": [-1.35, 0.80, 0.12], "rotation": [0, 0.3, 0], "scale": [1, 1, 1], "bounds": [0.30, 0.18, 0.22] },
    { "id": "MIXER_001", "kind": "object", "position": [-1.36, 0.80, -0.36], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.22, 0.32, 0.22] },
    { "id": "WET_GRINDER_001", "kind": "object", "position": [-0.65, 0.57, -1.10], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.36, 0.28, 0.26] },
    { "id": "WATER_PURIFIER_001", "kind": "object", "position": [1.55, 1.65, 0.65], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.18, 0.48, 0.42], "wallMounted": true },
    { "id": "DISH_RACK_001", "kind": "object", "position": [1.45, 1.25, 1.02], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.28, 0.20, 0.56], "wallMounted": true },
    { "id": "STEEL_CANISTERS_001", "kind": "object", "position": [0, 0, -1.10], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.20, 2.05, 0.34], "wallMounted": true },
    { "id": "SPICE_JARS_001", "kind": "object", "position": [0, 0, -1.10], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.00, 2.05, 0.34], "wallMounted": true },
    { "id": "KITCHEN_STOOL_001", "kind": "object", "position": [-0.95, 0.0, -0.45], "rotation": [0, 0.15, 0], "scale": [1, 1, 1], "bounds": [0.32, 0.42, 0.28] },
    { "id": "STORAGE_CARTONS_001", "kind": "object", "position": [-0.15, 0.06, 0.98], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [1.10, 0.40, 0.36], "wallMounted": true }
  ]
} as const;
