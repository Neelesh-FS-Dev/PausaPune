// Generated from the legacy legacy IX3 payload by scripts/extract_interactions.js.
// 27 interactions / 27 timelines, replayed by src/animations/engine.ts on GSAP.

import type { Interaction, Timeline } from "./types";

export const interactions: Interaction[] = [
  {
    "id": "i-2ccf084b",
    "triggers": [
      [
        "wf:load",
        {
          "controlType": "load"
        }
      ]
    ],
    "timelineIds": [
      "t-f46b7596"
    ],
    "deleted": false
  },
  {
    "id": "i-5363ad51",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": false,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "color-overlay",
            "children"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-a2bbc985"
    ],
    "deleted": false
  },
  {
    "id": "i-038623d5",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "image"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-2b9738d8"
    ],
    "deleted": false
  },
  {
    "id": "i-2734b78a",
    "triggers": [
      [
        "wf:load",
        {
          "controlType": "load"
        }
      ]
    ],
    "timelineIds": [
      "t-de5a8241"
    ],
    "deleted": false
  },
  {
    "id": "i-5298f727",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "list-hours.desktop"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-8040be4f"
    ],
    "deleted": false
  },
  {
    "id": "i-333a6880",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "content.about-home"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-97895253"
    ],
    "deleted": false
  },
  {
    "id": "i-d7b2f86a",
    "triggers": [
      [
        "wf:hover",
        {
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseenter",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "b1"
          ]
        ]
      ],
      [
        "wf:hover",
        {
          "control": "reverse",
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseleave",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "b1"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-a2468310"
    ],
    "deleted": false
  },
  {
    "id": "i-0e9b4a0a",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none",
            "pin": false
          }
        },
        [
          "wf:attribute",
          "[loading-overlay=\"true\"]"
        ]
      ]
    ],
    "timelineIds": [
      "t-dd08c97a"
    ],
    "deleted": false
  },
  {
    "id": "i-827bd051",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "loading-overlay"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-3291afbd"
    ],
    "deleted": false
  },
  {
    "id": "i-48338d22",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "button-wrapper"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-1fc25ebc"
    ],
    "deleted": false
  },
  {
    "id": "i-29c40b05",
    "triggers": [
      [
        "wf:hover",
        {
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseenter",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "product-container",
            [
              "descendants",
              ".product-image"
            ]
          ]
        ]
      ],
      [
        "wf:hover",
        {
          "control": "reverse",
          "speed": 1.2,
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseleave",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "product-container",
            [
              "descendants",
              ".product-image"
            ]
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-864bdb0c"
    ],
    "deleted": false
  },
  {
    "id": "i-e8345b4e",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "marquee-wrapper"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-e1af48e5"
    ],
    "deleted": false
  },
  {
    "id": "i-3cc5b239",
    "triggers": [
      [
        "wf:hover",
        {
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseenter",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "marquee-wrapper",
            "children"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-7b5e7014"
    ],
    "deleted": false
  },
  {
    "id": "i-779fcaa8",
    "triggers": [
      [
        "wf:hover",
        {
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseenter",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "menu-home-link"
          ]
        ]
      ],
      [
        "wf:hover",
        {
          "control": "reverse",
          "controlType": "standard",
          "pluginConfig": {
            "type": "mouseleave",
            "hover": "each"
          }
        },
        [
          "wf:class",
          [
            "menu-home-link"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-ea434950"
    ],
    "deleted": false
  },
  {
    "id": "i-9f594ed7",
    "triggers": [
      [
        "wf:load",
        {
          "controlType": "load"
        }
      ]
    ],
    "timelineIds": [
      "t-61bb473f"
    ],
    "deleted": false
  },
  {
    "id": "i-1ded85df",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:attribute",
          "[stagger-scroll=\"letter\"]"
        ]
      ]
    ],
    "timelineIds": [
      "t-f628854f"
    ],
    "deleted": false
  },
  {
    "id": "i-d69d10a8",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:attribute",
          "[stagger-scroll=\"word\"]"
        ]
      ]
    ],
    "timelineIds": [
      "t-e3aac25e"
    ],
    "deleted": false
  },
  {
    "id": "i-c0367057",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": null,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:attribute",
          "[stagger-scroll=\"line\"]"
        ]
      ]
    ],
    "timelineIds": [
      "t-483f33ce"
    ],
    "deleted": false
  },
  {
    "id": "i-da3b6da0",
    "triggers": [
      [
        "wf:load",
        {
          "controlType": "load"
        }
      ]
    ],
    "timelineIds": [
      "t-738a5d77"
    ],
    "deleted": false
  },
  {
    "id": "i-29bca368",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:attribute",
          "[tag-slide=\"up\"]"
        ]
      ]
    ],
    "timelineIds": [
      "t-ca2ef70d"
    ],
    "deleted": false
  },
  {
    "id": "i-4afb1540",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top top",
            "end": "bottom 80%",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "image-about-slider"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-e8b76c65"
    ],
    "deleted": false
  },
  {
    "id": "i-5477315e",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "image-wrapper-menu.drinks"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-1e9ad1ed"
    ],
    "deleted": false
  },
  {
    "id": "i-8da78cd7",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "image-wrapper-menu.baked-goods"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-3fc98fc9"
    ],
    "deleted": false
  },
  {
    "id": "i-b9bed22e",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "image-wrapper-menu.s-plates"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-e69d610f"
    ],
    "deleted": false
  },
  {
    "id": "i-18d27197",
    "triggers": [
      [
        "wf:load",
        {
          "controlType": "load"
        }
      ]
    ],
    "timelineIds": [
      "t-fd20f3ad"
    ],
    "deleted": false
  },
  {
    "id": "i-a4a8335c",
    "triggers": [
      [
        "wf:load",
        {
          "controlType": "load"
        }
      ]
    ],
    "timelineIds": [
      "t-4ba576d4"
    ],
    "deleted": false
  },
  {
    "id": "i-47f1b98f",
    "triggers": [
      [
        "wf:scroll",
        {
          "controlType": "scroll",
          "scrollTriggerConfig": {
            "clamp": true,
            "start": "top bottom",
            "end": "bottom top",
            "scrub": 0.8,
            "enter": "play",
            "leave": "none",
            "enterBack": "none",
            "leaveBack": "none"
          }
        },
        [
          "wf:class",
          [
            "image-about"
          ]
        ]
      ]
    ],
    "timelineIds": [
      "t-f611ff0c"
    ],
    "deleted": false
  }
];

