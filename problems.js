// Generated from the CAD models: drawings, answers and step masses all come from the same geometry.
window.PROBLEMS = [
 {
  "id": "sketch1",
  "title": "Stepped profile",
  "level": 1,
  "kind": "sketch",
  "les": [
   "sketch"
  ],
  "mat": null,
  "ask": "Area of the shaded face",
  "unit": "mm²",
  "a": 5700.0,
  "b": 6000.0,
  "vary": "Raise the lower step from 30 to 40 mm.",
  "draw": "d1",
  "steps": [
   {
    "d": "Start at the origin and draw the outline roughly to size with the Line tool. Keep it closed."
   },
   {
    "d": "Add the overall 100 and 80 first, then work inward: 30, 60, 20, 20, 30."
   },
   {
    "d": "When every line is black, extrude 1 mm and use Measure on the face to read the area."
   }
  ]
 },
 {
  "id": "sketch2",
  "title": "Rounded plate with slot",
  "level": 1,
  "kind": "sketch",
  "les": [
   "relations",
   "tools"
  ],
  "mat": null,
  "ask": "Area of the shaded face",
  "unit": "mm²",
  "a": 5691.6,
  "b": 5380.6,
  "vary": "Open the hole to Ø36.",
  "draw": "d2",
  "steps": [
   {
    "d": "Center Rectangle on the origin, 110 x 64. Sketch Fillet the four corners at 12."
   },
   {
    "d": "Hole center on a horizontal line through the origin, 25 to the left. Slot center 28 to the right."
   },
   {
    "d": "Use Vertical and Midpoint relations so the slot stays centered. Exit, extrude 1 mm, and measure the face."
   }
  ]
 },
 {
  "id": "sketch3",
  "title": "Tangent link",
  "level": 1,
  "kind": "sketch",
  "les": [
   "relations"
  ],
  "mat": null,
  "ask": "Area of the shaded face",
  "unit": "mm²",
  "a": 2615.9,
  "b": 3252.7,
  "vary": "Move the centers 90 mm apart.",
  "draw": "d3",
  "steps": [
   {
    "d": "Two circles with centers on a horizontal line, 70 apart: Ø40 and Ø24. These are the R20 and R12 arcs."
   },
   {
    "d": "Draw two lines, each with a Tangent relation to both circles: four in total. If the lines stay blue, one is missing. Then trim the inner arcs away."
   },
   {
    "d": "Add the Ø22 and Ø12 holes, Concentric. Extrude 1 mm and measure the face."
   }
  ],
  "tol": 0.2,
  "hint": [
   [
    2601.3,
    "a"
   ],
   [
    3241.3,
    "b"
   ]
  ],
  "hintt": "Your two slanted lines are not tangent to the arcs. Add a Tangent relation between each line and both arcs, four in total."
 },
 {
  "id": "sketch4",
  "title": "Three-lobe gasket",
  "level": 1,
  "kind": "sketch",
  "les": [
   "tools",
   "relations"
  ],
  "mat": null,
  "ask": "Area of the shaded face",
  "unit": "mm²",
  "a": 3707.0,
  "b": 4557.9,
  "vary": "Change the bolt circle to Ø80.",
  "draw": "d4",
  "steps": [
   {
    "d": "Draw a Ø70 construction circle. Put one R14 circle at the top, then Circular Sketch Pattern it, 3 instances."
   },
   {
    "d": "Join the lobes with three lines, each Tangent to two circles. Trim the inside arcs."
   },
   {
    "d": "Add the holes the same way: one Ø12, patterned three times, plus Ø30 on the origin."
   }
  ]
 },
 {
  "id": "plate",
  "title": "Slotted mounting plate",
  "level": 1,
  "kind": "part",
  "les": [
   "extrude",
   "fillets",
   "tools"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 762.96,
  "b": 719.66,
  "vary": "Make the slot 26 mm wide (keep 40 mm between its arc centers).",
  "draw": "plate",
  "steps": [
   {
    "t": "Base plate",
    "d": "Top Plane: Center Rectangle on the origin, 120 x 80. Extruded Boss/Base, Blind, 12 mm.",
    "f": "Boss-Extrude",
    "img": "p_plate1",
    "m": 910.08
   },
   {
    "t": "Corners",
    "d": "Fillet the four vertical edges, 12 mm.",
    "f": "Fillet",
    "img": "p_plate2",
    "m": 898.36
   },
   {
    "t": "Slot",
    "d": "Sketch on the top face: Centerpoint Straight Slot on the origin, 40 between arc centers, 20 wide. Extruded Cut, Through All.",
    "f": "Cut-Extrude",
    "img": "p_plate3",
    "m": 792.74
   },
   {
    "t": "Bolt holes",
    "d": "One sketch, four Ø10 circles on the corners of a 90 x 50 construction rectangle, all equal. Extruded Cut, Through All.",
    "f": "Cut-Extrude",
    "img": "p_plate4",
    "m": 762.96
   }
  ],
  "mesh": 1
 },
 {
  "id": "lbracket",
  "title": "L-bracket",
  "level": 1,
  "kind": "part",
  "les": [
   "extrude",
   "fillets",
   "holes"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 618.24,
  "b": 594.11,
  "vary": "Open the large bore to Ø30.",
  "draw": "lbracket",
  "steps": [
   {
    "t": "Base",
    "d": "Top Plane: 80 x 50 rectangle. Extrude 12 mm up.",
    "f": "Boss-Extrude",
    "img": "p_lbracket1",
    "m": 379.2
   },
   {
    "t": "Upright",
    "d": "Sketch on the left end face: vertical sides, a tangent arc on top (R25), arc center 55 above the bottom. Extrude 12 mm toward the part, Merge result on.",
    "f": "Boss-Extrude",
    "img": "p_lbracket2",
    "m": 676.09
   },
   {
    "t": "Bore",
    "d": "Sketch a Ø24 circle on the upright, Concentric with the R25 arc. Cut Through All.",
    "f": "Cut-Extrude",
    "img": "p_lbracket3",
    "m": 633.2
   },
   {
    "t": "Base holes",
    "d": "Two Ø11 through holes, 55 from the back of the upright, 26 apart, symmetric about the center.",
    "f": "Cut-Extrude",
    "img": "p_lbracket4",
    "m": 615.18
   },
   {
    "t": "Inside fillet",
    "d": "6 mm fillet on the inside corner.",
    "f": "Fillet",
    "img": "p_lbracket5",
    "m": 618.24
   }
  ],
  "mesh": 1
 },
 {
  "id": "stepblock",
  "title": "Step block",
  "level": 1,
  "kind": "part",
  "les": [
   "extrude",
   "holes"
  ],
  "mat": "1060 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 322.7,
  "b": 398.3,
  "vary": "Make the block 60 mm deep instead of 50.",
  "draw": "stepblock",
  "steps": [
   {
    "t": "Side profile",
    "d": "Front Plane: draw the whole side outline as one closed sketch. Extrude 50 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_stepblock1",
    "m": 378.0
   },
   {
    "t": "Channel",
    "d": "On the end face: 20 x 10 rectangle on the bottom edge, midpoint on the center plane. Cut Through All.",
    "f": "Cut-Extrude",
    "img": "p_stepblock2",
    "m": 329.4
   },
   {
    "t": "Through hole",
    "d": "Ø14 on the lower step, 70 from the tall end. Cut Through All.",
    "f": "Cut-Extrude",
    "img": "p_stepblock3",
    "m": 325.24
   },
   {
    "t": "Blind hole",
    "d": "Ø10 on the top face, 15 from the tall end. Cut Blind, 12 mm. It is a flat-bottomed hole.",
    "f": "Cut-Extrude",
    "img": "p_stepblock4",
    "m": 322.7
   }
  ],
  "mesh": 1
 },
 {
  "id": "shaft",
  "title": "Stepped shaft",
  "level": 2,
  "kind": "part",
  "les": [
   "revolve",
   "refgeo",
   "fillets"
  ],
  "mat": "Plain Carbon Steel",
  "rho": 7800,
  "ask": "Mass",
  "unit": "g",
  "a": 654.06,
  "b": 736.76,
  "vary": "Make the Ø30 section 65 mm long instead of 50. The groove stays at its right-hand end.",
  "draw": "shaft",
  "steps": [
   {
    "t": "Revolve the body",
    "d": "Front Plane: draw half the shaft above a centerline. Dimension across the centerline so the values read as diameters. Revolved Boss/Base, 360°.",
    "f": "Revolve",
    "img": "p_shaft1",
    "m": 667.75
   },
   {
    "t": "Groove",
    "d": "Half-profile rectangle 3 wide, down to Ø26, at the right end of the Ø30 section. Revolved Cut.",
    "f": "Cut-Revolve",
    "img": "p_shaft2",
    "m": 663.63
   },
   {
    "t": "Keyway",
    "d": "Reference plane 11 mm above the axis, parallel to the Top Plane. Sketch a slot 8 wide, 30 overall, starting 10 from the shoulder. Cut upward, Through All.",
    "f": "Cut-Extrude",
    "img": "p_shaft3",
    "m": 656.87
   },
   {
    "t": "End chamfers",
    "d": "Chamfer both end edges, 2 mm x 45°.",
    "f": "Chamfer",
    "img": "p_shaft4",
    "m": 654.06
   }
  ],
  "mesh": 1
 },
 {
  "id": "flange",
  "title": "Hubbed pipe flange",
  "level": 2,
  "kind": "part",
  "les": [
   "revolve",
   "patterns",
   "fillets"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 2026.62,
  "b": 1987.71,
  "vary": "Use 8 equally spaced bolt holes instead of 6.",
  "draw": "flange",
  "steps": [
   {
    "t": "Flange disc",
    "d": "Top Plane: Ø140 circle. Extrude 16 mm.",
    "f": "Boss-Extrude",
    "img": "p_flange1",
    "m": 1945.78
   },
   {
    "t": "Hub",
    "d": "Ø70 circle on the top face. Extrude 29 mm, for 45 overall.",
    "f": "Boss-Extrude",
    "img": "p_flange2",
    "m": 2827.46
   },
   {
    "t": "Bore",
    "d": "Ø50 circle. Cut Through All.",
    "f": "Cut-Extrude",
    "img": "p_flange3",
    "m": 2129.43
   },
   {
    "t": "Hub fillet",
    "d": "6 mm fillet where the hub meets the flange.",
    "f": "Fillet",
    "img": "p_flange4",
    "m": 2143.37
   },
   {
    "t": "One bolt hole",
    "d": "A single Ø14 through hole on a Ø110 construction circle.",
    "f": "Cut-Extrude",
    "img": "p_flange5",
    "m": 2123.91
   },
   {
    "t": "Pattern it",
    "d": "Circular Pattern: a cylindrical face as the axis, 360°, Equal spacing, 6 instances.",
    "f": "CirPattern",
    "img": "p_flange6",
    "m": 2026.62
   }
  ],
  "mesh": 1
 },
 {
  "id": "pulley",
  "title": "V-belt pulley",
  "level": 2,
  "kind": "part",
  "les": [
   "revolve",
   "patterns",
   "equations"
  ],
  "mat": "1060 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 580.33,
  "b": 562.86,
  "vary": "Open the bore to Ø30 with the keyway top 33.3 from the bottom of the bore.",
  "draw": "pulley",
  "steps": [
   {
    "t": "Revolve the rim",
    "d": "Front Plane: half-profile with the V already in it. Groove 17 wide at the rim, 15 deep, 38° included. Revolve 360° about the horizontal axis.",
    "f": "Revolve",
    "img": "p_pulley1",
    "m": 754.69
   },
   {
    "t": "First recess",
    "d": "Two circles, Ø80 and Ø50, on one side face. Cut 8 mm.",
    "f": "Cut-Extrude",
    "img": "p_pulley2",
    "m": 688.53
   },
   {
    "t": "Mirror the recess",
    "d": "Mirror the cut about the Right Plane.",
    "f": "Mirror",
    "img": "p_pulley3",
    "m": 622.37
   },
   {
    "t": "Bore",
    "d": "Ø25. Cut Through All.",
    "f": "Cut-Extrude",
    "img": "p_pulley4",
    "m": 582.61
   },
   {
    "t": "Keyway",
    "d": "8 wide, symmetric. Dimension its top 28.3 from the bottom of the bore (Shift + click the circle to dimension to its edge). Cut Through All.",
    "f": "Cut-Extrude",
    "img": "p_pulley5",
    "m": 580.33
   }
  ],
  "mesh": 1
 },
 {
  "id": "clevis",
  "title": "Clevis end",
  "level": 2,
  "kind": "part",
  "les": [
   "extrude",
   "fillets",
   "mates"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 506.46,
  "b": 470.21,
  "vary": "Open the slot to 24 mm.",
  "draw": "clevis",
  "steps": [
   {
    "t": "Stud",
    "d": "New plane 60 below the Top Plane: Ø24 circle, extrude 35 up.",
    "f": "Boss-Extrude",
    "img": "p_clevis1",
    "m": 125.09
   },
   {
    "t": "Fork block",
    "d": "Right Plane: 40 wide, R20 arc centered on the origin, bottom edge 25 below. Extrude 50 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_clevis2",
    "m": 768.27
   },
   {
    "t": "Slot",
    "d": "Front Plane: 20 wide rectangle, bottom 18 below the origin, open at the top. Cut Through All, Both.",
    "f": "Cut-Extrude",
    "img": "p_clevis3",
    "m": 555.24
   },
   {
    "t": "Pin hole",
    "d": "Ø16 on the origin, through both ears.",
    "f": "Cut-Extrude",
    "img": "p_clevis4",
    "m": 507.59
   },
   {
    "t": "Stud chamfer",
    "d": "2 mm x 45° on the end.",
    "f": "Chamfer",
    "img": "p_clevis5",
    "m": 506.46
   }
  ],
  "mesh": 1
 },
 {
  "id": "pillow",
  "title": "Pillow block",
  "level": 3,
  "kind": "part",
  "les": [
   "extrude",
   "shell",
   "holes",
   "patterns"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 2056.05,
  "b": 1895.97,
  "vary": "Open the bore to Ø46.",
  "draw": "pillow",
  "steps": [
   {
    "t": "Base",
    "d": "Top Plane: 140 x 50 centered rectangle. Extrude 16 mm.",
    "f": "Boss-Extrude",
    "img": "p_pillow1",
    "m": 884.8
   },
   {
    "t": "Housing",
    "d": "Front Plane: 64 wide with a tangent R32 arc, center 56 above the bottom. Extrude 50 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_pillow2",
    "m": 2531.36
   },
   {
    "t": "Bore",
    "d": "Ø40, Concentric with the arc. Cut Through All, Both.",
    "f": "Cut-Extrude",
    "img": "p_pillow3",
    "m": 2034.98
   },
   {
    "t": "Rib",
    "d": "Front Plane: one sloped line from 30 out on the base to 30 up the housing. Rib tool, 10 mm, Both Sides.",
    "f": "Rib",
    "img": "p_pillow4",
    "m": 2070.53
   },
   {
    "t": "Mirror the rib",
    "d": "Mirror the rib about the Right Plane.",
    "f": "Mirror",
    "img": "p_pillow5",
    "m": 2106.08
   },
   {
    "t": "Counterbored holes",
    "d": "Hole Wizard or a stepped cut: Ø9 through, Ø15 x 5 deep, on a 110 x 32 rectangle.",
    "f": "CBORE",
    "img": "p_pillow6",
    "m": 2056.05
   }
  ],
  "mesh": 1
 },
 {
  "id": "bellcrank",
  "title": "Bell crank",
  "level": 3,
  "kind": "part",
  "les": [
   "relations",
   "extrude",
   "patterns"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 185.87,
  "b": 205.22,
  "vary": "Lengthen the horizontal arm to 100 mm between centers.",
  "draw": "bellcrank",
  "steps": [
   {
    "t": "First arm",
    "d": "Front Plane: Ø44 and Ø28 arcs, 80 apart, joined by tangent lines. Extrude 10 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_bellcrank1",
    "m": 106.99
   },
   {
    "t": "Second arm",
    "d": "Same again, 60 long at 110°. Reuse the pivot with Convert Entities. Extrude 10 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_bellcrank2",
    "m": 153.03
   },
   {
    "t": "Inside fillet",
    "d": "15 mm fillet in the corner between the arms.",
    "f": "Fillet",
    "img": "p_bellcrank3",
    "m": 153.3
   },
   {
    "t": "Bosses",
    "d": "Three circles, Coradial with the arm ends. The pivot is 22 thick, the two ends are 16. All Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_bellcrank4",
    "m": 222.52
   },
   {
    "t": "Bores",
    "d": "Ø24 at the pivot, Ø12 at each end. Cut Through All, Both.",
    "f": "Cut-Extrude",
    "img": "p_bellcrank5",
    "m": 185.87
   }
  ],
  "mesh": 1
 },
 {
  "id": "enclosure",
  "title": "Electronics enclosure",
  "level": 3,
  "kind": "part",
  "les": [
   "shell",
   "patterns",
   "holes"
  ],
  "mat": "ABS",
  "rho": 1020,
  "ask": "Mass",
  "unit": "g",
  "a": 63.29,
  "b": 74.17,
  "vary": "Change the wall to 3 mm. Boss tops stay 30 above the base.",
  "draw": "enclosure",
  "steps": [
   {
    "t": "Block",
    "d": "Top Plane: 120 x 80 centered rectangle. Extrude 40 mm.",
    "f": "Boss-Extrude",
    "img": "p_enclosure1",
    "m": 391.68
   },
   {
    "t": "Vertical corners",
    "d": "10 mm fillet on four vertical edges.",
    "f": "Fillet",
    "img": "p_enclosure2",
    "m": 388.18
   },
   {
    "t": "Base edge",
    "d": "4 mm fillet around the bottom edge.",
    "f": "Fillet",
    "img": "p_enclosure3",
    "m": 386.86
   },
   {
    "t": "Shell",
    "d": "Shell 2.5 mm, removing the top face. Doing this after the fillets keeps the wall even.",
    "f": "Shell",
    "img": "p_enclosure4",
    "m": 58.98
   },
   {
    "t": "Screw bosses",
    "d": "Sketch on the inside floor: four Ø8 circles on a 92 x 52 rectangle. Extrude until their tops are 30 above the base.",
    "f": "Boss-Extrude",
    "img": "p_enclosure5",
    "m": 64.62
   },
   {
    "t": "Screw holes",
    "d": "Ø3 x 12 deep in each boss.",
    "f": "Cut-Extrude",
    "img": "p_enclosure6",
    "m": 64.27
   },
   {
    "t": "Vent slots",
    "d": "One vertical slot 4 wide, 20 overall, then a linear pattern of 5 at 12 mm. Cut the front wall only.",
    "f": "LPattern",
    "img": "p_enclosure7",
    "m": 63.29
   }
  ],
  "mesh": 1
 },
 {
  "id": "angled",
  "title": "Angled sensor bracket",
  "level": 3,
  "kind": "part",
  "les": [
   "refgeo",
   "extrude"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 209.17,
  "b": 212.02,
  "vary": "Lay the arm down to 30° instead of 45°.",
  "draw": "angled",
  "steps": [
   {
    "t": "Bent plate",
    "d": "Front Plane: draw the full bent outline, 12 thick throughout. Extrude 50 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_angled1",
    "m": 210.65
   },
   {
    "t": "Boss on the arm",
    "d": "Sketch on the sloped face: Ø34, 25 back from the tip, centered. Extrude 8 mm.",
    "f": "Boss-Extrude",
    "img": "p_angled2",
    "m": 230.26
   },
   {
    "t": "Bore",
    "d": "Ø20, Concentric with the boss. Cut Through All. It cuts square to the slope.",
    "f": "Cut-Extrude",
    "img": "p_angled3",
    "m": 213.29
   },
   {
    "t": "Base holes",
    "d": "Two Ø9 through holes, 20 from the end, 26 apart.",
    "f": "Cut-Extrude",
    "img": "p_angled4",
    "m": 209.17
   }
  ],
  "mesh": 1
 },
 {
  "id": "hopper",
  "title": "Sheet hopper",
  "level": 4,
  "kind": "part",
  "les": [
   "loft",
   "shell"
  ],
  "mat": "AISI 304",
  "rho": 8000,
  "ask": "Mass",
  "unit": "g",
  "a": 968.12,
  "b": 1141.23,
  "vary": "Make the lofted section 120 mm tall.",
  "draw": "hopper",
  "steps": [
   {
    "t": "Loft",
    "d": "100 x 80 rectangle on a plane 6 above the origin. 40 x 40 square on a plane 90 above that. Lofted Boss/Base, picking matching corners.",
    "f": "Loft",
    "img": "p_hopper1",
    "m": 3168.0
   },
   {
    "t": "Outlet",
    "d": "Extrude the 40 square another 20 mm.",
    "f": "Boss-Extrude",
    "img": "p_hopper2",
    "m": 3424.0
   },
   {
    "t": "Shell",
    "d": "3 mm, removing the top and bottom faces.",
    "f": "Shell",
    "img": "p_hopper3",
    "m": 626.01
   },
   {
    "t": "Flange",
    "d": "Sketch on the bottom face: 130 x 110 rectangle plus the inner opening from Convert Entities. Extrude 6 mm down.",
    "f": "Boss-Extrude",
    "img": "p_hopper4",
    "m": 980.33
   },
   {
    "t": "Bolt holes",
    "d": "Four Ø9 holes on 114 x 94.",
    "f": "Cut-Extrude",
    "img": "p_hopper5",
    "m": 968.12
   }
  ],
  "mesh": 1
 },
 {
  "id": "handle",
  "title": "Grab handle",
  "level": 4,
  "kind": "part",
  "les": [
   "sweep",
   "holes"
  ],
  "mat": "AISI 304",
  "rho": 8000,
  "ask": "Mass",
  "unit": "g",
  "a": 482.65,
  "b": 705.72,
  "vary": "Use Ø20 rod. The centerline does not change.",
  "draw": "handle",
  "steps": [
   {
    "t": "Sweep the rod",
    "d": "Path on the Front Plane: up, across, down, with R25 sketch fillets. Swept Boss/Base with the Circular Profile option, Ø16.",
    "f": "Sweep",
    "img": "p_handle1",
    "m": 415.86
   },
   {
    "t": "Feet",
    "d": "Two Ø36 discs at the rod ends, 6 thick, built up from the bottom.",
    "f": "Boss-Extrude",
    "img": "p_handle2",
    "m": 494.27
   },
   {
    "t": "Tapped-size holes",
    "d": "Ø6.8 x 20 deep up into each leg (tap drill for M8).",
    "f": "Cut-Extrude",
    "img": "p_handle3",
    "m": 482.65
   }
  ],
  "mesh": 1
 },
 {
  "id": "mount",
  "title": "Motor mount",
  "level": 4,
  "kind": "part",
  "les": [
   "extrude",
   "shell",
   "patterns",
   "equations"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 622.56,
  "b": 595.69,
  "vary": "Open the motor bore to Ø50.",
  "draw": "mount",
  "steps": [
   {
    "t": "Base",
    "d": "Top Plane: 110 x 90 centered rectangle. Extrude 12 mm.",
    "f": "Boss-Extrude",
    "img": "p_mount1",
    "m": 320.76
   },
   {
    "t": "Back plate",
    "d": "Sketch on the back edge: 110 wide, up to 90 overall. Extrude 12 mm forward.",
    "f": "Boss-Extrude",
    "img": "p_mount2",
    "m": 598.75
   },
   {
    "t": "Top corners",
    "d": "12 mm fillets on the two top corners.",
    "f": "Fillet",
    "img": "p_mount3",
    "m": 596.75
   },
   {
    "t": "Gussets",
    "d": "Triangle 50 along the base, 60 up the plate. 10 thick, 5 in from the side. Mirror about the Right Plane.",
    "f": "Mirror",
    "img": "p_mount4",
    "m": 677.75
   },
   {
    "t": "Motor bore",
    "d": "Ø38, 52 above the bottom.",
    "f": "Cut-Extrude",
    "img": "p_mount5",
    "m": 641.0
   },
   {
    "t": "Bolt circle",
    "d": "One Ø7 hole at 45° on Ø62, then a circular pattern of 4.",
    "f": "CirPattern",
    "img": "p_mount6",
    "m": 636.02
   },
   {
    "t": "Base slots",
    "d": "Two slots 9 wide, 16 between centers, 50 apart, center 25 from the front edge.",
    "f": "Cut-Extrude",
    "img": "p_mount7",
    "m": 622.56
   }
  ],
  "mesh": 1
 },
 {
  "id": "assembly",
  "title": "Clevis, link and pin assembly",
  "level": 4,
  "kind": "asm",
  "les": [
   "mates",
   "assemblies"
  ],
  "mat": "AISI 1020",
  "ask": "Total mass",
  "unit": "g",
  "a": 1029.73,
  "b": 6.5,
  "askb": "Center of mass, Y above the clevis hole axis",
  "unitb": "mm",
  "vary": "Keep the link at 30°. In Mass Properties, read the Y value of the center of mass, measured from the clevis hole axis.",
  "draw": "asm_parts",
  "mesh": 1,
  "steps": [
   {
    "d": "Model the link and pin from this sheet. Use your finished Clevis end from the earlier problem. All three are AISI 1020.",
    "img": "mt1"
   },
   {
    "d": "Insert the clevis first and click the green check so its origin lands on the assembly origin. It becomes fixed."
   },
   {
    "d": "Concentric mate from the link hole to the clevis hole. Width mate to center the link in the slot.",
    "img": "mt3"
   },
   {
    "d": "Concentric for the pin, then Coincident between the underside of its head and the outer face of the clevis.",
    "img": "mt4"
   },
   {
    "d": "Angle mate of 30° between the link’s long flat side and the clevis’s vertical side face. Tilt either way: the mass and Y value are the same."
   }
  ]
 },
 {
  "id": "sheetmetal",
  "title": "U-channel flat pattern",
  "level": 4,
  "kind": "sheet",
  "les": [
   "sheetmetal"
  ],
  "mat": "AISI 1020",
  "ask": "Flat length",
  "unit": "mm",
  "a": 142.19,
  "b": 140.47,
  "vary": "Change the inside bend radius to 5 mm. Outside dimensions stay the same.",
  "draw": "sheetmetal",
  "steps": [
   {
    "d": "Base Flange/Tab from an open U-shaped sketch on the Front Plane, 80 wide and 35 tall. Thickness 2 mm, extrude 70 mm Mid Plane.",
    "img": "sm3"
   },
   {
    "d": "In the PropertyManager set bend radius 3 mm and Bend Allowance to K-Factor, 0.44. Check that the material is added inside your 80 x 35 outline. Use Reverse direction if it is outside."
   },
   {
    "d": "Click Flatten, then Measure from end to end.",
    "img": "sm5"
   },
   {
    "d": "Check by hand. Each flat is the outside length minus (R + T) per bend. Each bend uses π/2 x (R + K x T)."
   }
  ]
 },
 {
  "id": "frame",
  "title": "Welded table frame",
  "level": 4,
  "kind": "weld",
  "les": [
   "weldments"
  ],
  "mat": "Plain Carbon Steel",
  "ask": "Total cut length of all 8 tubes",
  "unit": "mm",
  "a": 4080,
  "b": 4480,
  "vary": "Stretch the frame from 600 to 800 mm long.",
  "draw": "frame",
  "steps": [
   {
    "d": "3D Sketch, or a sketch on the Top Plane plus vertical lines: 600 x 400 rectangle, with a 500 mm leg down from each corner.",
    "img": "wd1"
   },
   {
    "d": "Structural Member: ISO, square tube, 40 x 40 x 4. Select the four top lines as one group. Apply corner treatment, End Miter.",
    "img": "wd2"
   },
   {
    "d": "Add the four legs as a second member, then Trim/Extend them to the underside of the top frame.",
    "img": "wd3"
   },
   {
    "d": "Right-click Cut list, Update. Open each item’s properties and add LENGTH x QUANTITY. Mitered tubes are listed at their longest edge, so 600 becomes 640."
   }
  ]
 },
 {
  "id": "beam",
  "title": "Cantilever: simulation vs hand calculation",
  "level": 4,
  "kind": "sim",
  "les": [
   "simulation"
  ],
  "mat": "6061-T6 (SS)",
  "ask": "Tip deflection",
  "unit": "mm",
  "a": 3.478,
  "b": 90.0,
  "askb": "Bending stress at the wall, from Mc/I",
  "unitb": "MPa",
  "tol": 3,
  "vary": "Now work out the peak bending stress at the wall by hand, and compare it with the stress plot a short distance away from the fixed edge.",
  "draw": "beam",
  "steps": [
   {
    "d": "Extrude a 20 x 10 section 200 mm long. Material: 6061-T6 (SS), with E = 69,000 MPa."
   },
   {
    "d": "Simulation tab, New Study, Static. Fixed Geometry on one end face. Force of 150 N on the other end face, along the 10 mm direction.",
    "img": "fe1"
   },
   {
    "d": "Mesh at the default density and Run. Open the Displacement plot (URES) and read the maximum.",
    "img": "fe2"
   },
   {
    "d": "Hand check: deflection = PL³ / 3EI with I = bh³/12 = 1,667 mm⁴. Stress = Mc/I."
   }
  ]
 },
 {
  "id": "cover",
  "title": "Blind cover for a flange",
  "level": 5,
  "kind": "part",
  "les": [
   "context",
   "relations"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 1461.16,
  "b": 1948.1,
  "vary": "Open the <b>flange</b>, not the cover. Make its outside Ø160, bolt circle Ø130 and bore Ø60. Rebuild the assembly. If your cover is really built off the flange, it updates by itself.",
  "note": "You need your finished <a href=\"#part-flange\">Hubbed pipe flange</a> for this one.",
  "draw": "cover",
  "steps": [
   {
    "t": "Disc",
    "d": "New assembly, insert the flange. Assembly tab, New Part, then click the underside of the flange. In the sketch, select the outer edge and Convert Entities. Extrude 12 mm away from the flange.",
    "f": "Boss",
    "img": "p_cover1",
    "m": 1459.33
   },
   {
    "t": "Spigot",
    "d": "Sketch on the same face. Select the bore edge, Offset Entities, 0.5 mm inward. Extrude 6 mm into the bore.",
    "f": "Boss",
    "img": "p_cover2",
    "m": 1548.72
   },
   {
    "t": "Bolt holes",
    "d": "Select all six flange hole edges, Convert Entities, Extruded Cut, Through All. No dimensions needed.",
    "f": "Cut",
    "img": "p_cover3",
    "m": 1461.16
   }
  ],
  "mesh": 1
 },
 {
  "id": "jigbase",
  "title": "Drill jig: base",
  "level": 5,
  "kind": "part",
  "les": [
   "jigs",
   "context"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 835.27,
  "b": 993.22,
  "vary": "Open the <b>plate</b> and stretch it from 120 to 150 mm, with the holes 120 apart instead of 90. Rebuild. Read the base again without editing it.",
  "note": "The workpiece is your <a href=\"#part-plate\">Slotted mounting plate</a> at its original sizes.",
  "draw": "jigbase",
  "steps": [
   {
    "t": "Base",
    "d": "New assembly, insert the plate. New Part on the underside of the plate. Select the bottom face outline, Offset Entities, 25 mm outward. Extrude 15 mm down.",
    "f": "Boss",
    "img": "p_jigbase1",
    "m": 847.46
   },
   {
    "t": "Locating pins",
    "d": "Sketch on the base top. Three Ø10 circles, each Tangent to a plate edge: two on the long front side, 80 apart, and one at the middle of the left end. Extrude 9 mm, lower than the plate.",
    "f": "Boss",
    "img": "p_jigbase2",
    "m": 853.18
   },
   {
    "t": "Guide posts",
    "d": "Two Ø12 circles, 14 out from each end and 20 off center, on opposite corners. For the end condition use Offset From Surface: 12 mm above the plate’s top face.",
    "f": "Boss",
    "img": "p_jigbase3",
    "m": 867.84
   },
   {
    "t": "Drill clearance",
    "d": "Select the four plate hole edges, Offset Entities, 3 mm outward. Cut Through All the base, so the drill exits into air.",
    "f": "Cut",
    "img": "p_jigbase4",
    "m": 835.27
   }
  ],
  "mesh": 1
 },
 {
  "id": "jigplate",
  "title": "Drill jig: bushing plate",
  "level": 5,
  "kind": "part",
  "les": [
   "jigs",
   "holes",
   "context"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 385.85,
  "b": 473.33,
  "vary": "Make the same change to the <b>plate</b>: 150 long, holes 120 apart. Rebuild and read the bushing plate again.",
  "note": "Work in the same assembly as <a href=\"#part-jigbase\">Drill jig: base</a>.",
  "draw": "jigplate",
  "steps": [
   {
    "t": "Plate",
    "d": "New Part on the top face of the workpiece. Rectangle with each side dimensioned from the part’s edge: 25 past both ends, 5 past both long sides. Extrude 12 mm up.",
    "f": "Boss",
    "img": "p_jigplate1",
    "m": 495.72
   },
   {
    "t": "Post holes",
    "d": "Two circles, Coradial with the guide posts. Cut Through All. On a real jig, add a small sliding clearance.",
    "f": "Cut",
    "img": "p_jigplate2",
    "m": 488.39
   },
   {
    "t": "Bushing holes",
    "d": "Four Ø15 circles, each Concentric with a part hole. Dimension one and set the rest Equal. Cut Through All.",
    "f": "Cut",
    "img": "p_jigplate3",
    "m": 465.49
   },
   {
    "t": "Window",
    "d": "Select the part’s slot edges, Offset Entities, 8 mm outward. Cut Through All, so you can see that the part is seated.",
    "f": "Cut",
    "img": "p_jigplate4",
    "m": 385.85
   }
  ],
  "mesh": 1
 },
 {
  "id": "weldjig",
  "title": "Weld fixture for tube tabs",
  "level": 5,
  "kind": "part",
  "les": [
   "jigs",
   "refgeo",
   "context"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 1933.78,
  "b": 1893.17,
  "vary": "Change the <b>workpiece</b>: tube Ø32 and an 18 mm gap between the tabs. The tube axis and tab hole stay put. Rebuild and read the fixture again.",
  "note": "Model the blue tube and tabs first, with the tube axis 40 above the origin. They are the workpiece.",
  "draw": "weldjig",
  "steps": [
   {
    "t": "Base",
    "d": "New Part on an assembly plane 40 below the tube axis. 180 x 90 plate, 12 thick. Its back edge is 35 behind the tube axis.",
    "f": "Boss",
    "img": "p_weldjig1",
    "m": 1535.76
   },
   {
    "t": "V blocks",
    "d": "Two blocks 20 x 50, centers 110 apart. Extrude Up To Surface, picking an assembly plane through the tube axis, 40 above the bottom.",
    "f": "Boss",
    "img": "p_weldjig2",
    "m": 1978.16
   },
   {
    "t": "Cut the V",
    "d": "Sketch on the end face: two lines at 90°, each Tangent to the tube’s outside circle, symmetric about its center. Cut Through All both blocks.",
    "f": "Cut",
    "img": "p_weldjig3",
    "m": 1879.41
   },
   {
    "t": "Tab post",
    "d": "Sketch on the base: a rectangle 20 deep, 25 to 45 in front of the tube axis. Its two sides are Collinear with the inner faces of the tabs, so it sets the gap. Extrude to 50 above the bottom.",
    "f": "Boss",
    "img": "p_weldjig4",
    "m": 1963.47
   },
   {
    "t": "Pin hole",
    "d": "Ø8, Concentric with the tab holes, through the post. A pin through both tabs and the post holds them in line.",
    "f": "Cut",
    "img": "p_weldjig5",
    "m": 1957.91
   },
   {
    "t": "Table holes",
    "d": "Four Ø9 through holes, 160 x 70.",
    "f": "Cut",
    "img": "p_weldjig6",
    "m": 1933.78
   }
  ],
  "mesh": 1
 },
 {
  "id": "tab",
  "title": "Chassis tab",
  "level": 6,
  "kind": "part",
  "les": [
   "fsaeparts",
   "relations"
  ],
  "mat": "AISI 4130 Steel",
  "rho": 7850,
  "ask": "Mass",
  "unit": "g",
  "a": 20.34,
  "b": 26.69,
  "vary": "Move the hole to 45 mm from the tube center.",
  "draw": "tab",
  "steps": [
   {
    "t": "Outline",
    "d": "Front Plane: R12 arc centered on the origin, a flat base 30 wide and 30 below it, joined by two lines Tangent to the arc. Extrude 3 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_tab1",
    "m": 24.44
   },
   {
    "t": "Cope",
    "d": "Circle Ø25, centered 35 below the origin. Cut Through All, Both. This is the tube the tab gets welded to.",
    "f": "Cut-Extrude",
    "img": "p_tab2",
    "m": 21.53
   },
   {
    "t": "Bolt hole",
    "d": "Ø8 on the origin. Cut Through All, Both.",
    "f": "Cut-Extrude",
    "img": "p_tab3",
    "m": 20.34
   }
  ],
  "mesh": 1
 },
 {
  "id": "insert",
  "title": "Threaded tube insert",
  "level": 6,
  "kind": "part",
  "les": [
   "fsaeparts",
   "revolve"
  ],
  "mat": "AISI 4130 Steel",
  "rho": 7850,
  "ask": "Mass",
  "unit": "g",
  "a": 23.82,
  "b": 29.12,
  "vary": "Make the spigot 25 mm long instead of 18.",
  "draw": "insert",
  "steps": [
   {
    "t": "Shoulder",
    "d": "Ø16 x 8, the same size as the tube outside.",
    "f": "Boss-Extrude",
    "img": "p_insert1",
    "m": 12.63
   },
   {
    "t": "Spigot",
    "d": "Ø13 x 18. It slides inside a Ø16 x 1.5 tube.",
    "f": "Boss-Extrude",
    "img": "p_insert2",
    "m": 31.38
   },
   {
    "t": "Tap drill",
    "d": "Ø6.8 all the way through, ready for an M8 tap.",
    "f": "Cut-Extrude",
    "img": "p_insert3",
    "m": 23.97
   },
   {
    "t": "Lead-in",
    "d": "1 mm x 45° chamfer on the outside of the spigot end.",
    "f": "Chamfer",
    "img": "p_insert4",
    "m": 23.82
   }
  ],
  "mesh": 1
 },
 {
  "id": "cup",
  "title": "Spherical bearing cup",
  "level": 6,
  "kind": "part",
  "les": [
   "fsaeparts",
   "revolve"
  ],
  "mat": "AISI 4130 Steel",
  "rho": 7850,
  "ask": "Mass",
  "unit": "g",
  "a": 80.5,
  "b": 117.98,
  "vary": "Make the outside Ø40 for a thicker wall.",
  "draw": "cup",
  "steps": [
   {
    "t": "Blank",
    "d": "Ø36 x 20, Mid Plane. You can also do the whole cup as one revolve.",
    "f": "Boss-Extrude",
    "img": "p_cup1",
    "m": 159.81
   },
   {
    "t": "Bearing bore",
    "d": "Ø26, 16 deep from the top.",
    "f": "Cut-Extrude",
    "img": "p_cup2",
    "m": 93.12
   },
   {
    "t": "Lip",
    "d": "Ø22 through. The 4 mm lip left at the bottom stops the bearing.",
    "f": "Cut-Extrude",
    "img": "p_cup3",
    "m": 81.19
   },
   {
    "t": "Snap ring groove",
    "d": "Ø27.6 x 1.3 wide, with its top edge 1.5 below the rim. Revolved Cut.",
    "f": "Cut-Revolve",
    "img": "p_cup4",
    "m": 80.5
   }
  ],
  "mesh": 1
 },
 {
  "id": "rocker",
  "title": "Suspension rocker (assembly)",
  "level": 6,
  "kind": "part",
  "les": [
   "asmjig",
   "mates",
   "assemblies"
  ],
  "mat": "AISI 4130 Steel",
  "rho": 7850,
  "ask": "Mass",
  "unit": "g",
  "a": 354.33,
  "b": 405.61,
  "vary": "Lengthen the long arm from 70 to 85 mm on the side plate. Both copies should update.",
  "draw": "rocker",
  "steps": [
   {
    "t": "Pivot sleeve",
    "d": "Its own part: Ø24 outside, Ø16 inside, 26 long, Mid Plane. Put its origin on the assembly origin.",
    "f": "Component",
    "img": "p_rocker1",
    "m": 51.3
   },
   {
    "t": "First side plate",
    "d": "Its own part: outline tangent to R18, R12 and R12, 4 mm thick, with Ø24, 2X Ø8 and Ø22 holes. Mate it Concentric with the sleeve and Coincident with the sleeve’s end face.",
    "f": "Component",
    "img": "p_rocker2",
    "m": 202.81
   },
   {
    "t": "Second side plate",
    "d": "Insert the same plate again. Concentric with the sleeve, Coincident with the other end face, and Concentric at one arm hole so the two plates line up.",
    "f": "Component",
    "img": "p_rocker3",
    "m": 354.33
   }
  ],
  "mesh": 1,
  "note": "An assembly of three parts: one sleeve and two copies of the same side plate."
 },
 {
  "id": "rockerjig",
  "title": "Rocker weld jig: base",
  "level": 6,
  "kind": "part",
  "les": [
   "asmjig",
   "jigs",
   "context"
  ],
  "mat": "AISI 1020",
  "rho": 7900,
  "ask": "Mass",
  "unit": "g",
  "a": 1487.95,
  "b": 1658.59,
  "vary": "The rocker’s long arm grows from 70 to 85 mm. The plate still ends 25 past the arm hole.",
  "draw": "rockerjig",
  "steps": [
   {
    "t": "Base plate",
    "d": "On a plane 10 below the rocker. 12 thick, going down. The edges sit 35 and 25 past the holes.",
    "f": "Boss-Extrude",
    "img": "p_rockerjig1",
    "m": 1478.88
   },
   {
    "t": "Bosses",
    "d": "Three Ø20 circles, Concentric with the rocker’s holes. Extrude Up To Surface: the bottom face of the rocker.",
    "f": "Boss-Extrude",
    "img": "p_rockerjig2",
    "m": 1553.34
   },
   {
    "t": "Pin holes",
    "d": "Ø16 at the pivot and Ø8 at each arm, through everything.",
    "f": "Cut-Extrude",
    "img": "p_rockerjig3",
    "m": 1500.92
   },
   {
    "t": "Table holes",
    "d": "Four Ø6.6 holes, 10 in from the edges.",
    "f": "Cut-Extrude",
    "img": "p_rockerjig4",
    "m": 1487.95
   }
  ],
  "mesh": 1,
  "note": "Build it inside your <a href=\"#part-rocker\">Suspension rocker</a> assembly, so its holes come from the rocker’s holes. Weigh only the jig base."
 },
 {
  "id": "arm",
  "title": "Lower A-arm",
  "level": 6,
  "kind": "part",
  "les": [
   "aarm",
   "weldments",
   "mates"
  ],
  "mat": "AISI 4130 Steel",
  "rho": 7850,
  "ask": "Mass",
  "unit": "g",
  "a": 414.84,
  "b": 443.12,
  "vary": "Move the outboard point out to 310 mm. The tubes and copes should update by themselves.",
  "draw": "arm",
  "steps": [
   {
    "t": "Cup on the point",
    "d": "Sketch the three points first. Place the cup with its center on the outboard point.",
    "f": "Component",
    "img": "p_arm1",
    "m": 80.5
   },
   {
    "t": "Tubes",
    "d": "Ø16 x 1.5 along each line, starting 38 from the inboard point (30 to the insert face, plus the 8 shoulder). End them with Up To Surface on the outside of the cup, which copes them.",
    "f": "Boss-Extrude",
    "img": "p_arm2",
    "m": 367.2
   },
   {
    "t": "Inserts",
    "d": "One in each tube end, shoulder tight against the tube.",
    "f": "Component",
    "img": "p_arm3",
    "m": 414.84
   }
  ],
  "mesh": 1,
  "note": "Uses your <a href=\"#part-cup\">Spherical bearing cup</a> and <a href=\"#part-insert\">Threaded tube insert</a> at their original sizes."
 },
 {
  "id": "armjig",
  "title": "A-arm weld jig",
  "level": 6,
  "kind": "part",
  "les": [
   "aarmjig",
   "jigs",
   "context"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 4893.06,
  "b": 5038.68,
  "vary": "Raise the arm plane from 40 to 60 mm above the plate bottom, for more torch room. Everything except the plate grows with it.",
  "draw": "armjig",
  "steps": [
   {
    "t": "Base plate",
    "d": "Plane 40 below the arm. 400 x 360 plate, 12 thick, with its inboard edge 40 behind the inboard points.",
    "f": "Boss-Extrude",
    "img": "p_armjig1",
    "m": 4665.6
   },
   {
    "t": "Inboard blocks",
    "d": "Rectangle 20 x 36, square to each tube. Its front face touches the insert’s end face. Extrude to 15 above the arm plane.",
    "f": "Boss-Extrude",
    "img": "p_armjig2",
    "m": 4832.78
   },
   {
    "t": "Bolt holes",
    "d": "Ø8.4, Concentric with each insert. An M8 bolt pulls the insert tight against the block.",
    "f": "Cut-Extrude",
    "img": "p_armjig3",
    "m": 4826.8
   },
   {
    "t": "Outboard post",
    "d": "Ø40 up to the bottom face of the cup, then Ø22 x 15 to locate the cup.",
    "f": "Boss-Extrude",
    "img": "p_armjig4",
    "m": 4903.27
   },
   {
    "t": "Clamp thread",
    "d": "Ø6.8 x 20 deep in the top of the post, for an M8 clamp bolt.",
    "f": "Cut-Extrude",
    "img": "p_armjig5",
    "m": 4901.31
   },
   {
    "t": "Table holes",
    "d": "Four Ø9 holes on 370 x 330.",
    "f": "Cut-Extrude",
    "img": "p_armjig6",
    "m": 4893.06
   }
  ],
  "mesh": 1,
  "note": "Build it around your <a href=\"#part-arm\">Lower A-arm</a>. The arm’s center plane sits 40 above the bottom of the plate."
 },
 {
  "id": "rotor",
  "title": "Brake rotor",
  "level": 6,
  "kind": "part",
  "les": [
   "fsaeparts",
   "patterns"
  ],
  "mat": "AISI 4130 Steel",
  "rho": 7850,
  "ask": "Mass",
  "unit": "g",
  "a": 601.65,
  "b": 620.59,
  "vary": "Use 18 instances in the vent pattern instead of 24. The outer row then turns 10°, half a step.",
  "draw": "rotor",
  "steps": [
   {
    "t": "Ring",
    "d": "Ø220 and Ø150 circles. Extrude 4 mm, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_rotor1",
    "m": 638.73
   },
   {
    "t": "One lug",
    "d": "20 wide, with a flat end 62 from the center. Merge it into the ring.",
    "f": "Boss-Extrude",
    "img": "p_rotor2",
    "m": 646.76
   },
   {
    "t": "Lug hole",
    "d": "Ø8, 68 from the center.",
    "f": "Cut-Extrude",
    "img": "p_rotor3",
    "m": 645.18
   },
   {
    "t": "Pattern the lug",
    "d": "Circular Pattern of both features, 6 instances.",
    "f": "CirPattern",
    "img": "p_rotor4",
    "m": 677.41
   },
   {
    "t": "Two vent holes",
    "d": "Ø8 at radius 86, and Ø8 at radius 98 turned half a step (7.5°).",
    "f": "Cut-Extrude",
    "img": "p_rotor5",
    "m": 674.25
   },
   {
    "t": "Pattern the vents",
    "d": "Circular Pattern, 24 instances.",
    "f": "CirPattern",
    "img": "p_rotor6",
    "m": 601.65
   }
  ],
  "mesh": 1
 },
 {
  "id": "upright",
  "title": "Front upright (simplified)",
  "level": 6,
  "kind": "part",
  "les": [
   "fsaeparts",
   "extrude",
   "relations"
  ],
  "mat": "6061 Alloy",
  "rho": 2700,
  "ask": "Mass",
  "unit": "g",
  "a": 775.38,
  "b": 717.49,
  "vary": "Open the bearing bore to Ø68. The Ø54 lip hole stays.",
  "draw": "upright",
  "steps": [
   {
    "t": "Main web",
    "d": "Front Plane: Ø80 circle on the origin joined by tangent lines to R17 arcs 105 above and below. Extrude 14, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_upright1",
    "m": 497.68
   },
   {
    "t": "Caliper arms",
    "d": "Two more tangent links to R12 arcs at 72 across, 28 up and 28 down. Extrude 14, Mid Plane.",
    "f": "Boss-Extrude",
    "img": "p_upright2",
    "m": 617.62
   },
   {
    "t": "Hub",
    "d": "Ø84 x 40, Mid Plane. It is 2 mm bigger all around than the web circle, so no faces line up by accident.",
    "f": "Boss-Extrude",
    "img": "p_upright3",
    "m": 1009.32
   },
   {
    "t": "Clevis blocks",
    "d": "34 x 40 blocks centered on the two arc centers. From the front of the web back to 40 behind center.",
    "f": "Boss-Extrude",
    "img": "p_upright4",
    "m": 1268.74
   },
   {
    "t": "Slots",
    "d": "24 tall, 38 deep from the back, so the A-arm’s bearing cup fits between two ears.",
    "f": "Cut-Extrude",
    "img": "p_upright5",
    "m": 1100.13
   },
   {
    "t": "Bearing bore",
    "d": "Ø62 x 35 deep from the front, then Ø54 through to leave a lip.",
    "f": "Cut-Extrude",
    "img": "p_upright6",
    "m": 783.91
   },
   {
    "t": "Holes",
    "d": "Ø8 down through both ears of each clevis, 22 behind center. Ø8.4 in each caliper arm.",
    "f": "Cut-Extrude",
    "img": "p_upright7",
    "m": 775.38
   }
  ],
  "mesh": 1,
  "note": "A simplified practice part with no steering arm. It is not a finished design for a car."
 }
];
