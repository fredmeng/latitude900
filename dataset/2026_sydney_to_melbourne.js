/**
 * Route dataset for Road Trip: Sydney–Melbourne Coast & Inland Loop (2026).
 * Registers { meta, coords } onto window.DM_TRAVEL_DATASETS for dynamic loading
 * in the DM's Travel HERE Maps v3.2 / Demo Canvas application.
 */
(function registerSydneyToMelbourne2026() {
  const meta = {
    title: "Road Trip: Sydney–Melbourne Coast & Inland Loop (2026)",
    description: "A scenic coastal and inland drive through Australia's NSW and Victoria."
  };

  const coords = [
    [-33.8804, 151.1155, "Croydon 克羅伊登"],
    [-37.0628, 149.9044, "Eden 伊登"],
    [-37.8767, 147.9800, "Lakes Entrance 萊克斯恩特倫斯"],
    [-38.6947, 146.4528, "Port Welshpool 威爾士浦港"],
    [-37.8136, 144.9631, "Melbourne 墨爾本"],
    [-38.14667, 144.36869, "Geelong 吉朗"],
    [-38.66212, 143.10466, "12 Apostles 十二門徒岩"],
    [-38.3828, 142.4844, "Warrnambool 沃納姆堡"],
    [-37.5622, 143.8503, "Ballarat 巴拉瑞特"],
    [-36.7570, 144.2794, "Bendigo 本迪戈"],
    [-36.1306, 144.7508, "Echuca 伊丘卡"],
    [-35.1089, 147.3598, "Wagga Wagga 沃加沃加"],
    [-33.8804, 151.1155, "Croydon 克羅伊登"]
  ];

  window.DM_TRAVEL_DATASETS = window.DM_TRAVEL_DATASETS || {};
  window.DM_TRAVEL_DATASETS["sydney-to-melbourne-2026"] = {
    id: "sydney-to-melbourne-2026",
    year: "2026",
    filterGroup: "2026",
    shortLabel: "Sydney ↔ Melbourne",
    corridor: "Coastal & Inland Loop · NSW & VIC",
    url: "https://latitude900.com",
    meta,
    coords
  };
})();