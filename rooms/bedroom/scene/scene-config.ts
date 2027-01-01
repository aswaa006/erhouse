export const SCENE_CONFIG = {
  "roomId": "BEDROOM_001",
  "lighting": {
    "kind": "img2threejs.environment-lighting",
    "version": 1,
    "roomId": "BEDROOM_001",
    "naturalLight": [
      {
        "id": "BED_WINDOW_DAYLIGHT",
        "source": "BED_WINDOW_001 (-Z barred window)",
        "position": [
          0.08,
          1.9,
          -2.4
        ],
        "color": "#f6f8ff",
        "intensity": 0.95,
        "estimated": true
      }
    ],
    "artificialLights": [
      {
        "id": "BED_TUBE_LIGHT_001",
        "source": "High wall-mounted fluorescent tube on +X wall",
        "position": [
          1.35,
          2.55,
          0.15
        ],
        "color": "#f8fbff",
        "intensity": 1.15,
        "distance": 5.5
      },
      {
        "id": "ARCH_HALL_SPILL",
        "source": "Warm spill light from adjoining living room through BED_DOOR_001",
        "position": [
          1.01,
          2.1,
          2.45
        ],
        "color": "#fff0dc",
        "intensity": 0.55,
        "distance": 4.5
      }
    ],
    "ambient": {
      "type": "hemisphere",
      "skyColor": "#f4eef2",
      "groundColor": "#7f8778",
      "intensity": 0.45,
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
      "colorBalance": "cool-white-tube-light-over-pale-pink-walls-and-turquoise-wardrobe",
      "notes": "Calibrated indoor bedroom exposure preserving turquoise wardrobe contrast and striped bedsheet colors."
    }
  }
};
