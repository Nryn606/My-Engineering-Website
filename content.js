/* EDIT THIS FILE to add your content. Keep the quotes and commas. */
window.SITE_CONTENT = {
  cv: "cv/Narayan-Shrestha-CV.pdf",
  // Example: { title: "Design sheet", type: "Design Sheets & Calculation Sheets", file: "resources/sheet.xlsx" }
  resources: [
  {
    "title": "Explosive estimation guidelines",
    "type": "Design Guidelines & Standards",
    "file": "resources/explosive-estimation-guidelines.pdf", "size": "5.3 MB",
    "text": "Department of Electricity Development, March 2025. PDF."
  },
  {
    "title": "Micro-hydropower design aids",
    "type": "Design Sheets & Calculation Sheets",
    "file": "resources/micro-hydropower-design-aids.xlsx", "size": "2.3 MB",
    "text": "SHPP/GTZ, by Pushpa Chitrakar, 2010. Excel."
  }
],
  // Example: { title: "My game", type: "Games & Interactive", text: "Short description", path: "projects/my-game/index.html" }
  projects: [
  {
    "title": "Nepal Coordinate Converter",
    "type": "GIS & Geospatial",
    "text": "MUTM, UTM and latitude/longitude.",
    "tech": "HTML, JavaScript", "status": "Live",
    "path": "projects/coordinate-converter/index.html"
  },
  {
    "title": "House Design Studio",
    "type": "Engineering & Design",
    "text": "Plan and visualise a house.",
    "tech": "HTML, JavaScript", "status": "Live",
    "path": "projects/house-design-studio/index.html"
  },
  {
    "title": "Jam Jam Guru Ji",
    "type": "Games & Interactive",
    "text": "जम जम गुरु जी, a game by Narayan Shrestha.",
    "tech": "HTML, JavaScript", "status": "Live",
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

/* About Me text, taken from your CV. j: [role, project, period, place and client, work done] */
window.SITE_PROFILE={
intro:"Civil engineer involved in project development from desk and feasibility studies to construction: contracts, planning and scheduling, cost estimation, energy analysis, site supervision and stakeholder communication. NEC Reg. No. 24324 (Civil A).",
j:[
["Senior Civil Engineer, Coordinator","Jilli Chumli Khola Storage Project (100 MW)","May 2026 to present","Kalikot. Client: Ramesh Corp","Contract preparation and administration. Coordinating and reviewing survey, dam optimization, hydrology and energy optimization works. Site visits and layout planning for feasibility."],
["Senior Civil Engineer / Assistant Manager","Mathillo Apsuwa Khola (47.17 MW) and Apsuwa 1 Khola HPPs","Jun 2025 to present","Sankhuwasabha. Client: Ramesh Corp","Review of FSR, DDR, drawings and tender documents. Cost estimates, rate analysis, BOQ, contracts, claims, variations and payment certificates. EIA technical input, access road, camp design, energy optimization, scheduling and reporting."],
["Senior Civil Engineer","Palpa (50 MW) and Rapti Dovan (30 MW) Solar Projects","Jun 2025 to present","Palpa and Dang. Client: Ramesh Corp","Contract administration, IEE reports, cadastral and array layout maps, hydrological analysis, topographic survey support, camp and fencing drawings and supervision."],
["Civil Engineer / Sr. Civil Engineer","Middle Mewa HPP (73.5 MW)","Mar 2022 to Jun 2025","Taplejung. Client: Mewa Developers Ltd.","Client and contractor side contract management and supervision. Design review, BOQ and rate analysis (including underground works), schedules, cash flow, Earned Value Analysis, IPCs and claims, 132 kV transmission line coordination, Bailey bridges, financing and reporting."],
["Project Engineer / Assistant Manager","Siwa Khola HPP (9.3 MW)","Mar 2022 to present","Taplejung. Client: Mewa Developers Ltd.","Tender and contract documents, design review, BOQ, scheduling, budgets for financial closure, Bailey bridge, access road and camp supervision, progress monitoring."],
["Office Engineer","Upper Myagdi-1 HPP (53.5 MW)","Sep 2020 to Mar 2022","Myagdi. Client: Upper Myagdi Hydropower Ltd.","Energy optimization, contracts, design coordination, access road and camp billing, EIA and feasibility support, approvals, scheduling and preconstruction."],
["Civil Engineer","Dudhkoshi-9 HPP (166 MW)","Sep 2020 to Mar 2022","Solukhumbu. Client: Urja Developers Pvt. Ltd.","Desk and feasibility study support, presentations, contracts and documentation."],
["Civil Engineer","Mai Beni (9.51 MW) and Lower Jogmai Khola (6.2 MW) HPPs","Sep 2020 to Mar 2022","Ilam. Clients: Samling Power Company Ltd., Asian Hydropower Ltd.","Contract administration, bill verification, cost estimation and flood damage site visits."]],
more:{
"Education":["Master's in Climate Change and Development, Pulchowk Campus, 2023 to 2026","Bachelor's in Civil Engineering, Pulchowk Campus, 2015 to 2019 (First Division, 75%)","HSEB Plus Two, Rehdon College, 2013 to 2015 (84.8%)","SLC, SVM School, 2013 (87.25%)"],
"Skills and software":["CAD and design: AutoCAD, SW-DTM, SketchUp, V-Ray","GIS and hydrology: ArcGIS, HEC-RAS, SWAT, climate modelling","Planning: MS Project, Primavera, MS Office","Surveying: Total Station, Auto Level","Data: KoboToolbox; basic Python, ETABS, SPSS, R-Studio, vibe coding"],
"Other experience":["Desk studies for hydropower projects above 20 MW","River training and inundation mapping design report (Rangoon, Syali, Sun, Junge Khola, Shuklaphanta River)","Feasibility report and drawings for a 10 MW project","Land and building valuation; bill preparation and verification","School building site engineer (ABD project)","Interior design (Sunway College), café exterior and building drawings"],
"Training and activities":["Final year road safety assessment of bridges on Prithvi Highway, with DoR","IFC/World Bank virtual trainings on construction health and safety and hydropower environment","Nepal Tunneling Association 2-day underground structures training","IPPAN seminar on hydropower insurance","Climate change and sustainability webinars","Sub-coordinator, Exhibition Sub-committee, 9th National Civil Exhibition 2074"],
"Research":["Shrestha, N. (2025). Comparative Assessment of Raw and Downscaled CMIP6 Multi-Model Ensembles for Projecting Temperature and Precipitation Dynamics in the Tamor River Basin.","Thesis: climate change impact on streamflow and energy generation of Middle Mewa HPP using SWAT and CMIP6"],
"Languages":["English and Nepali: excellent","Hindi: good"]}};

window.SITE_CONTENT.projectCategories=["GIS & Geospatial","Engineering & Design","Games & Interactive","Web Development & Technology","Other Projects"];
window.SITE_CONTENT.resourceCategories=["GIS & Remote Sensing","Civil Engineering","Hydrology & Hydropower","Surveying & Mapping","Design Guidelines & Standards","Books & E-books","Design Sheets & Calculation Sheets","Software Manuals & Tutorials","Research Papers & Technical Reports","Other Resources"];
