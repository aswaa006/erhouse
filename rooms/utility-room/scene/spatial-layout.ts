export const SPATIAL_LAYOUT = {
  "kind": "img2threejs.spatial-layout",
  "version": 1,
  "roomId": "UTILITY_ROOM_001",
  "roomBounds": { "width": 2.01, "depth": 3.92, "height": 2.95, "estimated": true },
  "placements": [
    { "id": "UTILITY_FLOOR_001", "kind": "architecture", "position": [0, -0.04, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.01, 0.08, 3.92] },
    { "id": "UTILITY_CEILING_001", "kind": "architecture", "position": [0, 2.95, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.01, 0.08, 3.92] },
    { "id": "UTILITY_WALL_NORTH_001", "kind": "architecture", "position": [0, 0, -0.61], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.01, 2.95, 2.70] },
    { "id": "UTILITY_WALL_SOUTH_001", "kind": "architecture", "position": [0, 0, 0.61], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.01, 2.95, 0.14] },
    { "id": "UTILITY_WALL_EAST_001", "kind": "architecture", "position": [0.16, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 3.92] },
    { "id": "UTILITY_WINDOW_001", "kind": "architecture", "position": [0.12, 1.58, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.18, 1.32, 0.96] },
    { "id": "UTILITY_WINDOW_NORTH_001", "kind": "architecture", "position": [-0.45, 1.58, -3.31], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.96, 1.32, 0.18] },
    { "id": "UTILITY_DOOR_001", "kind": "architecture", "position": [-0.97, 0, -1.25], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.08, 0.79] },
    { "id": "UTILITY_DOOR_002", "kind": "architecture", "position": [-0.97, 0, -2.55], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.08, 0.79] },
    { "id": "WASHING_MACHINE_001", "kind": "object", "position": [-0.20, 0, 0.14], "rotation": [0, -1.5708, 0], "scale": [1, 1, 1], "bounds": [0.62, 0.92, 0.62] },
    { "id": "WASHBASIN_001", "kind": "object", "position": [-0.14, 0.78, -1.05], "rotation": [0, -1.5708, 0], "scale": [1, 1, 1], "bounds": [0.48, 0.50, 0.50], "wallMounted": true },
    { "id": "MIRROR_SHELF_001", "kind": "object", "position": [0.07, 1.42, -1.05], "rotation": [0, -1.5708, 0], "scale": [1, 1, 1], "bounds": [0.14, 0.64, 0.40], "wallMounted": true },
    { "id": "CLOTHES_LINE_001", "kind": "object", "position": [-0.15, 2.08, -1.95], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.25, 0.48, 2.65], "wallMounted": true },
    { "id": "LAUNDRY_BASKETS_001", "kind": "object", "position": [0.04, 0, -2.72], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.22, 0.60, 0.34] },
    { "id": "CLEANING_ITEMS_001", "kind": "object", "position": [-0.72, 0, 0.16], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [1.40, 1.30, 0.50], "wallMounted": true }
  ]
} as const;
