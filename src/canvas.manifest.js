export const manifest = {
  screens: {
    scr_v31w75: { name: "Home", route: "/", position: { "x": 160, "y": 220 } },
    scr_g3yg98: { name: "Project — ExMind", route: "/project/exmind", position: { "x": 160, "y": 2200 } },
    scr_m30z7x: { name: "Project — Taurgo", route: "/project/taurgo", position: { "x": 1560, "y": 2200 } }
  },
  sections: {
    sec_wbgzfu: { name: "Home", x: 0, y: 0, width: 1520, height: 1180 },
    sec_vdy3il: { name: "Project details", x: 0, y: 1980, width: 2920, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_wbgzfu", children: [
    { kind: "screen", id: "scr_v31w75" }]
  },
  { kind: "section", id: "sec_vdy3il", children: [
    { kind: "screen", id: "scr_g3yg98" },
    { kind: "screen", id: "scr_m30z7x" }]
  }]

};