export const SPATIAL_LAYOUT = {
  "kind": "img2threejs.spatial-layout",
  "version": 1,
  "roomId": "BATHROOM_001",
  "roomBounds": { "width": 2.12, "depth": 1.35, "height": 2.95 },
  "placements": [
    { "id": "BATH_FLOOR_001", "kind": "architecture", "position": [0, -0.04, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.24, 0.08, 1.35] },
    { "id": "BATH_CEILING_001", "kind": "architecture", "position": [0, 2.95, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.12, 0.08, 1.35] },
    { "id": "BATH_WALL_WEST_001", "kind": "architecture", "position": [-1.06, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 1.35] },
    { "id": "BATH_WALL_EAST_001", "kind": "architecture", "position": [1.06, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.14, 2.95, 1.35] },
    { "id": "BATH_WALL_NORTH_001", "kind": "architecture", "position": [0, 0, -0.675], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.12, 2.95, 0.14] },
    { "id": "BATH_WALL_SOUTH_001", "kind": "architecture", "position": [0, 0, 0.675], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [2.12, 2.95, 0.14] },
    { "id": "GEYSER_001", "kind": "object", "position": [-0.86, 2.28, -0.44], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.30, 0.52, 0.30], "wallMounted": true },
    { "id": "BATH_LIGHT_001", "kind": "object", "position": [-0.97, 2.38, -0.04], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.12, 0.16, 0.10], "wallMounted": true },
    { "id": "WATER_TAPS_001", "kind": "object", "position": [-0.97, 0.88, -0.04], "rotation": [0, 1.5708, 0], "scale": [1, 1, 1], "bounds": [0.32, 0.14, 0.14], "wallMounted": true },
    { "id": "CORNER_SHELVES_001", "kind": "object", "position": [0.85, 1.62, -0.48], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.34, 0.55, 0.34], "wallMounted": true },
    { "id": "TOILETRY_CONTAINERS_001", "kind": "object", "position": [0.85, 1.64, -0.48], "rotation": [0, 0, 0], "scale": [1, 1, 1], "bounds": [0.30, 0.72, 0.30], "wallMounted": true },
    { "id": "BUCKET_MUG_001", "kind": "object", "position": [-0.76, 0, 0.34], "rotation": [0, 0.4, 0], "scale": [1, 1, 1], "bounds": [0.30, 0.34, 0.30] }
  ]
} as const;
