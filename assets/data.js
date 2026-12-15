window.AURA = {
  compare: [
    { scene: "Sunlit Kitchen", input: "media/results/input-kitchen.webp", cases: [
      {"title": "Bowl fracture", "media": "media/results/kitchen-bowl-fracture", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "A floating duck", "media": "media/results/kitchen-a-floating-duck", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "Two people crossing", "media": "media/results/kitchen-two-people-crossing", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "Take a cup from the drawer", "media": "media/results/kitchen-take-a-cup-from-the-drawer", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "Move two objects independently", "media": "media/results/kitchen-move-two-objects-independently", "models": ["proxy", "ours", "cwm", "cvm", "eden"]}
    ]},
    { scene: "Cloud Café", input: "media/results/input-cafe.webp", cases: [
      {"title": "Behind the floating café", "media": "media/results/candy-behind-the-floating-caf", "models": ["proxy", "ours", "cwm", "cvm", "eden", "helix", "ling"]},
      {"title": "Lift and return the notebook", "media": "media/results/candy-lift-and-return-the-notebook", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "A seated visitor turns", "media": "media/results/candy-a-seated-visitor-turns", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "Climb to the café landing", "media": "media/results/candy-climb-to-the-caf-landing", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "A pigeon passes the flask", "media": "media/results/candy-a-pigeon-passes-the-flask", "models": ["proxy", "ours", "cwm", "cvm", "eden"]}
    ]},
    { scene: "Open Plan Living Area", input: "media/results/input-living-area.webp", cases: [
      {"title": "A cat passes under the table", "media": "media/results/living-area-a-cat-passes-under-the-table", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "A ball topples the flask", "media": "media/results/living-area-a-ball-topples-the-flask", "models": ["proxy", "ours", "cwm", "cvm", "eden"]},
      {"title": "Revisit the three doors", "media": "media/results/living-area-revisit-the-three-doors", "models": ["proxy", "ours", "cwm", "cvm", "eden", "helix", "ling"]},
      {"title": "Orbit the dining table", "media": "media/results/living-area-orbit-the-dining-table", "models": ["proxy", "ours", "cwm", "cvm", "eden", "helix", "ling"]},
      {"title": "Reverse a closing cabinet door", "media": "media/results/living-area-reverse-a-cabinet-door-mid-close", "models": ["proxy", "ours", "cwm", "cvm", "eden"]}
    ]}
  ]
};
window.AURA.gallery = [
  { id: "explore", title: "World exploration", cases: [
    { id: "pull-back-over-glacial-harbor", title: "Pull back over Glacial Harbor", world: "Glacial Harbor" },
    { id: "survey-the-supply-crates", title: "Explore the supply crates on Mars", world: "Rust Landing Site" },
    { id: "sofa-to-dining-table", title: "Sofa to dining table", world: "Open Plan Living Area" },
    { id: "overhead-view-of-bowl-and-chopsticks", title: "Raise the camera over a kitchen place setting", world: "Sunlit Kitchen" },
  ] },
  { id: "interact", title: "Character interaction", cases: [
    { id: "climb-to-the-landing", title: "Climb to the café landing", world: "Cloud Café" },
    { id: "retrieve-a-cup", title: "Take a cup from the drawer", world: "Sunlit Kitchen" },
    { id: "carry-mug-to-counter", title: "Carry a mug from dining table to kitchen", world: "Open Plan Living Area" },
    { id: "harbor-survey-stand", title: "Take turns at the survey stand", world: "Glacial Harbor" },
  ] },
  { id: "physics", title: "Physical dynamics", cases: [
    { id: "domino-blocks", title: "A ball knocks down a row of blocks", world: "Sunlit Kitchen" },
    { id: "bounce-into-basket", title: "A ball bounces into a basket", world: "Glacial Harbor" },
    { id: "floating-duck", title: "Rising water lifts a duck", world: "Sunlit Kitchen" },
    { id: "flask-collision", title: "A rolling ball topples a flask", world: "Open Plan Living Area" },
  ] },
  { id: "control", title: "Scene & subject control", cases: [
    { id: "rover-service-panel", title: "Cycle the rover service panel", world: "Rust Landing Site" },
    { id: "hide-and-retrieve-a-ball", title: "Hide and retrieve a ball from a box", world: "Sunlit Kitchen" },
    { id: "moored-boat", title: "Swing the boat against its mooring", world: "Glacial Harbor" },
    { id: "sliding-glazing", title: "Reopen the sliding glass door", world: "Open Plan Living Area" },
  ] },
  { id: "robotics", title: "Robotics", cases: [
    { id: "robot-wash-dish-and-fetch-apple", title: "Wash a dish and fetch an apple", world: "Open Plan Living Area" },
    { id: "robot-return-dining-chair", title: "Pull out and return a dining chair", world: "Open Plan Living Area" },
    { id: "robot-mop-living-room", title: "Mop the living-room floor", world: "Open Plan Living Area" },
    { id: "robot-set-cushion-upright", title: "Set a cushion upright", world: "Open Plan Living Area" },
  ] },
];
