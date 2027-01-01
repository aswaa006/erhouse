export const SCENE_CONFIG = {
  "roomId": "ROOM_001",
  "lighting": {
    "kind": "img2threejs.environment-lighting",
    "version": 1,
    "roomId": "ROOM_001",
    "naturalLight": [
      {
        "id": "WINDOW_MAIN_DAYLIGHT",
        "source": "WINDOW_MAIN_001 (+X large barred window)",
        "position": [
          2.4,
          2.2,
          0.35
        ],
        "color": "#fff4e2",
        "intensity": 1.65,
        "estimated": true
      },
      {
        "id": "BALCONY_NORTH_DAYLIGHT",
        "source": "Balcony doorway & WINDOW_BALCONY_001 (+Z wall)",
        "position": [
          -0.3,
          2.1,
          3.2
        ],
        "color": "#eef5ff",
        "intensity": 0.75,
        "estimated": true
      }
    ],
    "artificialLights": [
      {
        "id": "KITCHEN_BULB_001",
        "source": "Kitchen interior overhead bulb (visible in VIEW_01)",
        "position": [
          -2.35,
          2.45,
          0.95
        ],
        "color": "#ffedd0",
        "intensity": 0.95,
        "distance": 4.8
      },
      {
        "id": "TUBE_LIGHT_001",
        "source": "High wall-mounted fluorescent fixture on +X wall (VIEW_02)",
        "position": [
          1.45,
          2.6,
          0.35
        ],
        "color": "#f4f8ff",
        "intensity": 0.4,
        "distance": 6.0
      }
    ],
    "ambient": {
      "type": "hemisphere",
      "skyColor": "#ffeede",
      "groundColor": "#8c826e",
      "intensity": 0.42,
      "estimated": true
    },
    "shadows": {
      "enabled": true,
      "type": "PCFSoftShadowMap",
      "softness": "medium",
      "intensity": 0.35
    },
    "atmosphere": {
      "toneMapping": "ACESFilmic",
      "exposure": 0.88,
      "environmentIntensity": 0.22,
      "colorBalance": "warm-peach-interior-with-balanced-window-daylight",
      "notes": "Calibrated indoor exposure (0.88) and low IBL intensity (0.22) so walls, tiles, and chairs retain depth, contrast, and readable shadows."
    }
  }
};
