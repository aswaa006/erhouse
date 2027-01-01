export const SPATIAL_LAYOUT = {
  "kind": "img2threejs.spatial-layout",
  "version": 1,
  "roomId": "BEDROOM_001",
  "roomBounds": {
    "width": 3.25,
    "depth": 3.65,
    "height": 2.95,
    "estimated": true
  },
  "intendedOverlaps": [
    [
      "BED_DOOR_001",
      "BED_WALL_SOUTH_001"
    ],
    [
      "BED_WINDOW_001",
      "BED_WALL_NORTH_001"
    ],
    [
      "MATTRESS_001",
      "BED_FRAME_001"
    ],
    [
      "BEDSHEET_001",
      "MATTRESS_001"
    ],
    [
      "PILLOW_001",
      "BEDSHEET_001"
    ],
    [
      "FOLDED_BLANKET_001",
      "BEDSHEET_001"
    ],
    [
      "MIRROR_001",
      "DRESSING_TABLE_001"
    ],
    [
      "HANGING_CLOTHES_001",
      "CLOTHES_RACK_001"
    ]
  ],
  "placements": [
    {
      "id": "BED_FLOOR_001",
      "kind": "architecture",
      "position": [
        0.0,
        -0.04,
        0.0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        3.25,
        0.08,
        3.65
      ],
      "support": "ground"
    },
    {
      "id": "BED_CEILING_001",
      "kind": "architecture",
      "position": [
        0.0,
        2.95,
        0.0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        3.41,
        0.01,
        3.81
      ],
      "support": "walls"
    },
    {
      "id": "BED_WALL_WEST_001",
      "kind": "architecture",
      "position": [
        -1.705,
        0.0,
        0.0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.16,
        2.95,
        3.65
      ],
      "support": "floor"
    },
    {
      "id": "BED_WALL_EAST_001",
      "kind": "architecture",
      "position": [
        1.705,
        0.0,
        0.0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.16,
        2.95,
        3.65
      ],
      "support": "floor"
    },
    {
      "id": "BED_WALL_NORTH_001",
      "kind": "architecture",
      "position": [
        0.0,
        0.0,
        -1.905
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        3.25,
        2.95,
        0.16
      ],
      "support": "floor"
    },
    {
      "id": "BED_WALL_SOUTH_001",
      "kind": "architecture",
      "position": [
        0.0,
        0.0,
        1.905
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        3.25,
        2.95,
        0.16
      ],
      "support": "floor"
    },
    {
      "id": "BED_DOOR_001",
      "kind": "architecture",
      "position": [
        1.01,
        0.0,
        1.825
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.88,
        2.08,
        0.18
      ],
      "support": "floor"
    },
    {
      "id": "BED_WINDOW_001",
      "kind": "architecture",
      "position": [
        0.08,
        1.56,
        -1.825
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        1.65,
        1.32,
        0.18
      ],
      "support": "BED_WALL_NORTH_001"
    },
    {
      "id": "WARDROBE_001",
      "kind": "architecture",
      "position": [
        -1.365,
        0.0,
        0.0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.52,
        2.95,
        3.65
      ],
      "support": "floor"
    },
    {
      "id": "BED_FRAME_001",
      "kind": "object",
      "position": [
        1.1,
        0.0,
        -0.68
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.98,
        0.68,
        1.92
      ],
      "support": "floor"
    },
    {
      "id": "MATTRESS_001",
      "kind": "object",
      "position": [
        1.1,
        0.28,
        -0.68
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.94,
        0.14,
        1.88
      ],
      "support": "BED_FRAME_001"
    },
    {
      "id": "BEDSHEET_001",
      "kind": "object",
      "position": [
        1.1,
        0.4,
        -0.68
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.96,
        0.11,
        1.8
      ],
      "support": "MATTRESS_001"
    },
    {
      "id": "PILLOW_001",
      "kind": "object",
      "position": [
        0.95,
        0.42,
        -1.35
      ],
      "rotation": [
        0,
        0.08,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.54,
        0.18,
        0.36
      ],
      "support": "BEDSHEET_001"
    },
    {
      "id": "FOLDED_BLANKET_001",
      "kind": "object",
      "position": [
        1.38,
        0.42,
        -1.34
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.22,
        0.07,
        0.44
      ],
      "support": "BEDSHEET_001"
    },
    {
      "id": "FLOOR_MAT_001",
      "kind": "object",
      "position": [
        -0.62,
        0.0,
        0.65
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.72,
        0.03,
        1.7
      ],
      "support": "floor"
    },
    {
      "id": "DRESSING_TABLE_001",
      "kind": "object",
      "position": [
        -1.28,
        0.0,
        -1.38
      ],
      "rotation": [
        0,
        1.5708,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.42,
        0.74,
        0.56
      ],
      "support": "floor"
    },
    {
      "id": "MIRROR_001",
      "kind": "object",
      "position": [
        -1.42,
        0.75,
        -1.38
      ],
      "rotation": [
        0,
        1.5708,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.14,
        1.12,
        0.54
      ],
      "support": "DRESSING_TABLE_001"
    },
    {
      "id": "BED_CURTAINS_001",
      "kind": "object",
      "position": [
        0.08,
        1.32,
        -1.72
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        1.65,
        1.8,
        0.06
      ],
      "support": "BED_WINDOW_001",
      "wallMounted": true
    },
    {
      "id": "AC_UNIT_001",
      "kind": "object",
      "position": [
        0.15,
        2.52,
        -1.72
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.88,
        0.28,
        0.2
      ],
      "support": "BED_WALL_NORTH_001",
      "wallMounted": true
    },
    {
      "id": "AC_STABILIZER_001",
      "kind": "object",
      "position": [
        -0.46,
        2.56,
        -1.76
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.24,
        0.18,
        0.12
      ],
      "support": "BED_WALL_NORTH_001",
      "wallMounted": true
    },
    {
      "id": "CLOTHES_RACK_001",
      "kind": "object",
      "position": [
        -0.15,
        1.66,
        1.8
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.58,
        0.04,
        0.04
      ],
      "support": "BED_WALL_SOUTH_001",
      "wallMounted": true
    },
    {
      "id": "HANGING_CLOTHES_001",
      "kind": "object",
      "position": [
        -0.15,
        1.65,
        1.77
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.52,
        0.42,
        0.06
      ],
      "support": "CLOTHES_RACK_001",
      "wallMounted": true
    },
    {
      "id": "TOWEL_ROD_001",
      "kind": "object",
      "position": [
        1.6,
        1.56,
        -0.55
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "bounds": [
        0.12,
        0.04,
        0.72
      ],
      "support": "BED_WALL_EAST_001",
      "wallMounted": true
    }
  ]
};