export const timelines: Record<string, Timeline> = {
  "t-f46b7596": {
    "id": "t-f46b7596",
    "deleted": false,
    "actions": [
      {
        "id": "ta-ea43a368",
        "targets": [
          [
            "wf:class",
            [
              "navbar"
            ]
          ]
        ],
        "timing": {
          "duration": 1,
          "position": 0,
          "ease": 20
        },
        "tt": 1,
        "properties": {
          "wf:transform": {
            "opacity": [
              null,
              "100%"
            ],
            "y": [
              "-100%",
              "0%"
            ]
          }
        }
      }
    ]
  },
  "t-a2bbc985": {
    "id": "t-a2bbc985",
    "deleted": false,
    "actions": [
      {
        "id": "ta-4df80611",
        "targets": [
          [
            "wf:class",
            [
              "color-overlay"
            ]
          ]
        ],
        "timing": {
          "duration": 1,
          "position": 0.3,
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0%",
              "-100%"
            ]
          }
        }
      }
    ]
  },
  "t-2b9738d8": {
    "id": "t-2b9738d8",
    "deleted": false,
    "actions": [
      {
        "id": "ta-6fd9c706",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              1,
              1.05
            ]
          }
        }
      }
    ]
  },
  "t-de5a8241": {
    "id": "t-de5a8241",
    "deleted": false,
    "actions": [
      {
        "id": "ta-1053c12b",
        "targets": [
          [
            "wf:attribute",
            "[stagger-page=\"letter\"]"
          ]
        ],
        "timing": {
          "duration": 0.8,
          "position": 0.1,
          "stagger": {
            "each": 0.05,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 1,
        "properties": {
          "wf:transform": {
            "scale": [
              0.8,
              null
            ],
            "yPercent": [
              -100,
              null
            ]
          }
        },
        "splitText": {
          "type": "chars",
          "mask": "chars"
        }
      }
    ]
  },
  "t-8040be4f": {
    "id": "t-8040be4f",
    "deleted": false,
    "actions": [
      {
        "id": "ta-f82d30f3",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-1.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0vh",
              "50vh"
            ],
            "rotation": [
              "-15deg",
              "10deg"
            ]
          }
        }
      },
      {
        "id": "ta-38d7b89a",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-2.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0vh",
              "-60vh"
            ],
            "rotation": [
              "15deg",
              "-15deg"
            ]
          }
        }
      },
      {
        "id": "ta-c9faa9a2",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-3.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "5vh",
              "60vh"
            ],
            "rotation": [
              "-10deg",
              "20deg"
            ]
          }
        }
      },
      {
        "id": "ta-65e6337b",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-4.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0vh",
              "-30vh"
            ],
            "rotation": [
              "20deg",
              "-20deg"
            ]
          }
        }
      },
      {
        "id": "ta-5d757182",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-5.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0vh",
              "45vh"
            ],
            "rotation": [
              "-10deg",
              "15deg"
            ]
          }
        }
      },
      {
        "id": "ta-7dec9b47",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-6.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0vh",
              "-60vh"
            ],
            "rotation": [
              "20deg",
              "-20deg"
            ]
          }
        }
      },
      {
        "id": "ta-0a06ebfd",
        "targets": [
          [
            "wf:class",
            [
              "tag-hour-7.desktop",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "10vh",
              "50vh"
            ],
            "rotation": [
              "-20deg",
              "10deg"
            ]
          }
        }
      }
    ]
  },
  "t-97895253": {
    "id": "t-97895253",
    "deleted": false,
    "actions": [
      {
        "id": "ta-680fa94a",
        "targets": [
          [
            "wf:class",
            [
              "image-about-2"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 1,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              null
            ]
          }
        }
      },
      {
        "id": "ta-5daa0efa",
        "targets": [
          [
            "wf:class",
            [
              "image-about-3"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0.23,
          "ease": 0
        },
        "tt": 1,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              null
            ]
          }
        }
      }
    ]
  },
  "t-a2468310": {
    "id": "t-a2468310",
    "deleted": false,
    "actions": [
      {
        "id": "ta-d197ef5d",
        "targets": [
          [
            "wf:class",
            [
              "text-track",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.3,
          "position": 0,
          "ease": 2
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0%",
              "-100%"
            ]
          }
        }
      }
    ],
    "settings": {}
  },
  "t-dd08c97a": {
    "id": "t-dd08c97a",
    "deleted": false,
    "actions": [
      {
        "id": "ta-d36b0b84",
        "targets": [
          [
            "wf:class",
            [
              "color-overlay"
            ]
          ]
        ],
        "timing": {
          "duration": 1,
          "position": 0,
          "ease": 20
        },
        "tt": 0,
        "properties": {
          "wf:transform": {
            "y": [
              "0%",
              "-100%"
            ]
          }
        }
      },
      {
        "id": "ta-4a0168ae",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0,
          "position": 1,
          "ease": 1
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              1,
              0
            ]
          },
          "wf:style": {},
          "wf:class": {}
        }
      }
    ]
  },
  "t-3291afbd": {
    "id": "t-3291afbd",
    "deleted": false,
    "actions": [
      {
        "id": "ta-97d3afd7",
        "targets": [
          [
            "wf:trigger-only",
            [
              "",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 1,
          "position": 0,
          "ease": 20
        },
        "tt": 0,
        "properties": {
          "wf:transform": {
            "y": [
              null,
              "-100%"
            ]
          },
          "wf:style": {}
        }
      },
      {
        "id": "ta-925f728c",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0,
          "position": 0,
          "ease": 1
        },
        "tt": 2,
        "properties": {
          "wf:transform": {},
          "wf:style": {
            "display": [
              "block",
              "block"
            ]
          }
        }
      },
      {
        "id": "ta-a58e445d",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0,
          "position": 1,
          "ease": 1
        },
        "tt": 0,
        "properties": {
          "wf:transform": {
            "scale": [
              null,
              0
            ]
          }
        }
      }
    ]
  },
  "t-1fc25ebc": {
    "id": "t-1fc25ebc",
    "deleted": false,
    "actions": [
      {
        "id": "ta-fa5c884e",
        "targets": [
          [
            "wf:trigger-only",
            [
              "",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.3,
          "position": 0,
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "-150%",
              "0%"
            ]
          }
        }
      }
    ]
  },
  "t-864bdb0c": {
    "id": "t-864bdb0c",
    "deleted": false,
    "actions": [
      {
        "id": "ta-800e3f2b",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.3,
          "position": 0,
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "height": [
              "94%",
              "98%"
            ]
          }
        }
      }
    ]
  },
  "t-e1af48e5": {
    "id": "t-e1af48e5",
    "deleted": false,
    "actions": [
      {
        "id": "ta-9548eb36",
        "targets": [
          [
            "wf:class",
            [
              "marquee-component-1"
            ]
          ]
        ],
        "timing": {
          "duration": 0.5,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "x": [
              "0vw",
              "-50vw"
            ]
          }
        }
      },
      {
        "id": "ta-d6312cdf",
        "targets": [
          [
            "wf:class",
            [
              "marquee-component-2"
            ]
          ]
        ],
        "timing": {
          "duration": 0.5,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "x": [
              "-50vw",
              "0vw"
            ]
          }
        }
      }
    ]
  },
  "t-7b5e7014": {
    "id": "t-7b5e7014",
    "deleted": false,
    "actions": [
      {
        "id": "ta-a90f5266",
        "targets": [
          [
            "wf:class",
            [
              "marquee-component-1"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 1
        },
        "tt": 2,
        "properties": {
          "wf:transform": {}
        }
      }
    ]
  },
  "t-ea434950": {
    "id": "t-ea434950",
    "deleted": false,
    "actions": [
      {
        "id": "ta-fc36a872",
        "targets": [
          [
            "wf:class",
            [
              "marquee-wrapper.overlay",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.2,
          "position": 0,
          "stagger": {
            "each": 0.05,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "opacity": [
              "0%",
              "100%"
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      }
    ]
  },
  "t-61bb473f": {
    "id": "t-61bb473f",
    "deleted": false,
    "actions": [
      {
        "id": "ta-dbf8a8af",
        "targets": [
          [
            "wf:class",
            [
              "marquee-wrapper-footer",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 30,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "x": [
              "0%",
              "-100%"
            ]
          }
        }
      }
    ],
    "settings": {
      "repeat": -1,
      "yoyo": true
    }
  },
  "t-f628854f": {
    "id": "t-f628854f",
    "deleted": false,
    "actions": [
      {
        "id": "ta-8b4b232a",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.5,
          "position": 0,
          "stagger": {
            "each": 0.03,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "-100%",
              "0%"
            ]
          }
        },
        "splitText": {
          "type": "chars",
          "mask": "chars"
        }
      }
    ]
  },
  "t-e3aac25e": {
    "id": "t-e3aac25e",
    "deleted": false,
    "actions": [
      {
        "id": "ta-5ebc3db7",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.8,
          "position": 0,
          "stagger": {
            "each": 0.03,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "-100%",
              "0%"
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      }
    ]
  },
  "t-483f33ce": {
    "id": "t-483f33ce",
    "deleted": false,
    "actions": [
      {
        "id": "ta-bb109c3a",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.8,
          "position": 0,
          "stagger": {
            "each": 0.03,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "-100%",
              "0%"
            ]
          }
        },
        "splitText": {
          "type": "lines",
          "mask": "lines"
        }
      }
    ]
  },
  "t-738a5d77": {
    "id": "t-738a5d77",
    "deleted": false,
    "actions": [
      {
        "id": "ta-4a9996cf",
        "targets": [
          [
            "wf:attribute",
            "[stagger-page=\"word\"]"
          ]
        ],
        "timing": {
          "duration": 0.8,
          "position": 0.1,
          "stagger": {
            "each": 0.05,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 1,
        "properties": {
          "wf:transform": {
            "yPercent": [
              -100,
              null
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      }
    ]
  },
  "t-ca2ef70d": {
    "id": "t-ca2ef70d",
    "deleted": false,
    "actions": [
      {
        "id": "ta-ebdc3747",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.5,
          "position": 0,
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "yPercent": [
              "50%",
              "-50%"
            ]
          }
        }
      }
    ]
  },
  "t-e8b76c65": {
    "id": "t-e8b76c65",
    "deleted": false,
    "actions": [
      {
        "id": "ta-5899b93a",
        "targets": [
          [
            "wf:class",
            [
              "text-scroll-about.first",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.75,
          "position": 0,
          "stagger": {
            "each": 0.05
          },
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "100%",
              "0%"
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      },
      {
        "id": "ta-513bd4a3",
        "targets": [
          [
            "wf:class",
            [
              "text-scroll-about.first",
              "children"
            ]
          ]
        ],
        "timing": {
          "duration": 0.75,
          "position": 1.5,
          "stagger": {
            "each": 0.05
          },
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0%",
              "-100%"
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      },
      {
        "id": "ta-ee7170c4",
        "targets": [
          [
            "wf:class",
            [
              "text-scroll-about.second"
            ]
          ]
        ],
        "timing": {
          "duration": 0.75,
          "position": 2,
          "stagger": {
            "each": 0.05
          },
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "100%",
              "0%"
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      },
      {
        "id": "ta-1d2f4096",
        "targets": [
          [
            "wf:class",
            [
              "text-scroll-about.second"
            ]
          ]
        ],
        "timing": {
          "duration": 0.75,
          "position": 3.75,
          "stagger": {
            "each": 0.05
          },
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0%",
              "-100%"
            ]
          }
        },
        "splitText": {
          "type": "words",
          "mask": "words"
        }
      }
    ]
  },
  "t-1e9ad1ed": {
    "id": "t-1e9ad1ed",
    "deleted": false,
    "actions": [
      {
        "id": "ta-38148a6a",
        "targets": [
          [
            "wf:class",
            [
              "image-menu-2.drinks"
            ]
          ]
        ],
        "timing": {
          "duration": 0.3,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              1
            ]
          }
        }
      },
      {
        "id": "ta-d6d22261",
        "targets": [
          [
            "wf:class",
            [
              "image-menu-3.drinks"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0.3,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              1
            ]
          }
        }
      }
    ]
  },
  "t-3fc98fc9": {
    "id": "t-3fc98fc9",
    "deleted": false,
    "actions": [
      {
        "id": "ta-095645f5",
        "targets": [
          [
            "wf:class",
            [
              "image-menu-2.baked"
            ]
          ]
        ],
        "timing": {
          "duration": 0.3,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              1
            ]
          }
        }
      },
      {
        "id": "ta-6d2d1b68",
        "targets": [
          [
            "wf:class",
            [
              "image-menu-3.baked"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0.3,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              1
            ]
          }
        }
      }
    ]
  },
  "t-e69d610f": {
    "id": "t-e69d610f",
    "deleted": false,
    "actions": [
      {
        "id": "ta-a9d6655a",
        "targets": [
          [
            "wf:class",
            [
              "image-menu-2.s-plates"
            ]
          ]
        ],
        "timing": {
          "duration": 0.3,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              1
            ]
          }
        }
      },
      {
        "id": "ta-9304684d",
        "targets": [
          [
            "wf:class",
            [
              "image-menu-3.s-plates"
            ]
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0.3,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              0,
              1
            ]
          }
        }
      }
    ]
  },
  "t-fd20f3ad": {
    "id": "t-fd20f3ad",
    "deleted": false,
    "actions": [
      {
        "id": "ta-76e4a253",
        "targets": [
          [
            "wf:class",
            [
              "loading-overlay-page"
            ]
          ]
        ],
        "timing": {
          "duration": 0.05,
          "position": 0,
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "display": [
              "flex",
              "flex"
            ]
          },
          "wf:style": {
            "display": [
              "block",
              null
            ]
          }
        }
      },
      {
        "id": "ta-d76d854b",
        "targets": [
          [
            "wf:class",
            [
              "color-overlay-page"
            ]
          ]
        ],
        "timing": {
          "duration": 1,
          "position": 0.1,
          "ease": 20
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "y": [
              "0%",
              "-100.5%"
            ]
          }
        }
      }
    ]
  },
  "t-4ba576d4": {
    "id": "t-4ba576d4",
    "deleted": false,
    "actions": [
      {
        "id": "ta-f308b54f",
        "targets": [
          [
            "wf:attribute",
            "[stagger-page=\"line\"]"
          ]
        ],
        "timing": {
          "duration": 0.8,
          "position": 0.1,
          "stagger": {
            "each": 0.05,
            "from": "random"
          },
          "ease": 20
        },
        "tt": 1,
        "properties": {
          "wf:transform": {
            "yPercent": [
              -100,
              null
            ]
          }
        },
        "splitText": {
          "type": "lines",
          "mask": "lines"
        }
      }
    ]
  },
  "t-f611ff0c": {
    "id": "t-f611ff0c",
    "deleted": false,
    "actions": [
      {
        "id": "ta-dc54b7d1",
        "targets": [
          [
            "wf:trigger-only",
            ""
          ]
        ],
        "timing": {
          "duration": 0.25,
          "position": 0,
          "ease": 0
        },
        "tt": 2,
        "properties": {
          "wf:transform": {
            "scale": [
              1,
              1.15
            ]
          }
        }
      }
    ]
  }
};
