export const SPATIAL_LAYOUT = {
  "kind": "img2threejs.spatial-layout",
  "version": 1,
  "roomId": "NEXT_ROOM_001",
  "roomBounds": { "width": 3.20, "depth": 2.70, "height": 2.95, "estimated": true },
  "placements": [
    { "id": "NEXT_FLOOR_001", "kind": "architecture", "position": [0, -0.04, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.20, 0.08, 2.70] },
    { "id": "NEXT_CEILING_001", "kind": "architecture", "position": [0, 2.95, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.20, 0.08, 2.70] },
    { "id": "NEXT_WALL_SOUTH_001", "kind": "architecture", "position": [0, 0, 1.35], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.20, 2.95, 0.14] },
    { "id": "NEXT_WALL_NORTH_001", "kind": "architecture", "position": [0, 0, -1.35], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [3.20, 2.95, 0.24] },
    { "id": "NEXT_WALL_WEST_001", "kind": "architecture", "position": [-1.60, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 2.70] },
    { "id": "NEXT_WALL_EAST_001", "kind": "architecture", "position": [1.60, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 2.70] },
    { "id": "REFRIGERATOR_001", "kind": "object", "position": [0.15, 0, 0.92], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.58, 1.38, 0.62] },
    { "id": "METAL_CUPBOARD_001", "kind": "object", "position": [-1.28, 0, -0.78], "rotation": [0, Math.PI / 2, 0], "scale": [1, 1, 1], "bounds": [0.48, 1.88, 0.92] },
    { "id": "WOODEN_DESK_001", "kind": "object", "position": [0.95, 0, -1.02], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.92, 0.74, 0.50] },
    { "id": "CRT_TV_001", "kind": "object", "position": [1.10, 0.74, -1.02], "rotation": [0, -0.35, 0], "scale": [1, 1, 1], "bounds": [0.38, 0.42, 0.40] },
    { "id": "RELIGIOUS_DISPLAY_001", "kind": "object", "position": [0, 0, -1.35], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [1.24, 1.85, 0.24], "wallMounted": true },
    { "id": "UPPER_LEDGE_ITEMS_001", "kind": "object", "position": [-1.25, 2.22, 0.0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.48, 0.35, 2.40], "wallMounted": true },
    { "id": "WALL_ACCESSORIES_001", "kind": "object", "position": [1.52, 0, -0.98], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.10, 1.80, 0.50], "wallMounted": true },
    { "id": "FLOOR_BAG_001", "kind": "object", "position": [-0.35, 0, -0.72], "rotation": [0, 0.2, 0], "scale": [1, 1, 1], "bounds": [0.54, 0.28, 0.34] }
  ]
} as const;
