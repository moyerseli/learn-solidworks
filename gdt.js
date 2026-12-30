// GD&T data: every control, the modifiers, and the optional team keybinds.
// Symbol paths are drawn on a 24 x 24 grid. dat: does it use a datum? mod: can the tolerance take M or L?
window.SYM = { str: 'M2 12H22', flat: 'M2 18L8 6H22L16 18Z', circ: 'M12 4a8 8 0 1 0 .01 0Z', cyl: 'M12 6.5a5.5 5.5 0 1 0 .01 0ZM2 21L8 3M16 21L22 3', par: 'M5 21L12 3M12 21L19 3', perp: 'M12 3V20M3 20H21', ang: 'M21 19H3L19 5', pline: 'M3 18A9 10 0 0 1 21 18', psurf: 'M3 18A9 10 0 0 1 21 18Z', pos: 'M12 5.5a6.5 6.5 0 1 0 .01 0ZM12 1V23M1 12H23', conc: 'M12 3a9 9 0 1 0 .01 0ZM12 7.5a4.5 4.5 0 1 0 .01 0Z', sym: 'M6 6H18M2 12H22M6 18H18', run: 'M5 20L18 5M18 5l-7 3M18 5l-1.5 7.5', trun: 'M2 20H12M2 20L11 6M11 6l-5 3M11 6l-.5 6M12 20L21 6M21 6l-5 3M21 6l-.5 6' };
window.GDT = [
  { g: 'Form', note: 'Shape only. Never uses a datum.', rows: [
    { id: 'str_s', sym: 'str', n: 'Straightness', sub: 'of a surface', dat: 0, mod: 0, d: 'Each line along the surface must be straight.', use: 'Rails, long shafts, sealing edges' },
    { id: 'str_a', sym: 'str', n: 'Straightness', sub: 'of an axis', dat: 0, mod: 1, d: 'The center line of a shaft or hole may not bend out of a thin cylinder.', use: 'Pins and bolts that slide through long holes' },
    { id: 'flat_s', sym: 'flat', n: 'Flatness', sub: 'of a surface', dat: 0, mod: 0, d: 'Every point on the face lies between two parallel planes.', use: 'Gasket faces, mounting faces' },
    { id: 'flat_m', sym: 'flat', n: 'Flatness', sub: 'of a mid-plane', dat: 0, mod: 1, d: 'The middle of the thickness may not bow. The two outer faces can still vary in size.', use: 'Thin plates that slide into a slot' },
    { id: 'circ', sym: 'circ', n: 'Circularity', sub: '', dat: 0, mod: 0, d: 'Each slice across the part must be round. Slices are not compared with each other.', use: 'O-ring grooves, tapered parts' },
    { id: 'cyl', sym: 'cyl', n: 'Cylindricity', sub: '', dat: 0, mod: 0, d: 'Round, straight and untapered over the full length, all in one.', use: 'Bearing journals, precision bores' } ] },
  { g: 'Orientation', note: 'Angle to a datum. Does not set location.', rows: [
    { id: 'par_s', sym: 'par', n: 'Parallelism', sub: 'of a surface', dat: 1, mod: 0, d: 'The face stays between two planes that are parallel to the datum.', use: 'Spacers, brake disc faces' },
    { id: 'par_a', sym: 'par', n: 'Parallelism', sub: 'of an axis or mid-plane', dat: 1, mod: 1, d: 'A hole’s axis runs parallel to the datum. Add Ø to make the zone round.', use: 'The two bores of a link or rocker' },
    { id: 'perp_s', sym: 'perp', n: 'Perpendicularity', sub: 'of a surface', dat: 1, mod: 0, d: 'The face stays between two planes at exactly 90° to the datum.', use: 'Bearing shoulders, squared edges' },
    { id: 'perp_a', sym: 'perp', n: 'Perpendicularity', sub: 'of an axis or mid-plane', dat: 1, mod: 1, d: 'A hole’s axis stays inside a cylinder standing square to the datum.', use: 'Dowel holes, wheel studs' },
    { id: 'ang_s', sym: 'ang', n: 'Angularity', sub: 'of a surface', dat: 1, mod: 0, d: 'Two parallel planes tilted at the boxed angle. The tolerance is a distance, not degrees.', use: 'Wedges, dovetails' },
    { id: 'ang_a', sym: 'ang', n: 'Angularity', sub: 'of an axis or mid-plane', dat: 1, mod: 1, d: 'An angled hole’s axis stays inside a tilted zone.', use: 'Oil passages, angled bolt holes' } ] },
  { g: 'Profile', note: 'Any shape. With datums it also controls size, angle and location.', rows: [
    { id: 'pline', sym: 'pline', n: 'Profile of a line', sub: '', dat: 2, mod: 0, d: 'Each slice follows the true shape, inside a band around it.', use: 'Airfoils and extrusions, checked at sections' },
    { id: 'psurf', sym: 'psurf', n: 'Profile of a surface', sub: '', dat: 2, mod: 0, d: 'The whole surface follows the true shape, inside a band around it.', use: 'Castings, molded covers, CNC contours' } ] },
  { g: 'Location', note: 'Where a feature sits. Position does nearly all of this work.', rows: [
    { id: 'pos', sym: 'pos', n: 'Position', sub: '', dat: 1, mod: 1, d: 'The axis or mid-plane must be inside a zone centered on the exact spot given by the boxed dimensions.', use: 'Bolt patterns, dowels, slots' },
    { id: 'conc', sym: 'conc', n: 'Concentricity', sub: '', dat: 1, mod: 0, old: 1, d: 'Mid-points of opposite surface points must surround the datum axis. Very hard to measure.', use: 'Use runout or position instead' },
    { id: 'sym', sym: 'sym', n: 'Symmetry', sub: '', dat: 1, mod: 0, old: 1, d: 'The same idea for a slot or tab around a datum mid-plane.', use: 'Use position or profile instead' } ] },
  { g: 'Runout', note: 'Spin the part on its datum axis and watch the dial indicator.', rows: [
    { id: 'run', sym: 'run', n: 'Circular runout', sub: '', dat: 1, mod: 0, d: 'The needle may move this much at any one spot along the part.', use: 'Seal surfaces, pulleys' },
    { id: 'trun', sym: 'trun', n: 'Total runout', sub: '', dat: 1, mod: 0, d: 'The needle may move this much in total while it slides along the whole surface.', use: 'Bearing seats, rotors, fast shafts' } ] },
];
const mc = t => `<circle cx="12" cy="12" r="9.5"/><text x="12" y="16.4" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">${t}</text>`;
window.GMODS = [
  [mc('M'), 'Maximum material condition (MMC)', 'The size with the most metal: biggest pin, smallest hole. As the real part moves away from it, you earn bonus tolerance.'],
  [mc('L'), 'Least material condition (LMC)', 'The size with the least metal: smallest pin, biggest hole. Protects wall thickness. Bonus grows as you move away from it.'],
  ['<path d="M7 3h10v10H7zM12 13v5M8 22l4-5 4 5z"/><text x="12" y="11.2" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">A</text>', 'Datum feature', 'Marks the real face, hole or shaft that measurements start from.'],
  ['<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><text x="12" y="9.6" font-size="6.5" text-anchor="middle" fill="currentColor" stroke="none">Ø4</text><text x="12" y="19.4" font-size="6.5" text-anchor="middle" fill="currentColor" stroke="none">A1</text>', 'Datum target', 'Only this point, line or patch touches the fixture. Useful on rough castings.'],
  ['<path d="M1 6h22v12H1z"/><text x="12" y="16" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">10.8</text>', 'Basic dimension', 'An exact target with no tolerance of its own. The control frame supplies the tolerance.'],
  [mc('P'), 'Projected zone', 'The zone sticks out above the surface. Used for studs and press-fit pins, where the part above must fit.'],
  [mc('T'), 'Tangent plane', 'Only a flat plate resting on the high spots has to pass, not every point on the face.'],
  [mc('F'), 'Free state', 'Measure with no clamping. Mostly noted on flexible parts such as thin rings.'],
  [mc('I'), 'Independency', 'Turns off Rule 1 for this size, so form is no longer limited by size.'],
  ['<path d="M6 5h12l5 7-5 7H6l-5-7z"/><text x="12" y="16" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">CF</text>', 'Continuous feature', 'Treats separated pieces, such as a shaft with a groove in it, as one feature.'],
  ['<path d="M2 12h20M2 12l5-3v6zM22 12l-5-3v6z"/>', 'Between', 'The profile applies only from one labeled point to another.'],
  ['<circle cx="10" cy="13" r="6"/><path d="M1 22L22 2"/>', 'All around', 'The profile applies to the whole outline in this view.'],
  ['<circle cx="10" cy="13" r="8"/><circle cx="10" cy="13" r="4.5"/><path d="M1 22L23 1"/>', 'All over', 'The profile applies to the whole part, in every view.'],
  [mc('U'), 'Unequal profile', '0.5 U 0.2 means a 0.5 band in total, with 0.2 of it on the side that adds material.'],
];
// Optional keybinds from the team setup sheet. The last item notes the default it replaces.
window.TEAMKEYS = [
  ['Everyday', [['M', 'Measure'], ['N', 'Normal To'], ['S', 'Sketch', 'shortcut bar'], ['D', 'Smart Dimension', 'OK corner at the cursor'], ['F2', 'Image Capture']]],
  ['Draw', [['Q', 'Line'], ['Shift + Q', 'Centerline'], ['Ctrl + Q', 'Midpoint Line', 'full rebuild'], ['R', 'Corner Rectangle', 'recent files'], ['Shift + R', 'Center Rectangle'], ['Ctrl + R', '3 Point Center Rectangle', 'redraw'], ['C', 'Circle'], ['Shift + W', 'Perimeter Circle'], ['G', '3 Point Arc', 'magnifying glass'], ['Shift + G', 'Centerpoint Arc'], ['Z', 'Point (sketch)', 'zoom out'], ['Shift + Z', 'Point (reference)', 'zoom in']]],
  ['Relations', [['E', 'Make Equal'], ['H', 'Make Horizontal'], ['V', 'Make Vertical'], ['T', 'Make Tangent'], ['X', 'Make Coincident'], ['P', 'Make Perpendicular']]],
  ['Edit and build', [['Shift + T', 'Trim'], ['Shift + X', 'Convert Entities'], ['O', 'Offset Entities'], ['Shift + D', 'Construction Geometry'], ['Shift + E', 'Extruded Boss/Base'], ['Ctrl + E', 'Extruded Cut'], ['F', 'Fillet', 'zoom to fit'], ['Shift + F', 'Chamfer'], ['Shift + A', 'Hole Wizard']]],
];
