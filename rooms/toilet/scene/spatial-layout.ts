export const SPATIAL_LAYOUT = {
  "kind": "img2threejs.spatial-layout",
  "version": 1,
  "roomId": "TOILET_ROOM_001",
  "roomBounds": { "width": 2.12, "depth": 1.35, "height": 2.95 },
  "placements": [
    { "id": "TOILET_FLOOR_001", "kind": "architecture", "position": [0, -0.04, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.24, 0.08, 1.35] },
    { "id": "TOILET_PLATFORM_001", "kind": "architecture", "position": [-0.20, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [1.72, 0.22, 1.35] },
    { "id": "TOILET_CEILING_001", "kind": "architecture", "position": [0, 2.95, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.12, 0.08, 1.35] },
    { "id": "TOILET_WALL_WEST_001", "kind": "architecture", "position": [-1.06, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 1.35] },
    { "id": "TOILET_WALL_EAST_001", "kind": "architecture", "position": [1.06, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 1.35] },
    { "id": "TOILET_WALL_NORTH_001", "kind": "architecture", "position": [0, 0, -0.675], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.12, 2.95, 0.14] },
    { "id": "TOILET_WALL_SOUTH_001", "kind": "architecture", "position": [0, 0, 0.675], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.12, 2.95, 0.14] },
    { "id": "SQUAT_TOILET_001", "kind": "object", "position": [-0.62, 0.22, 0.0], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.42, 0.05, 0.52], "wallMounted": true },
    { "id": "TOILET_TAP_001", "kind": "object", "position": [-0.25, 0.62, -0.59], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.06, 0.08, 0.12], "wallMounted": true },
    { "id": "TOILET_BUCKETS_001", "kind": "object", "position": [-0.25, 0.22, -0.40], "rotation": [0, 0.2, 0], "scale": [1, 1, 1], "bounds": [0.34, 0.26, 0.30] },
    { "id": "TOILET_SHELVES_001", "kind": "object", "position": [0.86, 1.66, 0.51], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.30, 0.45, 0.28], "wallMounted": true },
    { "id": "TOILET_BOTTLES_001", "kind": "object", "position": [0.86, 1.68, 0.51], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.26, 0.62, 0.24], "wallMounted": true },
    { "id": "TOILET_LIGHT_001", "kind": "object", "position": [-0.97, 2.46, 0.0], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.10, 0.12, 0.10], "wallMounted": true }
  ]
} as const;
