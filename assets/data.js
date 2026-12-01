/* FoMoVLA (AAAI 2027) Pure-English Publication Dataset
 * Verified 100% against AAAI 2027 Main Paper & Supplementary Material.
 */

window.FOMOVLA_DATA = {
  libero: [
    { group: "VLA / WAM", kind: "vla", method: "GR00T-N1.5", venue: "arXiv '25", spatial: 92.0, object: 92.0, goal: 86.0, long: 76.0, avg: 86.5 },
    { group: "VLA / WAM", kind: "vla", method: "π0", venue: "RSS '25", spatial: 96.8, object: 98.8, goal: 95.8, long: 85.2, avg: 94.1 },
    { group: "VLA / WAM", kind: "vla", method: "Fast-WAM", venue: "arXiv '26", spatial: 98.2, object: 100.0, goal: 97.0, long: 95.2, avg: 97.6 },
    { group: "VLA / WAM", kind: "vla", method: "X-VLA", venue: "ICLR '26", spatial: 98.2, object: 98.6, goal: 97.8, long: 97.6, avg: 98.1 },
    { group: "VLA / WAM", kind: "vla", method: "LangForce", venue: "ICML '26", spatial: 99.2, object: 99.6, goal: 99.4, long: 95.2, avg: 98.4 },
    { group: "VLA / WAM", kind: "vla", method: "LingBot-VA", venue: "RSS '26", spatial: 98.5, object: 99.6, goal: 97.2, long: 98.5, avg: 98.5 },
    { group: "VLA / WAM", kind: "vla", method: "Cosmos Policy", venue: "ICLR '26", spatial: 98.1, object: 100.0, goal: 98.2, long: 97.6, avg: 98.5 },
    { group: "VLA / WAM", kind: "vla", method: "Spatial Forcing", venue: "ICLR '26", spatial: 99.4, object: 99.6, goal: 98.8, long: 96.0, avg: 98.5 },
    { group: "Future Prediction", kind: "future", method: "WorldVLA", venue: "arXiv '25", spatial: 87.6, object: 96.2, goal: 83.4, long: 60.0, avg: 81.8 },
    { group: "Future Prediction", kind: "future", method: "DreamVLA", venue: "NeurIPS '25", spatial: 97.5, object: 94.0, goal: 89.5, long: 89.5, avg: 92.6 },
    { group: "Future Prediction", kind: "future", method: "UniVLA", venue: "RSS '25", spatial: 96.5, object: 96.8, goal: 95.6, long: 92.0, avg: 95.2 },
    { group: "Future Prediction", kind: "future", method: "LaRA-VLA", venue: "ICML '26", spatial: 96.4, object: 99.8, goal: 98.6, long: 96.6, avg: 97.9 },
    { group: "Future Prediction", kind: "future", method: "HiF-VLA", venue: "CVPR '26", spatial: 98.8, object: 99.4, goal: 97.4, long: 96.4, avg: 98.0 },
    { group: "Point Tracking", kind: "track", method: "FlowVLA", venue: "arXiv '25", spatial: 93.2, object: 95.0, goal: 91.6, long: 72.6, avg: 88.1 },
    { group: "Point Tracking", kind: "track", method: "GeoPredict", venue: "CVPR '26", spatial: 98.0, object: 98.2, goal: 95.7, long: 94.0, avg: 96.5 },
    { group: "Point Tracking", kind: "track", method: "JOPAT", venue: "arXiv '26", spatial: 97.2, object: 98.9, goal: 98.4, long: 96.4, avg: 97.8 },
    { group: "Ours", kind: "base", method: "StarVLA-GR00T (Base)", venue: "Baseline", spatial: 97.8, object: 98.8, goal: 97.4, long: 92.0, avg: 96.5, isBase: true },
    { group: "Ours", kind: "ours", method: "FoMoVLA (Ours)", venue: "AAAI '27", spatial: 98.4, object: 99.6, goal: 99.4, long: 97.6, avg: 98.8, isOurs: true }
  ],

  liberoPlus: [
    { method: "π0", pretrain: true, camera: 13.8, robot: 6.0, lang: 58.8, light: 85.0, bg: 81.4, noise: 79.0, layout: 68.9, total: 53.6 },
    { method: "VLA-JEPA", pretrain: true, camera: 63.3, robot: 67.1, lang: 85.4, light: 95.6, bg: 93.6, noise: 66.3, layout: 85.1, total: 79.5 },
    { method: "Abot-M0", pretrain: true, camera: 60.4, robot: 67.9, lang: 86.4, light: 96.2, bg: 91.6, noise: 86.4, layout: 82.6, total: 80.5 },
    { method: "OpenVLA", pretrain: false, camera: 0.8, robot: 3.5, lang: 23.0, light: 8.1, bg: 34.8, noise: 15.2, layout: 28.5, total: 15.6 },
    { method: "WorldVLA", pretrain: false, camera: 0.1, robot: 27.9, lang: 41.6, light: 43.7, bg: 17.1, noise: 10.9, layout: 38.0, total: 25.0 },
    { method: "UniVLA", pretrain: false, camera: 1.8, robot: 46.2, lang: 69.6, light: 69.0, bg: 81.0, noise: 21.2, layout: 31.9, total: 42.9 },
    { method: "DreamVLA", pretrain: false, camera: 26.2, robot: 17.6, lang: 67.0, light: 77.5, bg: 71.5, noise: 53.6, layout: 43.5, total: 48.9 },
    { method: "StarVLA", pretrain: false, camera: 52.5, robot: 49.8, lang: 88.5, light: 95.7, bg: 95.7, noise: 73.0, layout: 76.9, total: 74.1, isBase: true },
    { method: "Qwen-RobotManip", pretrain: false, camera: 70.4, robot: 44.9, lang: 88.1, light: 95.8, bg: 95.5, noise: 84.4, layout: 79.1, total: 78.3 },
    { method: "Cosmos Policy", pretrain: false, camera: 69.6, robot: 51.0, lang: 89.6, light: 97.7, bg: 85.7, noise: 87.3, layout: 83.7, total: 79.7 },
    { method: "FoMoVLA (Ours)", pretrain: false, camera: 64.0, robot: 62.2, lang: 94.0, light: 94.1, bg: 96.2, noise: 82.2, layout: 79.6, total: 80.5, isOurs: true }
  ],

  robocasaSummary: [
    { method: "π0.5", short: "π0.5", avg: 37.0 },
    { method: "StarVLA-FAST", short: "FAST", avg: 39.0 },
    { method: "StarVLA-π", short: "StarVLA-π", avg: 43.9 },
    { method: "GR00T-N1.6", short: "GR00T-1.6", avg: 47.6 },
    { method: "StarVLA-GR00T", short: "GR00T", avg: 47.8, isBase: true },
    { method: "StarVLA-OFT", short: "OFT", avg: 48.8 },
    { method: "FoMoVLA (Ours)", short: "FoMoVLA", avg: 56.9, isOurs: true }
  ],

  robocasaPerTask: [
    { task: "Bottle to Cabinet (Close)", base: 46.0, ours: 72.0 },
    { task: "Can to Drawer (Close)", base: 80.0, ours: 73.0 },
    { task: "Cup to Drawer (Close)", base: 54.0, ours: 41.0 },
    { task: "Milk to Microwave (Close)", base: 48.0, ours: 51.0 },
    { task: "Potato to Microwave (Close)", base: 28.0, ours: 38.0 },
    { task: "Wine to Cabinet (Close)", base: 46.0, ours: 49.0 },
    { task: "Cutting Board to Basket", base: 48.0, ours: 54.0 },
    { task: "Cutting Board to Cardboard Box", base: 40.0, ours: 53.0 },
    { task: "Cutting Board to Pan", base: 68.0, ours: 69.0 },
    { task: "Cutting Board to Pot", base: 52.0, ours: 67.0 },
    { task: "Cutting Board to Tiered Basket", base: 56.0, ours: 55.0 },
    { task: "Placemat to Basket", base: 42.0, ours: 60.0 },
    { task: "Placemat to Bowl", base: 44.0, ours: 51.0 },
    { task: "Placemat to Plate", base: 48.0, ours: 71.0 },
    { task: "Placemat to Tiered Shelf", base: 18.0, ours: 27.0 },
    { task: "Plate to Bowl", base: 60.0, ours: 51.0 },
    { task: "Plate to Cardboard Box", base: 50.0, ours: 61.0 },
    { task: "Plate to Pan", base: 54.0, ours: 63.0 },
    { task: "Plate to Plate", base: 70.0, ours: 76.0 },
    { task: "Tray to Cardboard Box", base: 38.0, ours: 60.0 },
    { task: "Tray to Plate", base: 56.0, ours: 78.0 },
    { task: "Tray to Pot", base: 50.0, ours: 71.0 },
    { task: "Tray to Tiered Basket", base: 36.0, ours: 45.0 },
    { task: "Tray to Tiered Shelf", base: 16.0, ours: 30.0 }
  ],

  videos: {
    liberoPairs: [
      {
        task: "Open the middle drawer of the cabinet",
        stdSrc: "./videos/libero/rollout_open_the_middle_drawer_of_the_cabinet_episode0_success.mp4",
        oodSrc: "./videos/libero_plus/rollout_open_the_middle_drawer_of_the_cabinet_add_10_episode0_success.mp4"
      },
      {
        task: "Pick up the alphabet soup and place it in the basket",
        stdSrc: "./videos/libero/rollout_pick_up_the_alphabet_soup_and_place_it_in_the_basket_episode0_success.mp4",
        oodSrc: "./videos/libero_plus/rollout_pick_up_the_alphabet_soup_and_place_it_in_the_basket_add_10_episode0_success.mp4"
      },
      {
        task: "Pick up the black bowl and place it on the plate",
        stdSrc: "./videos/libero/rollout_pick_up_the_black_bowl_between_the_plate_and_the_ramekin_and_place_it_on_the_plate_episode0_success.mp4",
        oodSrc: "./videos/libero_plus/rollout_pick_up_the_black_bowl_between_the_plate_and_the_ramekin_and_place_it_on_the_plate_add_10_episode0_success.mp4"
      }
    ],
    robocasa: [
      {
        task: "Bottle to Cabinet & Close Door",
        src: "./videos/robocasa/PnPBottleToCabinetClose_GR1ArmsAndWaistFourierHands/333205e8-18e2-4f62-bca7-e4a713e29be7_success1.mp4"
      },
      {
        task: "Milk to Microwave & Close Door",
        src: "./videos/robocasa/PnPMilkToMicrowaveClose_GR1ArmsAndWaistFourierHands/02a6122e-a639-4b2e-ad25-6d3a3477570a_success1.mp4"
      },
      {
        task: "Cutting Board to Basket",
        src: "./videos/robocasa/PosttrainPnPNovelFromCuttingboardToBasketSplitA/0582e77a-f26b-4961-ab9d-fdadc513a41c_success1.mp4"
      },
      {
        task: "Cutting Board to Tiered Basket",
        src: "./videos/robocasa/PosttrainPnPNovelFromCuttingboardToTieredbasketSplitA/0a9dfad4-7855-4764-b9c7-d59b3ea7498f_success1.mp4"
      },
      {
        task: "Tray to Pot",
        src: "./videos/robocasa/PosttrainPnPNovelFromTrayToPotSplitA/45a4a3aa-98e0-4106-b1b9-c224b6451a11_success1.mp4"
      },
      {
        task: "Tray to Tiered Basket",
        src: "./videos/robocasa/PosttrainPnPNovelFromTrayToTieredbasketSplitA/36c44df8-c649-457a-bede-4a1230b6af01_success1.mp4"
      }
    ]
  },

  bibtex: `@inproceedings{li2027fomovla,
  title     = {FoMoVLA: Bridging Visual Foresight and Motion Guidance for Vision-Language-Action Models},
  author    = {Wei Li and Peijin Jia and Yuan Ma and Xuefeng Jiang and Titong Jiang and Sheng Sun and Yujian Li and Xin Wen and Han Hong and Zhikang Liu and Bailin Li and Kun Zhan},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2027},
  url       = {https://arxiv.org/abs/2607.14739}
}`
};
