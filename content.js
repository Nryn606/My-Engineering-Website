/* EDIT THIS FILE to add your content. Keep the quotes and commas. */
window.SITE_CONTENT = {
  cv: "cv/Narayan-Shrestha-CV.pdf",
  about: [
    {"title": "Profile", "text": "Senior Civil Engineer / Assistant Manager, Ramesh Corp (Energy).\nProject development from desk study to feasibility and construction.\nNEC registered, No. 24324 (Civil A)."},
    {"title": "Skills", "text": "Hydropower, Project Management, Hydrology, Civil Works, Technical Resources.\nContracts, scheduling, cost estimation, energy analysis, site supervision."},
    {"title": "Current work", "text": "Mathillo Apsuwa Khola and Apsuwa 1 Khola HPPs (2025 to now)\nPalpa and Rapti Dovan Solar Projects (2025 to now)\nJilli Chumli Khola Storage Project, 100 MW (2026 to now)"},
    {"title": "Past projects", "text": "Middle Mewa HPP, 73.5 MW (2022 to 2025)\nSiwa Khola HPP, 9.3 MW (2022 to now)\nUpper Myagdi-1, 53.5 MW; Dudhkoshi-9, 166 MW; Mai Beni, 9.51 MW; Lower Jogmai, 6.2 MW (2020 to 2022)"},
    {"title": "Software", "text": "AutoCAD, SW-DTM, MS Project, Primavera, ArcGIS, HEC-RAS, SWAT, SketchUp and V-Ray, KoboToolbox.\nBasics: Python, ETABS, SPSS, R-Studio."},
    {"title": "Education", "text": "Master's in Climate Change and Development, Pulchowk Campus (2023 to 2026)\nBachelor's in Civil Engineering, Pulchowk Campus (2015 to 2019)"},
    {"title": "Research", "text": "Thesis: climate change impact on streamflow and energy generation of Middle Mewa HPP, using SWAT and CMIP6.\nPublication (2025): raw and downscaled CMIP6 ensembles for the Tamor River Basin."}
  ],
  // Example: { title: "Design sheet", type: "Design sheets", file: "resources/sheet.xlsx" }
  resources: [
  {
    "title": "Explosive estimation guidelines",
    "type": "Guidelines",
    "file": "resources/explosive-estimation-guidelines.pdf",
    "text": "Department of Electricity Development, March 2025. PDF."
  },
  {
    "title": "Micro-hydropower design aids",
    "type": "Design sheets",
    "file": "resources/micro-hydropower-design-aids.xlsx",
    "text": "SHPP/GTZ, by Pushpa Chitrakar, 2010. Excel."
  }
],
  // Example: { title: "My game", type: "Games", text: "Short description", path: "projects/my-game/index.html" }
  projects: [
  {
    "title": "Nepal Coordinate Converter",
    "type": "Tools",
    "text": "MUTM, UTM and latitude/longitude.",
    "path": "projects/coordinate-converter/index.html"
  },
  {
    "title": "House Design Studio",
    "type": "Design",
    "text": "Plan and visualise a house.",
    "path": "projects/house-design-studio/index.html"
  },
  {
    "title": "Jam Jam Guru Ji",
    "type": "Games",
    "text": "जम जम गुरु जी, a game by Narayan Shrestha.",
    "path": "projects/jam-jam-guru-ji/index.html"
  }
],
  // .kml, .kmz or .geojson
  layers: [
    { name: "District boundaries", file: "data/districts.geojson", color: "#ffb000" },
    { name: "Province boundaries", file: "layers/provinces.geojson", color: "#e8590c" },
    { name: "Hydropower boundaries", file: "layers/hydropower.kmz", color: "#7c3aed" },
    { name: "Protected areas", file: "data/protected-areas.geojson", color: "#22875e" }
  ]
};
