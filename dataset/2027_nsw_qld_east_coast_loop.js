/**
 * Route dataset for Road Trip: East Coast Loop (2027).
 * Registers { meta, coords } onto window.DM_TRAVEL_DATASETS for dynamic loading
 * in the DM's Travel HERE Maps v3.2 / Demo Canvas application.
 */
(function registerEastCoastLoop2027() {
  const meta = {
    title: "Road Trip: East Coast Loop (2027)",
    description: "A scenic coastal and tablelands drive from Sydney's Croydon across New South Wales and Queensland."
  };

  const coords = [
    [-33.8804, 151.1155, "Croydon 克羅伊登"],
    [-32.0094, 151.9603, "Gloucester 格洛斯特"],
    [-30.5002, 151.5568, "Saumarez Ponds 索馬雷斯龐茲"],
    [-30.4000, 152.3500, "Ebor 埃博"],
    [-30.4527, 152.8887, "Bellingen 貝林根"],
    [-28.2190, 152.0344, "Warwick 沃里克"],
    [-26.5136, 152.0316, "Sandy Ridges 桑迪里奇斯"],
    [-24.8662, 152.3479, "Bundaberg 班達伯格"],
    [-26.3846, 153.0867, "Noosa Beach 努沙海灘"],
    [-27.4698, 153.0251, "Brisbane 布里斯本"],
    [-28.0000, 153.4166, "Surfers Paradise 衝浪者天堂"],
    [-29.4378, 153.3603, "Yamba 揚巴"],
    [-32.1750, 152.5070, "Forster 福斯特"],
    [-33.8804, 151.1155, "Croydon 克羅伊登"]
  ];

  window.DM_TRAVEL_DATASETS = window.DM_TRAVEL_DATASETS || {};
  window.DM_TRAVEL_DATASETS["east-coast-loop-2027"] = {
    id: "east-coast-loop-2027",
    year: "2027",
    filterGroup: "2027",
    shortLabel: "Croydon ↔ Bundaberg",
    corridor: "East Coast & Tablelands Loop · NSW & QLD",
    url: "https://latitude900.com/dm/",
    meta,
    coords
  };
})();
```[cite: 8]

I also exported this as `2027_east_coast.js` [file-tag: code-generated-file-06689c82-211a-4319-b5b7-f48086e05f93]. To hook it into `index.html`, add `'east-coast-loop-2027': './dataset/2027_east_coast.js'` to `DATASET_FILES`, include `'2027'` in `YEAR_FILTERS`, and add a matching fallback entry in `FALLBACK_DATASETS`[cite: 4].

Would you like me to add `2027` and this route directly into `index.html` as well?