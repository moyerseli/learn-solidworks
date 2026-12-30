// Course content. Each lesson is a list of blocks the page renders in order.
// Block types: p, h, fig, steps, grid, table, list, tip, avoid, model, chart, mods, calc, keys
window.TRACKS = [
  { id: 'start', name: 'Get oriented', lessons: ['setup', 'interface', 'thinking'] },
  { id: 'sketching', name: 'Sketching', lessons: ['sketch', 'relations', 'tools'] },
  { id: 'features', name: 'Core features', lessons: ['extrude', 'revolve', 'fillets', 'holes', 'patterns', 'shell', 'refgeo'] },
  { id: 'advanced', name: 'Advanced shapes', lessons: ['sweep', 'loft', 'equations', 'weldments', 'sheetmetal', 'surfaces'] },
  { id: 'asm', name: 'Assemblies', lessons: ['mates', 'assemblies', 'context', 'jigs', 'pdm'] },
  { id: 'draw', name: 'Drawings', lessons: ['drawings', 'tolerances', 'gdt', 'gdtmods'] },
  { id: 'check', name: 'Check, fix and analyze', lessons: ['massprops', 'troubleshoot', 'simulation', 'exam'] },
  { id: 'fsae', name: 'Formula SAE', lessons: ['hardpoints', 'fsaeparts', 'asmjig', 'aarm', 'aarmjig', 'loads'] },
];

window.LESSONS = {

setup: { title: 'Install and set up', blurb: 'Get the student edition running and point it at your team’s files.', blocks: [
  { p: 'Already have SOLIDWORKS working? Skip to the four settings below. They matter most if you share files with a team.' },
  { h: 'Install' },
  { steps: [
    { t: 'Request the download', d: 'Go to <a href="https://www.solidworks.com/SEK" target="_blank" rel="noopener">solidworks.com/SEK</a>. Fill in your name and email, and pick Student. Under product information, choose Yes for already having a serial number, and select the version your team uses.' },
    { t: 'Run the installer', d: 'Open the setup file and choose Install on this computer. Enter your serial number. Your team’s technical lead or your school has it.' },
    { t: 'Upgrade or new', d: 'If an older version is installed, you choose Upgrade or Create a new installation. After an upgrade, the old version is gone.' },
    { t: 'Check the summary page', d: 'Change the install folder if your main drive is small. If you are upgrading, open Toolbox/Hole Wizard Options and choose to use the existing Toolbox.' },
    { t: 'Activate', d: 'Restart if asked, then open SOLIDWORKS. Choose Activate now, Automatically over the Internet, and enter your email.' } ] },
  { avoid: 'Everyone on a team should use the same version. Files saved in a newer year do not open normally in an older one, and you cannot save them back to every older format.' },
  { h: 'Four settings for team files' },
  { fig: 'draw/options.svg', alt: 'System Options list with four highlighted pages', cap: 'All four are under Tools, Options, on the System Options tab. This is a simplified drawing, not a screenshot.' },
  { steps: [
    { t: 'Read-only references', d: 'External References: tick “Don’t prompt to save read-only referenced documents”. Without it, saving an assembly can ask you about every part you have not checked out, and tempt you to save copies under new names.', panel: ['External References', [['Don’t prompt to save', 'On']]] },
    { t: 'Default templates', d: 'Browse to your team’s part template, assembly template and drawing template. Every new file then starts with the right units, material list and title block.', panel: ['Default Templates', [['Parts', 'Team part'], ['Assemblies', 'Team assembly'], ['Drawings', 'Size B drawing']]] },
    { t: 'Template folder', d: 'File Locations, set the drop-down to Document Templates, click Add and pick the team’s Templates folder. Its templates then appear when you click New.', panel: ['File Locations', [['Show folders for', 'Document Templates'], ['Folders', 'Team folder, Templates']]] },
    { t: 'Toolbox', d: 'Hole Wizard/Toolbox: set the folder to the team’s shared SOLIDWORKS Data folder and tick “Make this folder the default search location”. Everyone then uses the same bolts.', panel: ['Hole Wizard/Toolbox', [['Folder', 'Team folder, SOLIDWORKS Data'], ['Default search location', 'On']]] } ] },
  { tip: 'Size B (11 x 17 in) drawing sheets keep the title block and notes small. To print one on letter paper, choose Scale to Fit.' },
  { h: 'Faster keys' },
  { p: 'Default keys are fine to start with. Many student teams use a custom set that puts sketch tools under your left hand. Here is one, with the defaults it replaces.' },
  { keys: 1 },
  { avoid: 'This course teaches the default keys. If you load this set, F makes a fillet and no longer zooms to fit, S opens a sketch, and Ctrl + Q draws a line and no longer rebuilds.' },
  { h: 'Load or set keys' },
  { list: [
    'One at a time: Tools, Customize, Keyboard. Search for the command and type a key next to it.',
    'All at once from a .sldreg file: close SOLIDWORKS, open Copy Settings Wizard from the Windows Start menu, choose Restore Settings, then browse to the file. Leave Saved Views unticked, pick Current User and finish.',
    'Save your own settings first with the same wizard, using Save Settings, so you can go back.',
    'Put commands without a key, such as Mirror Entities, on mouse gestures.'] },
  { p: 'Practice them in <a href="#drills">Drills</a>.' },
 ], quiz: [
  { q: 'You save an assembly and get a pop-up for every part inside it. Which setting stops that?', o: ['Default Templates', 'Don’t prompt to save read-only referenced documents', 'File Locations', 'Toolbox folder'], a: 1, w: 'Those parts are read-only because you have not checked them out. Do not save copies.' },
  { q: 'Your team’s templates do not show up under New. What is missing?', o: ['A serial number', 'The template folder in File Locations', 'A mouse gesture', 'Toolbox'], a: 1, w: 'Add the folder under Document Templates.' } ] },

interface: { title: 'The screen and the mouse', blurb: 'Find your way around and move the model with one hand.', blocks: [
  { p: 'SOLIDWORKS looks busy, but you only use a few areas most of the time. Commands are on top, the history of your part is on the left, and the part is in the middle.' },
  { fig: 'draw/ui.svg', alt: 'Simplified map of the SOLIDWORKS window with ten numbered areas', cap: 'A simplified map of the window. Icons and spacing differ a little between versions.' },
  { list: [
    '<b>1 CommandManager.</b> The ribbon of tools.',
    '<b>2 Tabs.</b> Sketch, Features, Sheet Metal and so on. Right-click any tab to turn others on.',
    '<b>3 FeatureManager tree.</b> Every step of your part, in order. This is the most important panel.',
    '<b>4 Rollback bar.</b> Drag it up to see the part at an earlier step.',
    '<b>5 Graphics area.</b> Where you build.',
    '<b>6 Heads-up toolbar.</b> Section view, display style, hide/show.',
    '<b>7 Confirmation corner.</b> Green check accepts, red X cancels.',
    '<b>8 Triad.</b> Click an axis to look straight along it.',
    '<b>9 Task Pane.</b> Toolbox, appearances and the design library.',
    '<b>10 Units.</b> Click to switch between MMGS and IPS.' ] },
  { h: 'Drive the view with the middle button' },
  { fig: 'draw/mouse.svg', alt: 'Mouse diagram showing what each button does', cap: 'A three-button mouse matters more than a fast computer when you are learning.' },
  { h: 'Know your views' },
  { grid: [
    { img: 'img/v_front.webp', t: 'Front', d: 'Ctrl + 1' }, { img: 'img/v_top.webp', t: 'Top', d: 'Ctrl + 5' },
    { img: 'img/v_right.webp', t: 'Right', d: 'Ctrl + 4' }, { img: 'img/v_iso.webp', t: 'Isometric', d: 'Ctrl + 7' } ] },
  { tip: 'Press <kbd>S</kbd> for a small toolbar at your cursor. Press <kbd>F</kbd> to zoom to fit. Press <kbd>Ctrl</kbd> + <kbd>8</kbd> to look straight at the face or sketch you selected. Those three cover most of a normal day.' },
  { h: 'Try it' },
  { steps: [
    { t: 'Start a part', d: 'File, New, Part. Check that the lower-right corner says MMGS. If not, click it and choose MMGS.' },
    { t: 'Look around', d: 'Click Front Plane in the tree, then press Ctrl + 8. Drag with the middle button to rotate away, then press Ctrl + 7.' } ] },
 ], quiz: [
  { q: 'You want to look straight at the face you just clicked. What do you press?', o: ['Ctrl + 7', 'Ctrl + 8', 'F', 'Spacebar twice'], a: 1, w: 'Ctrl + 8 is Normal To. Ctrl + 7 is isometric and F is zoom to fit.' },
  { q: 'What does dragging the rollback bar up do?', o: ['Deletes the features below it', 'Undoes your last few clicks', 'Shows the part as it was at that step', 'Hides the tree'], a: 2, w: 'Nothing is deleted. The features below the bar are suppressed until you drag it back down.' } ] },

thinking: { title: 'How a part is built', blurb: 'Plane, sketch, feature, repeat.', blocks: [
  { p: 'Every part follows one loop. Pick a flat plane or face, draw a 2D sketch on it, turn the sketch into a 3D feature, then repeat. The tree records each step, so you can go back and change any number later.' },
  { fig: 'img/planes.webp', alt: 'The three default planes crossing at the origin', cap: 'Every new part starts with three planes and an origin. The origin never moves, so tie your first sketch to it.' },
  { steps: [
    { t: 'Sketch', d: 'A rectangle on the Top Plane, centered on the origin.', img: 'img/think1.webp' },
    { t: 'Boss', d: 'Extrude it into a plate. This first solid is called the base feature.', img: 'img/think2.webp' },
    { t: 'Cuts and fillets', d: 'Orange shows what each step added. You will see that color all through this course.', img: 'img/think3.webp' },
    { t: 'Finished', d: 'Four features, all editable. Double-click any feature to see its dimensions and change them.', img: 'img/think4.webp' } ] },
  { h: 'Three file types' },
  { table: { head: ['File', 'What it holds', 'Extension'], rows: [['Part', 'One component', '.sldprt'], ['Assembly', 'Parts put together with mates', '.sldasm'], ['Drawing', '2D sheets for the shop', '.slddrw']] } },
  { tip: '<b>Design intent</b> means the part changes the way you would expect. If a hole should stay centered, center it with a relation. Do not type half the current width, because it will be wrong as soon as the width changes.' },
  { avoid: 'Assemblies and drawings only point at part files. If you rename or move a part in File Explorer, the assembly loses it. Rename inside SOLIDWORKS, and use File, Pack and Go to copy a whole project.' },
  { h: 'Picking the first sketch' },
  { list: ['Choose the view that shows the most of the shape in one outline.', 'Draw it on the plane that makes the isometric view look right: Top for plates, Front for side profiles.', 'Keep each sketch simple. Leave fillets and holes for later features.'] },
 ], quiz: [
  { q: 'A hole must always stay in the middle of a plate. What is the best way to locate it?', o: ['Dimension it to half of today’s width', 'Drag it until it looks centered', 'Use a relation to the origin or a midpoint', 'Add it in the drawing'], a: 2, w: 'A relation keeps working when the plate changes size. A typed number does not.' },
  { q: 'You renamed bracket.sldprt in File Explorer. What happens to the assembly that uses it?', o: ['It updates automatically', 'It cannot find the part', 'It makes a copy', 'Nothing until you save'], a: 1, w: 'The assembly stores the old name and location. Rename from inside SOLIDWORKS instead.' } ] },

sketch: { title: 'Your first sketch', blurb: 'Blue, black and yellow, and why black is the goal.', blocks: [
  { p: 'A sketch is 2D geometry on a plane. SOLIDWORKS colors it to tell you whether the shape is locked down. Your goal is an all-black sketch.' },
  { steps: [
    { t: 'Draw it roughly', d: 'Sketch tab, Sketch, pick the Front Plane. Choose Corner Rectangle and start at the origin. Size does not matter yet. Lines tied to the origin are already black. Blue lines can still move.', img: 'draw/sk1.svg' },
    { t: 'Add a dimension', d: 'Smart Dimension, click the bottom line, place the number, type 80. Now only the height is free.', img: 'draw/sk2.svg' },
    { t: 'Finish defining it', d: 'Dimension the side at 50. Everything turns black and the status bar says Fully Defined.', img: 'draw/sk3.svg' } ] },
  { h: 'When you add one too many' },
  { fig: 'draw/sk4.svg', alt: 'Over defined rectangle with two 80 dimensions', cap: 'Two dimensions for one length is a conflict. Delete one, or make it driven, which turns it into a gray read-only value.' },
  { table: { head: ['Color', 'Meaning', 'What to do'], rows: [['Blue', 'Under defined', 'Drag it to see what moves, then lock that'], ['Black', 'Fully defined', 'Carry on'], ['Yellow', 'Over defined', 'Remove a repeated dimension or relation'], ['Red', 'Cannot be solved', 'Undo the last change'], ['Brown', 'Dangling: its reference is gone', 'Reattach or delete it']] } },
  { tip: 'Not sure what is still loose? Drag a blue point. Whatever moves is what needs a dimension or relation.' },
  { list: ['Click a line’s two endpoints or two parallel lines to dimension between them.', 'Click two angled lines for an angle.', 'Hold <kbd>Shift</kbd> while clicking a circle to dimension to its edge, not its center.', 'Type math straight into the box: <code>120/2-5</code> or <code>2in</code> both work.'] },
  { avoid: 'Do not use Fix to turn a sketch black. It hides the problem, and the sketch will not update when the design changes.' },
 ], quiz: [
  { q: 'Your sketch has one blue line. What does that mean?', o: ['The sketch is broken', 'That line can still move', 'The line is selected', 'The line is construction geometry'], a: 1, w: 'Blue means under defined. Drag it to see which direction is free.' },
  { q: 'You add a dimension and lines turn yellow. What went wrong?', o: ['The value is too large', 'The dimension repeats something already known', 'The sketch is open', 'The units are wrong'], a: 1, w: 'Yellow is over defined. Remove one constraint or make the new dimension driven.' } ] },

relations: { title: 'Relations', blurb: 'Geometry rules that do the work of dimensions.', blocks: [
  { p: 'A relation is a rule such as “these lines are parallel”. Good sketches use relations for shape and dimensions for size. To add one, Ctrl + click the items and pick from the popup.' },
  { grid: [
    { img: 'draw/rel_horizontal.svg', t: 'Horizontal', d: 'Line runs level. Also lines up two points.' },
    { img: 'draw/rel_vertical.svg', t: 'Vertical', d: 'Line runs straight up. Also works on points.' },
    { img: 'draw/rel_coincident.svg', t: 'Coincident', d: 'A point sits on a line, arc or point.' },
    { img: 'draw/rel_midpoint.svg', t: 'Midpoint', d: 'A point sits at the middle of a line.' },
    { img: 'draw/rel_parallel.svg', t: 'Parallel', d: 'Lines share a direction.' },
    { img: 'draw/rel_perpendicular.svg', t: 'Perpendicular', d: 'Lines meet at 90°.' },
    { img: 'draw/rel_collinear.svg', t: 'Collinear', d: 'Lines lie on the same infinite line.' },
    { img: 'draw/rel_tangent.svg', t: 'Tangent', d: 'A line or arc just touches a curve.' },
    { img: 'draw/rel_concentric.svg', t: 'Concentric', d: 'Circles share a center.' },
    { img: 'draw/rel_equal.svg', t: 'Equal', d: 'Same length or same radius.' },
    { img: 'draw/rel_symmetric.svg', t: 'Symmetric', d: 'Two items mirror about a centerline.' },
    { img: 'draw/rel_pierce.svg', t: 'Pierce', d: 'A point sits where a curve cuts the sketch plane. Used for sweeps.' } ] },
  { tip: 'Dimension one hole, then make the others Equal. Changing one number later changes all of them.' },
  { avoid: 'SOLIDWORKS adds relations while you draw. Look for the small yellow icon at your cursor. Hold <kbd>Ctrl</kbd> while drawing to stop it from snapping to something you did not mean.' },
  { h: 'See and delete relations' },
  { list: ['View, Hide/Show, Sketch Relations toggles the green icons.', 'Click an icon and press Delete to remove that relation.', 'Display/Delete Relations lists all of them, with broken ones flagged.'] },
 ], quiz: [
  { q: 'Four bolt holes should always match in size. What is the cleanest setup?', o: ['Dimension all four', 'Dimension one and make the rest Equal', 'Make them Concentric', 'Use Fix on all four'], a: 1, w: 'One dimension controls all four, so they can never disagree.' },
  { q: 'Which relation makes a straight side flow smoothly into a round end?', o: ['Coincident', 'Collinear', 'Tangent', 'Pierce'], a: 2, w: 'Tangent removes the corner where the line meets the arc.' } ] },

tools: { title: 'Sketch tools that save time', blurb: 'Trim, offset, mirror, pattern and convert.', blocks: [
  { p: 'You rarely draw a finished outline line by line. Draw something simple, then edit it with these tools. Orange shows what each tool created or crossed.' },
  { grid: [
    { img: 'draw/tool_trim.svg', t: 'Trim Entities', d: 'Use Power trim. Hold the left button and drag across anything you want gone.' },
    { img: 'draw/tool_offset.svg', t: 'Offset Entities', d: 'Copies an outline inward or outward by a set distance.' },
    { img: 'draw/tool_mirror.svg', t: 'Mirror Entities', d: 'Draw half, pick a centerline, get the other half. The halves stay symmetric.' },
    { img: 'draw/tool_fillet.svg', t: 'Sketch Fillet', d: 'Rounds a sketch corner. Prefer feature fillets unless the shape needs it here.' },
    { img: 'draw/tool_slot.svg', t: 'Slot', d: 'Click two centers and a width. Straight or curved.' },
    { img: 'draw/tool_pattern.svg', t: 'Circular Sketch Pattern', d: 'Repeats a sketch item around a point.' },
    { img: 'draw/tool_convert.svg', t: 'Convert Entities', d: 'Projects edges of the model into your sketch. They update if the model changes.' },
    { img: 'draw/tool_construction.svg', t: 'Construction geometry', d: 'Select a line and tick For construction. It guides the sketch but makes no solid.' } ] },
  { tip: 'A diagonal construction line with a Midpoint relation to the origin centers any rectangle. The Center Rectangle tool does this for you.' },
  { avoid: 'For holes and slots that repeat, pattern the feature and not the sketch. A feature pattern is faster to rebuild and easier to edit.' },
 ], quiz: [
  { q: 'You need a gasket outline that matches the edge of an existing flange. Which tool?', o: ['Trim', 'Convert Entities', 'Slot', 'Sketch Fillet'], a: 1, w: 'It projects the real edges, so the gasket follows the flange when it changes.' },
  { q: 'What happens to construction lines when you extrude the sketch?', o: ['They become thin walls', 'They are ignored', 'They cause an error', 'They become axes'], a: 1, w: 'Construction geometry only helps you position other things.' } ] },

extrude: { title: 'Extrude: boss and cut', blurb: 'The feature you will use most.', blocks: [
  { p: 'Extrude pushes a closed sketch straight out. Boss adds material and Cut removes it. The only real decision is where it should stop.' },
  { steps: [
    { t: 'Sketch the profile', d: 'Front Plane. Draw the L outline as one closed loop: 80 long, 60 tall, 15 thick on the bottom, 30 wide on the left.', img: 'img/ex1.webp' },
    { t: 'Extrude it', d: 'Features tab, Extruded Boss/Base. Mid Plane grows equally to both sides, so the part stays centered on the Front Plane.', img: 'img/ex2.webp', panel: ['Boss-Extrude1', [['From', 'Sketch Plane'], ['Direction 1', 'Mid Plane'], ['Depth', '40.00 mm']]] },
    { t: 'Sketch on a face', d: 'Click the tall face, choose Sketch, press Ctrl + 8. Draw a Ø20 circle, 40 up from the bottom, centered on the face.', img: 'img/ex3.webp' },
    { t: 'Cut through', d: 'Extruded Cut, Through All. If the wall ever gets thicker, the hole still goes through.', img: 'img/ex4.webp', panel: ['Cut-Extrude1', [['From', 'Sketch Plane'], ['Direction 1', 'Through All'], ['Flip side to cut', 'Off']]] } ] },
  { h: 'Where should it stop?' },
  { grid: [
    { img: 'img/ec1.webp', t: 'Blind', d: 'A fixed depth.' }, { img: 'img/ec2.webp', t: 'Up To Next', d: 'Stops at the next face it meets.' },
    { img: 'img/ec3.webp', t: 'Up To Surface', d: 'Stops at the face you pick.' }, { img: 'img/ec4.webp', t: 'Mid Plane', d: 'Half of the depth each way.' } ] },
  { tip: 'Use Through All for holes and Up To Surface when two features must stay flush. Use Blind only when the depth is a real design number.' },
  { avoid: 'If the check mark is grayed out or you only get a thin wall, the sketch is open. Look for a gap at a corner, or run Tools, Sketch Tools, Check Sketch for Feature.' },
  { list: ['<b>Merge result</b> joins the new material to the part. Turn it off to keep a separate body.', '<b>Thin Feature</b> gives an open sketch a wall thickness.', '<b>Draft</b> tapers the sides as it extrudes.', '<b>Selected Contours</b> lets you extrude only one region of a sketch.'] },
 ], quiz: [
  { q: 'A bolt hole must always go through a plate whose thickness may change. Which end condition?', o: ['Blind', 'Mid Plane', 'Through All', 'Offset From Surface'], a: 2, w: 'Through All follows the thickness. Blind would leave a skin if the plate got thicker.' },
  { q: 'Why choose Mid Plane for a base feature?', o: ['It rebuilds faster', 'It keeps the part symmetric about the sketch plane', 'It adds draft', 'It avoids dimensions'], a: 1, w: 'Then the default plane is already in the middle, ready for mirrors and mates.' } ] },

revolve: { title: 'Revolve', blurb: 'Anything you could make on a lathe.', blocks: [
  { p: 'Draw half of the cross-section, then spin it around an axis. Shafts, pulleys, flanges and bushings are faster as one revolve than as a stack of extruded discs.' },
  { steps: [
    { t: 'Sketch half the section', d: 'Draw a centerline for the axis first. Keep the profile on one side of it.', img: 'img/rv1.webp' },
    { t: 'Dimension as diameters', d: 'Smart Dimension: click an edge, click the centerline, then move the cursor past the centerline. The value switches from radius to diameter.', img: 'draw/rv_sketch.svg' },
    { t: 'Revolve', d: 'Features, Revolved Boss/Base. The centerline is picked for you. Shown here part of the way around.', img: 'img/rv2.webp', panel: ['Revolve1', [['Axis', 'Line1 (centerline)'], ['Direction 1', 'Blind'], ['Angle', '360.00°']]] },
    { t: 'Full turn', d: 'At 360° you have the finished blank.', img: 'img/rv3.webp' },
    { t: 'Cut a groove', d: 'Revolved Cut works the same way. Sketch a small rectangle where the groove goes.', img: 'img/rv4.webp', panel: ['Cut-Revolve1', [['Axis', 'Line1 (centerline)'], ['Angle', '360.00°']]] } ] },
  { avoid: 'The profile may touch the axis but must not cross it. Crossing gives a self-intersecting error.' },
  { tip: 'Model turned parts the way they would be machined: revolve the body, then add keyways and flats as cuts.' },
 ], quiz: [
  { q: 'Your sketch dimension reads 15, but the drawing says Ø30. How do you get a diameter?', o: ['Type 30', 'Drag the dimension to the far side of the centerline', 'Use Mirror Entities', 'Switch units'], a: 1, w: 'With the cursor past the centerline, SOLIDWORKS doubles the value and treats it as a diameter.' },
  { q: 'Which profile will fail to revolve?', o: ['One that touches the axis', 'One that is offset from the axis', 'One that crosses the axis', 'One with arcs'], a: 2, w: 'Crossing the axis would sweep the solid through itself.' } ] },

fillets: { title: 'Fillets and chamfers', blurb: 'Round and break edges in the right order.', blocks: [
  { p: 'Fillets round an edge and chamfers cut it flat. Use fillets on inside corners to reduce stress. Use chamfers on outside edges to remove sharpness or help parts slide together.' },
  { steps: [
    { t: 'Big fillets first', d: 'Select the four vertical edges, 10 mm. Ctrl is not needed: just click each one.', img: 'img/fl1.webp', panel: ['Fillet1', [['Type', 'Constant Size'], ['Items', '4 edges'], ['Radius', '10.00 mm']]] },
    { t: 'Then small ones', d: 'Click one top edge with Tangent propagation on. The whole loop is picked in one click.', img: 'img/fl2.webp', panel: ['Fillet2', [['Type', 'Constant Size'], ['Items', '1 edge'], ['Tangent propagation', 'On'], ['Radius', '4.00 mm']]] } ] },
  { h: 'Other types' },
  { grid: [
    { img: 'img/fl3.webp', t: 'Chamfer', d: 'Distance and angle, usually at 45°.' },
    { img: 'img/fl4.webp', t: 'Variable Size', d: 'The radius changes along the edge.' },
    { img: 'img/fl5.webp', t: 'Full Round', d: 'Pick three faces. The middle one becomes a full arc.' } ] },
  { tip: 'Order matters. Large radii before small, and fillets before Shell if you want the wall to stay even around corners.' },
  { avoid: 'If a fillet fails, the radius is usually bigger than a nearby face. Try a smaller value first. If the small one works, that face is your limit.' },
 ], quiz: [
  { q: 'You plan a 10 mm and a 3 mm fillet that meet at a corner. Which goes first?', o: ['3 mm', '10 mm', 'Both in one feature', 'It never matters'], a: 1, w: 'After the large fillet, the edge is smooth and the small one can run around it in one pass.' },
  { q: 'Why fillet the inside corner of an L-bracket?', o: ['It looks better', 'It spreads out stress at the corner', 'It saves weight', 'It is required for drawings'], a: 1, w: 'A sharp inside corner concentrates stress. A radius lowers the peak.' } ] },

holes: { title: 'Hole Wizard', blurb: 'Standard holes with callouts for free.', blocks: [
  { p: 'Hole Wizard makes real bolt holes. You choose the standard and size, and it fills in drill sizes, counterbores and thread data. Your drawing can then label the hole automatically.' },
  { fig: 'img/hw1.webp', alt: 'Section view through five hole types', cap: 'Common types, cut open. Counterbores fit socket-head screws, and countersinks fit flat-head screws.' },
  { steps: [
    { t: 'Set the type', d: 'Features, Hole Wizard. On the Type tab choose the hole, standard, size and end condition.', panel: ['CBORE for M8', [['Hole Type', 'Counterbore'], ['Standard', 'ANSI Metric'], ['Type', 'Socket Head Cap Screw'], ['Size', 'M8'], ['Fit', 'Normal'], ['End Condition', 'Through All']]] },
    { t: 'Place the points', d: 'Go to the Positions tab and click the face. Each point is one hole. Add dimensions and relations as in any sketch.', img: 'img/hw2.webp' },
    { t: 'Accept', d: 'The tree shows one feature with two sketches: one for positions and one for the hole shape.', img: 'img/hw3.webp' } ] },
  { h: 'Tapped holes' },
  { list: ['For a tapped hole, choose Straight Tap. The model shows the drill size with a cosmetic thread. It does not cut a real helix.', 'Rule of thumb for thread depth: 1 x diameter in steel, 1.5 to 2 x in aluminum.', 'M6 x 1 uses a 5 mm drill, M8 x 1.25 uses 6.8 mm, and M10 x 1.5 uses 8.5 mm.'] },
  { avoid: 'Use a plain Extruded Cut for bearing bores and dowel holes with special sizes. Hole Wizard is for fasteners.' },
 ], quiz: [
  { q: 'You want a socket-head screw to sit flush. Which hole?', o: ['Countersink', 'Counterbore', 'Straight Tap', 'Simple hole'], a: 1, w: 'A counterbore gives the cylindrical head a flat-bottomed pocket.' },
  { q: 'What does a tapped hole look like in the model by default?', o: ['A cut helix', 'The tap-drill hole with a cosmetic thread', 'A hole at the major diameter', 'A solid with a label'], a: 1, w: 'Real threads slow the model down and are not needed for a drawing.' } ] },

patterns: { title: 'Patterns and mirror', blurb: 'Make it once, repeat it correctly.', blocks: [
  { p: 'Build one feature well, then copy it. The original is called the seed. Change the seed and every copy changes.' },
  { h: 'Circular pattern' },
  { steps: [
    { t: 'Start with the body', d: 'A ring with a center bore.', img: 'img/pc1.webp' },
    { t: 'One seed hole', d: 'Dimension it to a construction circle for the bolt circle.', img: 'img/pc2.webp' },
    { t: 'Pattern it', d: 'Pick any round face as the axis. The gray hole is the seed.', img: 'img/pc3.webp', panel: ['CirPattern1', [['Direction 1', 'Face (cylinder)'], ['Spacing', 'Equal spacing'], ['Angle', '360.00°'], ['Instances', '8'], ['Features', 'Cut-Extrude1']]] } ] },
  { h: 'Linear pattern' },
  { steps: [
    { t: 'Seed slot', d: 'One slot near a corner.', img: 'img/pl1.webp' },
    { t: 'Two directions', d: 'Click an edge for each direction. The count includes the seed.', img: 'img/pl2.webp', panel: ['LPattern1', [['Direction 1', 'Edge, 21.00 mm, 5'], ['Direction 2', 'Edge, 12.00 mm, 4'], ['Features', 'Cut-Extrude1'], ['Instances to skip', 'None']]] } ] },
  { h: 'Mirror' },
  { steps: [
    { t: 'Build one side', d: 'The part is centered on the origin, so the Right Plane is already the middle.', img: 'img/pm1.webp' },
    { t: 'Mirror', d: 'Pick the plane, then the features to copy.', img: 'img/pm2.webp', panel: ['Mirror1', [['Mirror Face/Plane', 'Right Plane'], ['Features to Mirror', 'Boss-Extrude2']]] } ] },
  { tip: 'Need to leave one out? Open Instances to Skip and click its dot in the preview.' },
  { avoid: 'If a pattern of an Up To Surface cut fails, tick Geometry pattern to copy the exact shape, or untick it to let each copy recalculate its depth.' },
 ], quiz: [
  { q: 'You enter 6 instances in a circular pattern. How many holes do you get in total?', o: ['5', '6', '7', '12'], a: 1, w: 'The count includes the seed.' },
  { q: 'What makes a mirror easy later on?', o: ['Many small sketches', 'Centering the base feature on the origin', 'Using Blind depths', 'Sketch fillets'], a: 1, w: 'Then a default plane is already the plane of symmetry.' } ] },

shell: { title: 'Shell, draft and ribs', blurb: 'Hollow, moldable plastic-style parts.', blocks: [
  { p: 'Housings and covers follow a recipe: block, draft, fillet, shell, ribs. Following that order gives an even wall with almost no extra sketching. The part below is seen from underneath.' },
  { steps: [
    { t: 'Block', d: 'Extrude the outside size.', img: 'img/sl1.webp' },
    { t: 'Draft', d: 'Taper the walls so a molded part can release. 1° to 2° is typical. It is drawn at 5° here so you can see it.', img: 'img/sl2.webp', panel: ['Draft1', [['Type', 'Neutral plane'], ['Draft Angle', '5.00°'], ['Neutral Plane', 'Bottom face'], ['Faces to Draft', '4 side faces']]] },
    { t: 'Fillet the outside', d: 'Vertical corners first, then the top edge.', img: 'img/sl3.webp' },
    { t: 'Shell', d: 'Pick the open face to remove. Shell offsets every other face inward, so inside radii come out right automatically.', img: 'img/sl4.webp', panel: ['Shell1', [['Thickness', '2.50 mm'], ['Faces to Remove', 'Bottom face'], ['Shell outward', 'Off']]] },
    { t: 'Ribs', d: 'Sketch one open line where each rib runs. The Rib tool fills down to the wall. Keep ribs to about half or two-thirds of the wall thickness to avoid sink marks.', img: 'img/sl5.webp', panel: ['Rib1', [['Thickness', 'Both Sides'], ['T1', '1.50 mm'], ['Extrusion direction', 'Normal to Sketch']]] } ] },
  { avoid: 'Shell fails when an inside radius would drop below zero. An outside fillet of 2 mm with a 2.5 mm wall is the usual cause.' },
 ], quiz: [
  { q: 'Why add outside fillets before Shell?', o: ['Shell needs round edges', 'The inside corners then get matching radii', 'It lowers file size', 'Draft requires it'], a: 1, w: 'Shell offsets the filleted faces, so the wall keeps its thickness around the corner.' },
  { q: 'What do you sketch for a rib?', o: ['A closed rectangle', 'A single open line', 'A full triangle', 'A point'], a: 1, w: 'Rib extends the line to the walls and gives it thickness.' } ] },

refgeo: { title: 'Reference geometry', blurb: 'Planes and axes where the part has none.', blocks: [
  { p: 'When there is no flat face where you need one, make a plane. You give it references, and SOLIDWORKS says Fully defined when it has enough.' },
  { steps: [
    { t: 'Offset plane', d: 'Features, Reference Geometry, Plane. Pick a face and type a distance. Shortcut: Ctrl + drag an existing plane.', img: 'img/rg1.webp', panel: ['Plane1', [['First Reference', 'Top face'], ['Offset', '33.00 mm'], ['Message', 'Fully defined']]] },
    { t: 'Plane at an angle', d: 'Needs two references: a line to hinge on, and a face to measure the angle from.', img: 'img/rg2.webp', panel: ['Plane2', [['First Reference', 'Sketch line, Coincident'], ['Second Reference', 'Top face, 35.00°'], ['Message', 'Fully defined']]] },
    { t: 'Build on it', d: 'Sketch on the plane as if it were a face. This boss is square to the slope.', img: 'img/rg3.webp' } ] },
  { h: 'Other plane recipes' },
  { table: { head: ['You pick', 'You get'], rows: [['Two parallel faces', 'A plane midway between them'], ['Three points', 'A plane through all three'], ['A cylinder and a plane', 'A plane tangent to the cylinder'], ['A curve and its endpoint', 'A plane square to the curve, for sweeps']] } },
  { p: 'All of this also works between parts in an assembly. See <a href="#lesson-context">Build off other parts</a>.' },
  { tip: 'For an axis through a round face, use View, Hide/Show, Temporary Axes. Every cylinder already has one.' },
 ], quiz: [
  { q: 'What do you need to create a plane at 35° to a face?', o: ['The face only', 'The face and a line to hinge on', 'Three points', 'An axis only'], a: 1, w: 'The angle alone leaves the position open. The line fixes it.' },
  { q: 'You need a plane exactly midway between two parallel walls. What do you select?', o: ['One wall and an offset', 'Both walls', 'The origin', 'Three edges'], a: 1, w: 'Selecting both gives a mid-plane that stays centered if the walls move.' } ] },

sweep: { title: 'Sweep', blurb: 'Push a profile along a path.', blocks: [
  { p: 'A sweep needs a path and a profile. Use it for tubes, handles, wires, seals and springs.' },
  { steps: [
    { t: 'Path, then profile', d: 'Draw the path first and exit the sketch. Then sketch the profile on a plane square to the start of the path. Give its center a Pierce relation to the path.', img: 'img/sw1.webp' },
    { t: 'Sweep', d: 'Features, Swept Boss/Base. Pick the profile, then the path.', img: 'img/sw2.webp', panel: ['Sweep1', [['Profile', 'Sketch Profile'], ['Profile sketch', 'Sketch2'], ['Path', 'Sketch1']]] },
    { t: 'Make it a tube', d: 'Tick Thin Feature and set a wall thickness. Seen from below.', img: 'img/sw3.webp', panel: ['Sweep-Thin1', [['Profile', 'Circular Profile'], ['Diameter', '18.00 mm'], ['Thin Feature', 'One-Direction, 2.50 mm']]] },
    { t: 'Springs', d: 'Insert, Curve, Helix/Spiral makes the path from a circle. Set pitch and revolutions.', img: 'img/sw4.webp', panel: ['Helix/Spiral1', [['Defined By', 'Pitch and Revolution'], ['Pitch', '10.00 mm'], ['Revolutions', '5'], ['Start angle', '0.00°']]] } ] },
  { tip: 'For round rod or tube, choose Circular Profile. You only need the path sketch and a diameter.' },
  { avoid: 'If a bend in the path is tighter than the profile’s radius, the sweep runs into itself and fails. Use a larger path radius or a smaller profile.' },
 ], quiz: [
  { q: 'Which relation ties the profile to the path?', o: ['Tangent', 'Pierce', 'Equal', 'Collinear'], a: 1, w: 'Pierce puts the point exactly where the path passes through the profile’s plane.' },
  { q: 'A Ø20 rod sweep fails at a corner with a 6 mm centerline radius. Why?', o: ['The path is too long', 'The bend is tighter than the rod’s 10 mm radius', 'The profile is not closed', 'The path must be 3D'], a: 1, w: 'The inside of the rod would fold through itself.' } ] },

loft: { title: 'Loft and boundary', blurb: 'Blend one shape into another.', blocks: [
  { p: 'A loft connects two or more profiles on different planes. Ducts, hoppers and handles that change shape are typical.' },
  { steps: [
    { t: 'Profiles on planes', d: 'One sketch per plane. Make an offset plane for the second.', img: 'img/lf1.webp' },
    { t: 'Loft', d: 'Features, Lofted Boss/Base. Click each profile near matching corners, because SOLIDWORKS connects the points nearest your clicks.', img: 'img/lf2.webp', panel: ['Loft1', [['Profiles', 'Sketch1, Sketch2'], ['Start constraint', 'None'], ['End constraint', 'None']]] },
    { t: 'Hollow it', d: 'Shell with both ends removed makes a transition duct.', img: 'img/lf3.webp' } ] },
  { list: ['<b>Start/End constraints:</b> Normal To Profile makes the shape leave straight before it curves.', '<b>Guide curves</b> control the sides. Each must touch every profile.', '<b>Boundary Boss</b> does a similar job with finer control in both directions. Try it when a loft bulges.'] },
  { avoid: 'A twisted loft means mismatched connection points. Right-click in the graphics area, choose Show All Connectors, and drag the handles so they line up.' },
 ], quiz: [
  { q: 'Your square-to-square loft comes out twisted. What is the first thing to check?', o: ['Units', 'The connector points between profiles', 'The material', 'Draft angle'], a: 1, w: 'Clicking opposite corners joins the wrong points and twists the body.' },
  { q: 'When is a loft the right choice over a sweep?', o: ['One constant section along a curve', 'The section changes shape from end to end', 'A round rod', 'A spring'], a: 1, w: 'A sweep keeps one profile. A loft blends several.' } ] },

equations: { title: 'Equations and configurations', blurb: 'One model, many sizes.', blocks: [
  { p: 'Equations link dimensions with math. Configurations store different versions of a part in one file.' },
  { fig: 'img/cf1.webp', alt: 'Three flanges of different sizes made from one part', cap: 'One part file with three configurations.' },
  { h: 'Global variables and equations' },
  { steps: [
    { t: 'Create a variable', d: 'Tools, Equations. Under Global Variables type <code>Bore</code> and give it a value of 30.' },
    { t: 'Use it', d: 'Double-click a dimension, clear the value and type <code>="Bore"*1.5</code>. A sigma symbol appears next to linked dimensions.', panel: ['Equations', [['"Bore"', '= 30'], ['"FlangeOD"', '= "Bore" * 3'], ['"HubOD"', '= "Bore" * 1.6'], ['"BoltCount"', '= if("Bore" > 25, 6, 4)']]] },
    { t: 'Name your dimensions', d: 'Click a dimension and rename it in the PropertyManager. Then equations read like sentences and not like D1@Sketch3.' } ] },
  { h: 'Configurations' },
  { steps: [
    { t: 'Add one', d: 'Open the ConfigurationManager tab next to the tree. Right-click the part name, then Add Configuration.' },
    { t: 'Change it', d: 'Change a dimension and choose This Configuration in the drop-down. To drop a feature, right-click it and choose Suppress.' },
    { t: 'Many at once', d: 'For families of parts, right-click a dimension and choose Configure Dimension, or use Insert, Tables, Excel Design Table. Each row is one size.' } ] },
  { avoid: 'All Configurations is often the default when you edit a dimension. Check that drop-down each time, or you will change every size at once.' },
 ], quiz: [
  { q: 'You want a hole count of 4 on small sizes and 6 on large ones. What does the job?', o: ['Two part files', 'An equation with if()', 'Sketch relations', 'A mirror'], a: 1, w: 'An if() equation switches the value based on another dimension.' },
  { q: 'You changed a length and every configuration changed too. Why?', o: ['A bug', 'The edit applied to All Configurations', 'The part has no equations', 'Suppressed features'], a: 1, w: 'Pick This Configuration to limit the edit.' } ] },

weldments: { title: 'Weldments', blurb: 'Tube frames from a stick sketch.', blocks: [
  { p: 'For frames, carts and chassis, sketch only the centerlines. The Structural Member tool wraps a standard profile around each line, trims the corners and keeps a cut list.' },
  { steps: [
    { t: 'Sketch the skeleton', d: 'Insert, 3D Sketch. Press Tab to switch drawing planes. Lines on an axis get an Along X, Y or Z relation.', img: 'img/wd1.webp' },
    { t: 'Add the top frame', d: 'Weldments tab, Structural Member. Select the four top lines as one group so corners are treated together.', img: 'img/wd2.webp', panel: ['Structural Member1', [['Standard', 'iso'], ['Type', 'square tube'], ['Size', '40 x 40 x 4'], ['Groups', 'Group1 (4 lines)'], ['Apply corner treatment', 'End Miter']]] },
    { t: 'Add and trim legs', d: 'Make a second member for the legs, then use Trim/Extend against the frame.', img: 'img/wd3.webp', panel: ['Trim/Extend1', [['Corner Type', 'End Trim'], ['Bodies to trim', '4 legs'], ['Trimming boundary', 'Top frame bodies']]] },
    { t: 'Gussets', d: 'Weldments, Gusset. Pick two faces that meet, then a size and thickness.', img: 'img/wd4.webp' } ] },
  { h: 'Corner treatments' },
  { grid: [{ img: 'img/wc1.webp', t: 'End Miter', d: 'Both tubes cut at 45°. Ends are closed.' }, { img: 'img/wc2.webp', t: 'End Butt', d: 'One runs through and the other stops against it. Easier to cut.' }] },
  { tip: 'Right-click Cut list and choose Update. Each item has LENGTH, ANGLE and QUANTITY properties that feed a cut-list table in your drawing.' },
  { avoid: 'The library only ships a few sizes. Download more in the Task Pane under Design Library, SOLIDWORKS Content, Weldments. You can also save your own profile sketch as a .sldlfp file.' },
 ], quiz: [
  { q: 'What do you sketch for a welded frame?', o: ['Each tube’s full outline', 'Only the lines the tubes follow', 'The cut list', 'The weld beads'], a: 1, w: 'The profile comes from the library. You supply the path.' },
  { q: 'A 600 mm sketch line gets 40 mm tube with mitered ends, centered on the line. What length does the cut list show?', o: ['560 mm', '600 mm', '640 mm', '680 mm'], a: 2, w: 'The longest edge runs half a tube past each corner: 600 + 20 + 20.' } ] },

sheetmetal: { title: 'Sheet metal', blurb: 'Bend it on screen, then flatten it for the laser.', blocks: [
  { p: 'Sheet metal parts have one thickness and known bends, so SOLIDWORKS can unfold them. Start with sheet metal tools from the first feature.' },
  { steps: [
    { t: 'Base flange', d: 'Sheet Metal tab, Base Flange/Tab. A closed sketch makes a flat sheet. Set thickness and bend radius here for the whole part.', img: 'img/sm1.webp', panel: ['Base-Flange1', [['Thickness', '2.00 mm'], ['Bend Radius', '3.00 mm'], ['Bend Allowance', 'K-Factor, 0.44']]] },
    { t: 'Edge flange', d: 'Click an edge and drag the wall up. Set height and angle.', img: 'img/sm2.webp', panel: ['Edge-Flange1', [['Angle', '90.00°'], ['Flange Length', 'Blind, 35.00 mm'], ['Flange Position', 'Material Inside']]] },
    { t: 'Second flange', d: 'Pick the opposite edge.', img: 'img/sm3.webp' },
    { t: 'Cutouts', d: 'Extruded Cut with Link to thickness ticked, so the cut always matches the sheet.', img: 'img/sm4.webp' },
    { t: 'Flatten', d: 'Click Flatten on the Sheet Metal tab. Right-click the flat face and export to DXF for laser or waterjet cutting.', img: 'img/sm5.webp' } ] },
  { h: 'Where does the flat length come from?' },
  { p: 'Metal stretches on the outside of a bend and compresses inside. The K-factor says where the neutral line sits, as a fraction of thickness. Bend allowance = angle in radians x (R + K x T). For 90°, R 3, T 2 and K 0.44, that is 6.09 mm per bend.' },
  { avoid: 'Keep holes at least about 2 x thickness plus the bend radius away from a bend, or they will distort. Ask your shop for its K-factor and minimum flange length before you finish.' },
 ], quiz: [
  { q: 'What does the K-factor describe?', o: ['Sheet hardness', 'Where the neutral line sits through the thickness', 'The bend angle', 'The tool width'], a: 1, w: 'It is the distance to the neutral line divided by the thickness.' },
  { q: 'Two Edge Flange settings give different overall widths for the same length. Which setting is it?', o: ['Flange Position', 'K-factor', 'Bend Radius', 'Relief type'], a: 0, w: 'Material Inside keeps the wall inside the original edge. Bend Outside adds to it.' } ] },

surfaces: { title: 'Surfaces', blurb: 'For shapes that solids cannot reach.', blocks: [
  { p: 'A surface is a skin with no thickness. You build the outside shape one face at a time, sew the faces together, then turn the result into a solid. Learn this after you are comfortable with lofts.' },
  { steps: [
    { t: 'Curves', d: 'Open sketches on separate planes.', img: 'img/sf1.webp' },
    { t: 'Surface', d: 'Surfaces tab, Lofted Surface or Boundary Surface through the curves.', img: 'img/sf2.webp', panel: ['Surface-Loft1', [['Profiles', 'Sketch1, Sketch2, Sketch3'], ['Start constraint', 'None']]] },
    { t: 'Thicken', d: 'Insert, Boss/Base, Thicken turns the skin into a real panel.', img: 'img/sf3.webp', panel: ['Thicken1', [['Surface', 'Surface-Loft1'], ['Direction', 'Side 2'], ['Thickness', '3.00 mm']]] } ] },
  { h: 'The tools you will use most' },
  { table: { head: ['Tool', 'What it does'], rows: [['Filled Surface', 'Patches a hole, matching the faces around it'], ['Trim Surface', 'Cuts one surface with another'], ['Knit Surface', 'Sews faces together. A closed set can become a solid'], ['Offset Surface', 'Copies a face at a distance. Zero is a handy way to copy it'], ['Replace Face', 'Swaps a face on a solid for your surface'], ['Delete Face', 'Removes a bad face and can patch it']] } },
  { tip: 'Turn on Zebra Stripes (Evaluate tab) to judge smoothness. Stripes that meet but kink are tangent. Stripes that flow through are curvature continuous.' },
 ], quiz: [
  { q: 'You have six surfaces that form a closed box. How do you make a solid?', o: ['Shell', 'Knit Surface with Create solid', 'Trim', 'Mirror'], a: 1, w: 'Knit joins the edges. If there are no gaps it can fill the inside.' },
  { q: 'What thickness does a surface body have?', o: ['0', '0.1 mm', 'Sheet thickness', 'It varies'], a: 0, w: 'It is only a skin until you thicken or knit it into a solid.' } ] },

mates: { title: 'Assemblies and mates', blurb: 'Put parts together so they move correctly.', blocks: [
  { p: 'A free part can move in six ways: three slides and three rotations. Each mate removes some. Leave free only the motion that the real thing has.' },
  { steps: [
    { t: 'Insert the first part', d: 'File, New, Assembly. Pick the clevis and click the green check without clicking in the window. It lands on the origin and becomes fixed, marked (f). Then insert the others.', img: 'img/mt1.webp' },
    { t: 'Concentric', d: 'Ctrl + click the link’s hole and the clevis’s hole, then choose Concentric from the popup. The link can still slide and spin.', img: 'img/mt2.webp', panel: ['Concentric1', [['Mate Selections', 'Face (link), Face (clevis)'], ['Mate type', 'Concentric'], ['Lock Rotation', 'Off']]] },
    { t: 'Width', d: 'Under Advanced, Width centers one pair of faces between another pair. No measuring is needed.', img: 'img/mt3.webp', panel: ['Width1', [['Width selections', '2 slot faces'], ['Tab selections', '2 link faces'], ['Constraint', 'Centered']]] },
    { t: 'Coincident', d: 'Pin: Concentric to the hole, then Coincident from the underside of the head to the clevis. Drag the link. It should swing and do nothing else.', img: 'img/mt4.webp' } ] },
  { h: 'Which mate?' },
  { table: { head: ['Mate', 'Use it for'], rows: [['Coincident', 'Faces touching, or planes lined up'], ['Concentric', 'Pins, bolts, shafts and bearings'], ['Parallel / Perpendicular', 'Orientation only, position left free'], ['Distance / Angle', 'A set gap or tilt'], ['Width', 'Centering between two faces'], ['Limit distance / angle', 'Travel with end stops'], ['Slot, Gear, Rack Pinion, Screw', 'Real mechanical motion']] } },
  { tip: 'Hold <kbd>Alt</kbd> and drag a part by a face or edge onto its mating face. SOLIDWORKS adds the mate for you.' },
  { avoid: 'A pin with nothing stopping its spin shows (-) in the tree. That is fine. Chasing fully defined fasteners wastes time.' },
 ], quiz: [
  { q: 'A bolt has only a Concentric mate to its hole. What can it still do?', o: ['Nothing', 'Slide along and spin about the axis', 'Only spin', 'Move sideways'], a: 1, w: 'Concentric removes four of the six freedoms.' },
  { q: 'What does (f) next to a part mean?', o: ['Failed', 'Fixed in place', 'Flexible', 'Fully mated'], a: 1, w: 'The first part is fixed automatically. Right-click to float it.' } ] },

assemblies: { title: 'Working in assemblies', blurb: 'Fasteners, checks, exploded views and big projects.', blocks: [
  { p: 'Once parts are mated, use the assembly to find problems before anything is made.' },
  { h: 'Check for clashes' },
  { fig: 'img/ax2.webp', alt: 'Clevis with an oversize pin and the overlapping volume in red', cap: 'Evaluate, Interference Detection, Calculate. This pin is larger than its hole, and the overlap shows in red.' },
  { list: ['Press-fits and cosmetic threads report as interference too. Select them and choose Ignore.', 'Move Component with Collision Detection stops a part when it hits another. Use it to check travel.', 'Section View cuts through the whole assembly. Use it to see inside.'] },
  { h: 'Exploded view' },
  { fig: 'img/ax1.webp', alt: 'Exploded clevis assembly with three numbered parts', cap: 'Assembly tab, Exploded View. Drag parts along the arrows, then add explode lines. It feeds straight into assembly drawings.' },
  { h: 'Add hardware quickly' },
  { list: ['Turn on SOLIDWORKS Toolbox in Tools, Add-Ins. Drag a bolt onto a hole edge and it sizes and mates itself.', 'Insert, Component Pattern, Pattern Driven repeats a bolt using the hole pattern already in the part.', 'Copy with Mates places another copy and asks only for the new faces.'] },
  { h: 'Keep big assemblies healthy' },
  { list: ['Group parts into subassemblies that match how it is really built.', 'Mate to planes and to one main part. Long chains of mates are slow and break easily.', 'Open large files in Lightweight or Large Design Review mode.', 'A subassembly acts as one rigid block. Set it to Flexible in Component Properties if it needs to move.'] },
  { h: 'Editing in context' },
  { p: 'You can also design one part while looking at its neighbors, and use their faces and edges directly. The next lesson, <a href="#lesson-context">Build off other parts</a>, covers this step by step.' },
 ], quiz: [
  { q: 'Interference Detection flags a bearing pressed into its housing. What should you do?', o: ['Shrink the bearing', 'Ignore it, because the fit is intentional', 'Delete the mate', 'Suppress the housing'], a: 1, w: 'A press fit overlaps by design. Mark it ignored so real clashes stand out.' },
  { q: 'A hinge subassembly will not swing in the main assembly. Why?', o: ['Subassemblies are rigid by default', 'It needs more mates', 'It has no material', 'The hinge is lightweight'], a: 0, w: 'Set it to Flexible in Component Properties.' } ] },

context: { title: 'Build off other parts', blurb: 'Use planes, axes and edges from one part to create the next.', blocks: [
  { p: 'In an assembly you can design a new part directly on top of an existing one. You borrow its faces, edges and axes as reference geometry and do not retype any numbers. When the first part changes, the second one follows. SOLIDWORKS calls this working in context, or top-down design.' },
  { p: 'Example: an adapter plate that bolts to a motor mount.' },
  { steps: [
    { t: 'Start the part on a face', d: 'Assembly tab, the arrow under Insert Components, New Part. Click the face it should sit on. A sketch opens there, and an InPlace mate holds the new part to that face. You do not add any other mates.', img: 'img/ct1.webp' },
    { t: 'Borrow the edges', d: 'The other parts can turn transparent while you edit. Click the bore and bolt hole edges, then Convert Entities. Sketch the outside shape yourself.', img: 'img/ct2.webp', panel: ['Convert Entities', [['Entities to Convert', '5 edges (Motor mount)'], ['Select chain', 'Off']]] },
    { t: 'Make the feature', d: 'Extrude it 10 mm. Then click the confirmation corner, or Edit Component again, to go back to the assembly.', img: 'img/ct3.webp', panel: ['Boss-Extrude1 ->', [['Direction 1', 'Blind'], ['Depth', '10.00 mm']]] },
    { t: 'Test it', d: 'Open the mount, change the bore from 38 to 50, then return to the assembly and rebuild. The adapter bore changes too.', img: 'img/ct4.webp' } ] },
  { tip: 'In the new part, the Front Plane is the face you clicked. Think about that before you pick, because it sets which way the part faces when you open it alone.' },
  { h: 'Reference geometry between parts' },
  { p: 'Edges are not always enough. Make planes and axes from the other part with Reference Geometry, the same tool you use inside one part.' },
  { grid: [
    { img: 'img/xr1.webp', t: 'Mid-plane between two faces', d: 'Pick both inner faces. The plane stays centered in the slot. Use it to mirror or center a part.' },
    { img: 'img/xr2.webp', t: 'Axis through a hole', d: 'Axis, Cylindrical/Conical Face. Use it to line up a pin, a pattern or a plane.' },
    { img: 'img/xr3.webp', t: 'Offset from a face', d: 'Pick the face and a distance. Use it to leave a gap for a weld, a washer or a tool.' },
    { img: 'img/xr4.webp', t: 'Tangent to a tube', d: 'Pick the round face and a flat plane to be parallel to. Use it to sit something on a tube.' } ] },
  { h: 'Where does the plane live?' },
  { table: { head: ['When you make it', 'It belongs to', 'Best for'], rows: [['Editing the assembly', 'The assembly', 'Layout planes that several parts share'], ['Editing a part (Edit Component is on)', 'That part, linked to the other one', 'Geometry only that part needs']] } },
  { avoid: 'Check the tree before you sketch or add a plane. The part you are editing is shown in blue text. It is very easy to add a feature to the wrong part.' },
  { h: 'Ways to link to another part' },
  { table: { head: ['Tool', 'What it gives you'], rows: [['Convert Entities', 'An exact copy of the edge'], ['Offset Entities', 'The edge plus a gap, for clearance or a border'], ['Concentric, Tangent, Collinear', 'Your own geometry, positioned by theirs'], ['Up To Surface', 'A height that stops at their face'], ['Offset From Surface', 'The same, with a gap'], ['Smart Dimension to their edge', 'A set distance from their part']] } },
  { h: 'Reading the arrows' },
  { p: 'A link to another file is an external reference. The tree marks it after the name.' },
  { table: { head: ['Symbol', 'Meaning'], rows: [['<code>-&gt;</code>', 'Linked and up to date'], ['<code>-&gt;?</code>', 'Out of context: open the assembly it was made in to update it'], ['<code>-&gt;*</code>', 'Locked: stops updating until you unlock it'], ['<code>-&gt;x</code>', 'Broken: never updates again']] } },
  { list: [
    'Right-click a part and choose External References to see every link, then lock or break them.',
    'Prefer Lock over Break. A lock can be undone. A break cannot.',
    'Link in one direction only: finished part to new part. If A drives B and B drives A, every rebuild shifts something.',
    'Link to stable faces and holes, not to fillet edges that may disappear.',
    'If you delete a feature you linked to, the link dangles. If you add a new hole, Convert Entities does not pick it up. Add it yourself.'] },
  { tip: 'New parts start inside the assembly file and show in [square brackets]. Right-click, Save Part (in External File) when you want a separate file.' },
 ], quiz: [
  { q: 'A gasket must always match a cover’s outline with a 1 mm gap. Which tool links them?', o: ['Smart Dimension on a rectangle', 'Offset Entities on the cover’s edge', 'Copy with Mates', 'Mirror'], a: 1, w: 'Offset Entities keeps both the shape and the gap when the cover changes.' },
  { q: 'A feature shows ->? after its name. What should you do?', o: ['Delete it', 'Open the assembly where the link was made', 'Break the reference', 'Change the material'], a: 1, w: 'It is out of context. The link can only update when that assembly is open.' },
  { q: 'You want a plane centered in a slot on another part. What do you pick?', o: ['The two slot side faces', 'The slot bottom', 'One face and half the width', 'The part origin'], a: 0, w: 'Two parallel faces give a mid-plane that stays centered if the slot gets wider.' } ] },

jigs: { title: 'Design a jig around a part', blurb: 'Locate it, hold it, guide the tool.', blocks: [
  { p: 'A jig or fixture holds a part in the same spot every time. A jig also guides the tool, like a drill bushing does. You already have the part, so let it define the jig: every feature below is linked to the workpiece, using the tools from <a href="#lesson-context">the last lesson</a>.' },
  { fig: 'img/jg0.webp', alt: 'Exploded drill jig showing base, workpiece, bushing plate and bushings', cap: 'A drill jig for the slotted mounting plate. The workpiece is blue.' },
  { h: 'Plan the contact points first' },
  { fig: 'img/jg1.webp', alt: 'Workpiece with three supports below, two stops on the long side and one on the end', cap: 'The 3-2-1 rule. Three points underneath, two on the longest side and one on the end stop all movement without fighting each other.' },
  { avoid: 'Do not trap the part between fixed stops on both sides. Real parts vary in size, so one will jam and the next will rattle. Put stops on one side and clamp toward them.' },
  { h: 'Build it step by step' },
  { steps: [
    { t: 'Base', d: 'New assembly. Insert the workpiece first so it is fixed at the origin. New Part on its underside. Select the outline, Offset Entities, 25 mm outward. Extrude 15 mm down.', img: 'img/jg2.webp', panel: ['Offset Entities', [['Distance', '25.00 mm'], ['Reverse', 'Off'], ['Select chain', 'On']]] },
    { t: 'Locating pins', d: 'Sketch Ø10 circles on the base and add a Tangent relation to the workpiece edge. Two go on the long side, one on the end. Keep them shorter than the part so the bushing plate can sit flat.', img: 'img/jg3.webp', panel: ['Boss-Extrude2 ->', [['Direction 1', 'Blind'], ['Depth', '9.00 mm'], ['Merge result', 'On']]] },
    { t: 'Guide posts and clearance', d: 'Two posts on opposite corners position the top plate. Under each hole, offset the part’s hole edge 3 mm outward and cut through, so the drill does not hit the base and chips fall out.', img: 'img/jg4.webp', panel: ['Boss-Extrude3 ->', [['Direction 1', 'Offset From Surface'], ['Face', 'Workpiece top'], ['Offset', '12.00 mm']]] },
    { t: 'Bushing plate', d: 'Second New Part, on top of the workpiece. Make the Ø15 holes Concentric with the part’s holes. That one relation is the whole point of the jig.', img: 'img/jg5.webp' },
    { t: 'Window and bushings', d: 'Cut a window so you can see that the part is seated. Press in drill bushings: a 10 mm bushing is Ø15 outside. Hardened steel takes the wear and the plate does not.', img: 'img/jg6.webp' },
    { t: 'Prove the links', d: 'Open the workpiece, make it 30 mm longer and move its holes. Rebuild the assembly. If something stays behind, it was typed in and not linked.', img: 'img/jg7.webp' } ] },
  { h: 'Step through it in 3D' },
  { model: 'jigasm', fallback: 'img/jg6.webp', say: 'Drag the bar to build the jig up one piece at a time.' },
  { h: 'Real-world gaps' },
  { p: 'Your links give exact contact. Add clearance on purpose where things must slide or come apart.' },
  { table: { head: ['Where', 'Starting point'], rows: [['Pin the part pushes against', 'Tangent, no gap'], ['Pin that goes into a hole in the part', '0.05 to 0.1 mm smaller than the hole'], ['Guide post in its plate', 'Sliding fit, such as H7/g6'], ['Drill bushing in its plate', 'Press fit, such as H7/p6'], ['Bushing to workpiece', 'About half to one drill diameter if chips need to escape, or touching for best accuracy'], ['3D printed jig', '0.2 to 0.3 mm per side, then test']] } },
  { p: 'Working from a whole assembly instead of one part? <a href="#lesson-asmjig">Make an assembly, then its jig</a> goes through that from start to finish.' },
  { h: 'Weld fixtures' },
  { fig: 'img/p_weldjig6.webp', alt: 'Weld fixture with two V blocks holding a tube and a post holding two tabs', cap: 'V blocks center a tube of any size on one plane. The post sets the gap between two tabs, and a pin keeps their holes in line.' },
  { list: [
    'Locate from what matters. For suspension tabs, that is the bolt hole and the gap, not the outside edge.',
    'Leave room for the torch, and keep locators away from the weld bead.',
    'Make sure the finished part can still come out. Welds shrink and grip the fixture, so use pins you can pull.',
    'Tack everything in the fixture first, then weld in an order that balances the heat.'] },
  { h: 'Check before you make it' },
  { list: ['Interference Detection: only contact, no overlap.', 'Drag the workpiece out by hand with Collision Detection on. Does it clear the pins?', 'Can it go in backward or upside down? If so, add a pin that blocks the wrong way.', 'Is there space for clamps, fingers and the drill chuck?'] },
  { tip: 'When the jig is ready to make, lock its external references. A later change to the part will then not change a jig that is already cut.' },
 ], quiz: [
  { q: 'What does 3-2-1 describe?', o: ['Bolt sizes', 'Contact points on three faces of the part', 'The number of clamps', 'The tightening order'], a: 1, w: 'Three underneath, two on the long side and one on the end.' },
  { q: 'How should bushing holes be located?', o: ['Dimensioned from the jig’s edge', 'Concentric with the workpiece’s holes', 'Dragged into place', 'Patterned at the same spacing'], a: 1, w: 'The relation guarantees that the jig matches the part, even after a change.' },
  { q: 'Why put a clearance hole in the base under each drilled hole?', o: ['To save weight', 'So the drill breaks into air and chips can fall', 'To bolt the jig down', 'For inspection'], a: 1, w: 'Without it, the drill cuts the base and packed chips lift the part.' } ] },

pdm: { title: 'Share files with PDM', blurb: 'Check out, edit, check in. No more bracket_final_v3.', blocks: [
  { p: 'PDM (product data management) keeps one master copy of every file in a vault. Only one person can edit a file at a time, and every version is kept. The folder looks like a normal one in File Explorer.' },
  { fig: 'draw/pdm.svg', alt: 'Files move from the vault to your computer and back in four steps', cap: 'The four steps you repeat every time you work.' },
  { steps: [
    { t: 'Get the latest', d: 'Right-click the folder or assembly, Get Latest Version. Do this every time you sit down, or you may design around last week’s parts.' },
    { t: 'Check out', d: 'Right-click only the files you will change, then Check Out. A file you have not checked out opens read-only.' },
    { t: 'Work', d: 'Edit and save as usual. Your saves stay on your computer until you check in.' },
    { t: 'Check in', d: 'Right-click, Check In, and write a short comment such as “Moved lower mount 4 mm up for clearance”. Others can now see it and edit the file.' } ] },
  { h: 'Good habits' },
  { list: [
    'Check in before you leave. A checked-out file blocks everyone else.',
    'Check out one part, not the whole car.',
    'Rename and move files inside the vault view, so assemblies keep their links.',
    'Undo Check Out throws away your changes and goes back to the vault’s version.',
    'Made a mistake last week? Use History or Get Version to open an older version.'] },
  { h: 'First-time setup' },
  { p: 'Ask your team before you install anything. Some teams give you the vault through a different tool, or do not want the PDM client installed at all.' },
  { steps: [
    { t: 'Install the client', d: 'In the SOLIDWORKS installer, tick SOLIDWORKS PDM Client on the product selection page.' },
    { t: 'Get access', d: 'Your PDM admin gives you an account, the server name and, if the server is private, a VPN connection. Connect to the VPN first.' },
    { t: 'Add the vault', d: 'Open View Setup from the Start menu. Add the server, sign in, pick the vault and choose where the folder should go. A short path directly under C: works best.' },
    { t: 'Open it', d: 'Open the new vault folder in File Explorer and sign in with your own account.' } ] },
  { avoid: 'Never put server names, VPN keys or passwords in a shared document, a chat or a public site. Use your own account and a password manager.' },
 ], quiz: [
  { q: 'A teammate cannot edit a part you worked on yesterday. What did you forget?', o: ['To save', 'To check it in', 'To rename it', 'To get the latest version'], a: 1, w: 'It stays locked to you until you check it in.' },
  { q: 'You only want to look at an assembly. What do you do?', o: ['Check out everything', 'Get Latest Version', 'Undo Check Out', 'Copy it to your desktop'], a: 1, w: 'That gives you a current read-only copy and leaves the files free for others.' } ] },

drawings: { title: 'Drawings', blurb: 'Tell the shop exactly what to make.', blocks: [
  { p: 'A drawing is a set of linked views of the model. Change the part and the views and dimensions update. Your job is to show enough that nobody has to guess.' },
  { fig: 'draw/sheet.svg', alt: 'Example drawing sheet with labeled view types', cap: 'View types on one sheet. This layout is third angle, the US standard: the top view sits above the front view.' },
  { steps: [
    { t: 'Start the drawing', d: 'From the part: File, Make Drawing from Part. Pick a sheet size. In Sheet Properties, check Third angle.' },
    { t: 'Place views', d: 'Drag in a front view, then move the mouse up and right to project the others. Add an isometric.' },
    { t: 'Show the inside', d: 'Use a Section View instead of dimensioning to hidden lines. Use a Detail View for small features.' },
    { t: 'Dimension', d: 'Annotation tab, Model Items imports the dimensions you modeled with. Add the rest with Smart Dimension.' },
    { t: 'Hole callouts', d: 'Hole Callout reads size, depth and quantity straight from Hole Wizard.' },
    { t: 'Center marks and title block', d: 'Add center marks and centerlines. Fill in material, finish, units and tolerance.' } ] },
  { h: 'Dimensioning habits' },
  { list: ['Give each size once, in the view where its shape is clearest.', 'Dimension from the faces that matter in use. Do not build long chains, because the error adds up.', 'Keep dimensions off the part and line them up.', 'Do not dimension to hidden lines.', 'Diameters for full circles, radii for arcs.'] },
  { h: 'Assembly drawings' },
  { p: 'Insert the exploded view, then Tables, Bill of Materials. Auto Balloon numbers the parts to match the table.' },
  { tip: 'Save a sheet with your title block as a template (.drwdot). You only set it up once.' },
 ], quiz: [
  { q: 'In third angle projection, where does the view from the right side go?', o: ['Left of the front view', 'Right of the front view', 'Above it', 'Below it'], a: 1, w: 'Each view sits on the side you are looking from. First angle is the opposite.' },
  { q: 'An internal bore needs dimensions. What is the best view?', o: ['Front view with hidden lines', 'Isometric view', 'Section view', 'Detail view'], a: 2, w: 'A section turns hidden edges into visible ones you can dimension.' } ] },

tolerances: { title: 'Fits, tolerances and GD&T', blurb: 'How close is close enough.', blocks: [
  { p: 'Nothing is made to the exact size. A tolerance says how far off is still fine. Tight tolerances cost money, so use them only where parts fit or move.' },
  { table: { head: ['Need', 'Typical choice', 'Example'], rows: [['Bolt passes through', 'Clearance hole', 'Ø6.6 for M6, Ø9 for M8'], ['Shaft slides or turns', 'H7/g6', 'Ø20: about 0.007 to 0.041 mm clearance'], ['Locates, can be assembled by hand', 'H7/h6', 'Ø20: 0 to 0.034 mm clearance'], ['Pressed together', 'H7/p6', 'Ø20: about 0.001 to 0.035 mm interference']] } },
  { p: 'In a drawing, click a dimension and choose a type under Tolerance/Precision: Bilateral, Symmetric, Limit or Fit. With Fit you type H7 and SOLIDWORKS looks up the numbers.' },
  { h: 'Geometric tolerances' },
  { fig: 'draw/gdt.svg', alt: 'Feature control frame for position with an explanation, plus seven common symbols', cap: 'Size tolerances control how big. Geometric tolerances control shape and location.' },
  { steps: [
    { t: 'Place datums', d: 'Annotation, Datum Feature. Pick the faces the part really sits on. A is the main one.' },
    { t: 'Add the frame', d: 'Annotation, Geometric Tolerance. Choose the symbol, the zone size and the datums.' },
    { t: 'Box the true position', d: 'Dimensions that locate a position-controlled hole become Basic, shown in a box. Their tolerance comes from the frame.' } ] },
  { p: 'The full set is in <a href="#lesson-gdt">GD&T symbols</a>.' },
  { avoid: 'Do not put ±0.01 on everything. A loose default in the title block plus a few tight callouts gives a cheaper part that works better.' },
 ], quiz: [
  { q: 'A dimension has a box around it on a drawing. What is it?', o: ['A reference dimension', 'A basic dimension: exact, with the tolerance given in a frame', 'An inspection dimension', 'A maximum'], a: 1, w: 'The feature control frame carries the tolerance.' },
  { q: 'Which control fits a bolt pattern best?', o: ['Flatness', 'Position', 'Runout', 'Circularity'], a: 1, w: 'Position controls where each hole axis sits relative to the datums.' } ] },

gdt: { title: 'GD&T symbols', blurb: 'All 14 symbols, what each one controls, and which need a datum.', blocks: [
  { p: 'Plus and minus dimensions control size. GD&T (geometric dimensioning and tolerancing) controls shape, angle and location. Each symbol creates a zone, and the real surface or axis has to stay inside it.' },
  { h: 'Read the frame left to right' },
  { fig: 'draw/gdt_frame.svg', alt: 'Feature control frame with seven labeled parts', cap: 'In words: the hole’s axis must be within a Ø0.2 circle around its true position, when the hole is at its smallest, measured from A, then B, then C.' },
  { h: 'Surface or axis?' },
  { p: 'Where the frame attaches changes its meaning. This is the most common mistake.' },
  { table: { head: ['Frame placed', 'Controls'], rows: [['Leader pointing at the surface', 'The surface itself'], ['Under or next to the size dimension', 'The axis or mid-plane'], ['Ø in front of the tolerance', 'A round zone around an axis']] } },
  { h: 'The chart' },
  { p: 'Left of each picture is what you see on the drawing. Right is what it means. Blue is the zone and orange is the real part, exaggerated.' },
  { chart: 1 },
  { tip: 'Stuck on which to use? Holes and slots: position. Curved or cast surfaces: profile. Spinning parts: runout. Faces that seal or bolt together: flatness, then parallelism or perpendicularity.' },
  { h: 'Add it in SOLIDWORKS' },
  { steps: [
    { t: 'Mark the datums', d: 'Annotation tab, Datum Feature. Click the face for a surface datum. Click the size dimension to make an axis or mid-plane the datum.' },
    { t: 'Add the frame', d: 'Annotation tab, Geometric Tolerance. Click the surface or the dimension, then choose the symbol, tolerance and datums.' },
    { t: 'Box the location', d: 'Select the dimensions that locate the hole. In the PropertyManager, set Tolerance Type to Basic.' } ] },
  { p: 'Test yourself in <a href="#drills">Drills</a>. For a printable chart, see <a href="https://www.gdandtbasics.com" target="_blank" rel="noopener">GD&T Basics</a>.' },
 ], quiz: [
  { q: 'Which group never uses a datum?', o: ['Form', 'Orientation', 'Location', 'Runout'], a: 0, w: 'Straightness, flatness, circularity and cylindricity compare a feature only with its own perfect shape.' },
  { q: 'A flatness frame sits right under a 10 ±0.05 thickness dimension. What does it control?', o: ['The top face', 'The mid-plane of the thickness', 'Both faces', 'The hole'], a: 1, w: 'Next to the size dimension means the feature of size, so its mid-plane.' },
  { q: 'A shaft shoulder must be square to the shaft’s axis. Which symbol?', o: ['Flatness', 'Circularity', 'Perpendicularity', 'Profile of a line'], a: 2, w: 'It holds the face at 90° to the datum axis.' } ] },

gdtmods: { title: 'Bonus tolerance and modifiers', blurb: 'Get more tolerance for free when the fit allows it.', blocks: [
  { h: 'Rule 1: size limits shape' },
  { fig: 'draw/gdt_rule1.svg', alt: 'A bent shaft inside its envelope and a bent hole around a perfect pin', cap: 'At its maximum material size, a feature must have perfect form. So a plus and minus size already limits how bent it can be.' },
  { h: 'Rule 2: size does not matter unless you say so' },
  { p: 'With no letter in the frame, the tolerance stays the same whatever the feature’s real size. This is called regardless of feature size (RFS).' },
  { h: 'M gives you a bonus' },
  { p: 'Think of a bolt through a hole. If the hole comes out bigger, the bolt has more room, so the hole can sit further off and still fit. M lets you use that room.' },
  { table: { head: ['Hole Ø10.0 to Ø10.3, position Ø0.2 with M', 'Bonus', 'Allowed in total'], rows: [['Measures 10.0 (smallest hole, MMC)', '0', 'Ø0.2'], ['Measures 10.1', '0.1', 'Ø0.3'], ['Measures 10.3 (biggest hole)', '0.3', 'Ø0.5']] } },
  { list: ['<b>Bonus</b> = how far the real size is from MMC (or from LMC, with L).', '<b>Total</b> = stated tolerance + bonus.', '<b>Bolts that just need to fit:</b> use M.', '<b>Thin wall next to a hole:</b> use L.', '<b>Bearings, dowels, precise location:</b> use neither.'] },
  { h: 'Virtual condition: the worst case' },
  { p: 'This is the boundary the mating part must clear. It never changes, so you can build a simple go gauge to it.' },
  { table: { head: ['Feature', 'With M', 'With L'], rows: [['Hole', 'Smallest hole - tolerance', 'Biggest hole + tolerance'], ['Pin', 'Biggest pin + tolerance', 'Smallest pin - tolerance']] } },
  { h: 'Try the numbers' },
  { calc: 1 },
  { h: 'Every other modifier' },
  { mods: 1 },
  { avoid: 'M and L only work on features with a size, such as holes, pins, slots and tabs. A flat face has no size, so it cannot earn a bonus.' },
  { h: 'Measured position error' },
  { p: 'An inspector reports how far off a hole is in X and Y. Convert it to a diameter before you compare it: error = 2 x √(X² + Y²). Off by 0.06 and 0.08 is a Ø0.2 error, not 0.1.' },
 ], quiz: [
  { q: 'Hole Ø8.0 to Ø8.2, position Ø0.1 with M. The hole measures 8.15. What is the total tolerance?', o: ['Ø0.10', 'Ø0.15', 'Ø0.25', 'Ø0.30'], a: 2, w: 'MMC is 8.0, so the bonus is 0.15. Add the stated 0.1.' },
  { q: 'Pin Ø6.0 max, perpendicularity Ø0.05 with M. What is the virtual condition?', o: ['5.95', '6.00', '6.05', '6.10'], a: 2, w: 'The biggest pin plus the tolerance. A hole gauge of 6.05 would accept every good pin.' },
  { q: 'Which one should not use M?', o: ['A clearance hole pattern', 'A bearing seat', 'A bolt slot', 'A stud that passes through a cover'], a: 1, w: 'A bearing needs accurate location at any size, not just clearance.' } ] },

massprops: { title: 'Material, mass and measuring', blurb: 'The fastest way to prove your model is right.', blocks: [
  { p: 'If your mass matches a known answer, your geometry is almost certainly right. The certification exam is graded this way, and so is every practice part on this site.' },
  { steps: [
    { t: 'Set the material', d: 'Right-click Material in the tree, Edit Material. Pick it, Apply, Close. With no material set, density defaults to that of water and the mass will be wrong.', panel: ['Material', [['Library', 'SOLIDWORKS Materials'], ['Category', 'Steel'], ['Name', 'AISI 1020'], ['Mass density', '7900 kg/m³']]] },
    { t: 'Read the mass', d: 'Evaluate tab, Mass Properties. Under Options, set custom units and show at least two decimals.', panel: ['Mass Properties of L-bracket', [['Density', '0.01 grams per cubic mm'], ['Mass', '618.24 grams'], ['Volume', '78258.4 cubic mm'], ['Center of mass', 'X, Y, Z']]] },
    { t: 'Check the center of mass', d: 'Two parts can weigh the same with a hole in the wrong place. The center of mass catches that. It is measured from the origin, so use the same origin as the drawing.', img: 'img/ms1.webp' } ] },
  { h: 'Other checks on the Evaluate tab' },
  { list: ['<b>Measure:</b> distance, angle, length and area between anything you click.', '<b>Section Properties:</b> area and moment of inertia of a face. Useful for hand calculations.', '<b>Check:</b> finds invalid faces, common in imported files.', '<b>Interference Detection:</b> for assemblies.'] },
  { tip: 'If your answer is off, compare the difference with single features. Missing exactly one hole’s worth of mass tells you which hole. The practice pages here do this comparison for you.' },
 ], quiz: [
  { q: 'Your steel part reads about one-eighth of the expected mass. What is the likely cause?', o: ['Wrong units on one sketch', 'No material was set', 'A missing hole', 'The rollback bar is up'], a: 1, w: 'The default density is 1000 kg/m³. Steel is close to 7,900.' },
  { q: 'Mass matches but the center of mass does not. What is wrong?', o: ['Density', 'A feature is the right size in the wrong place, or the origin differs', 'The part is hollow', 'Decimal places'], a: 1, w: 'Moving a hole does not change mass, but it moves the balance point.' } ] },

troubleshoot: { title: 'When things break', blurb: 'Read the errors, fix the first one.', blocks: [
  { p: 'Red and yellow marks in the tree are normal. Always start with the topmost one, because most errors below it are caused by it.' },
  { table: { head: ['You see', 'It means', 'Fix'], rows: [
    ['Red X on a feature', 'It could not be built', 'Hover for the message, or right-click, What’s Wrong'],
    ['Yellow triangle', 'Built, but something is off', 'Usually a lost reference'],
    ['Brown sketch items', 'Dangling: the edge they used is gone', 'Drag the red point onto a new edge, or delete and re-add'],
    ['(+) by a sketch', 'Over defined', 'Open it and use SketchXpert, Diagnose'],
    ['(-) by a sketch', 'Under defined', 'Drag to see what moves'],
    ['Blue line that touches an arc', 'It is attached, but can slide along the arc', 'Add a Tangent relation between the line and the arc'],
    ['Blue ends on a centerline', 'Its length is not set', 'Drag the ends onto points you already have, or add a dimension'],
    ['Rebuild stoplight icon', 'Changes not yet applied', 'Ctrl + B, or Ctrl + Q to rebuild everything']] } },
  { h: 'A routine that works' },
  { steps: [
    { t: 'Roll back', d: 'Drag the rollback bar to just below the first error. Everything after it is hidden so you can focus.' },
    { t: 'Read the message', d: 'It usually names the missing edge or plane.' },
    { t: 'Edit the right thing', d: 'Edit Sketch changes the drawing. Edit Feature changes depth and options. Edit Sketch Plane moves the sketch to another face.' },
    { t: 'Roll forward', d: 'One feature at a time, fixing as you go.' } ] },
  { h: 'Common causes' },
  { list: ['<b>Extrude will not work:</b> an open or crossing outline. Run Check Sketch for Feature.', '<b>Fillet fails after an edit:</b> its edge disappeared. Edit the fillet and pick again.', '<b>Zero-thickness geometry:</b> two solids touch along a single line. Overlap them a little or separate them.', '<b>Part turned into two bodies:</b> a boss is not touching the rest, or Merge result was off.', '<b>Mates turn red:</b> suppress the newest mate first. It is usually the one that conflicts.'] },
  { tip: 'Prevent most of this by dimensioning to the origin and default planes, not to fillet edges or faces that might change.' },
 ], quiz: [
  { q: 'Six features show errors. Where do you start?', o: ['The last one', 'The topmost one', 'The largest one', 'Delete them all'], a: 1, w: 'Later features depend on earlier ones. Fixing the first often clears the rest.' },
  { q: 'A sketch needs to move to a different face. Which command?', o: ['Edit Feature', 'Edit Sketch Plane', 'Move/Copy Bodies', 'Convert Entities'], a: 1, w: 'It keeps the sketch and swaps the face it lives on.' } ] },

simulation: { title: 'Simulation basics', blurb: 'Will it bend, and will it break?', blocks: [
  { p: 'Simulation splits the part into small elements and solves for how it deforms. It always gives a colorful answer, so your job is to check whether that answer is believable. Start with a problem you can solve by hand.' },
  { steps: [
    { t: 'Set up the study', d: 'Turn on SOLIDWORKS Simulation in Add-Ins. Simulation tab, New Study, Static. Apply a material with a yield strength.' },
    { t: 'Hold it and load it', d: 'Fixtures say where it is held. External Loads say what pushes on it. Beam here: 200 x 20 x 10 mm aluminum, 100 N at the tip.', img: 'img/fe1.webp', panel: ['Force-1', [['Selection', 'End face'], ['Direction', 'Along the 10 mm edge'], ['Value', '100 N']]] },
    { t: 'Mesh and run', d: 'Start with the default mesh, then Run This Study.' },
    { t: 'Read the results', d: 'Stress shows von Mises. Displacement shows how far it moves. The shape is exaggerated, so check the scale. This picture comes from beam theory, and a good study should look very similar.', img: 'img/fe2.webp' } ] },
  { h: 'Check it by hand' },
  { p: 'For this beam, I = bh³/12 = 20 x 10³/12 = 1,667 mm⁴. Tip deflection = PL³/3EI = 2.32 mm with E = 69,000 MPa. Peak bending stress = Mc/I = 60 MPa. Your study should land within a few percent on deflection.' },
  { h: 'Is the answer good?' },
  { list: ['Halve the element size and run again. If the stress barely changes, the mesh is fine enough.', 'Stress at a sharp inside corner or a fixed edge keeps climbing as the mesh gets finer. That peak is not real. Read the stress a short distance away, or add the actual fillet.', 'Check reaction forces. They must add up to your load.', 'Factor of safety = yield strength / stress. Below 1 means it yields.', 'Linear static studies assume small movement and no yielding. Outside that, the result does not hold.'] },
  { avoid: 'Over-constraining is the most common mistake. Fixing a whole face when the real part is held by two bolts makes it look much stiffer than it is.' },
 ], quiz: [
  { q: 'Each time you refine the mesh, the stress at one sharp corner goes up. What is happening?', o: ['The part will fail', 'A stress singularity: that peak is not physical', 'The load is wrong', 'The material is missing'], a: 1, w: 'A perfectly sharp corner has no finite stress in theory. Model the fillet or read nearby.' },
  { q: 'What is the best first check of any study?', o: ['Use the finest mesh', 'Compare with a hand calculation', 'Change the colors', 'Export a report'], a: 1, w: 'If a rough hand check is ten times different, the setup is wrong.' } ] },

exam: { title: 'Speed and the CSWA exam', blurb: 'Work faster, then prove it.', blocks: [
  { p: 'The CSWA (Certified SOLIDWORKS Associate) is a good target after this course. It tests exactly what you practiced: build a part from a drawing, set the material, report the mass, change a few dimensions and report it again.' },
  { table: { head: ['Section', 'Questions', 'Points'], rows: [['Drafting', '3', '15'], ['Basic parts', '2', '30'], ['Intermediate parts', '2', '30'], ['Advanced parts', '3', '45'], ['Assemblies', '4', '120'], ['Total (165 to pass)', '14', '240']] } },
  { p: 'That is the academic version: 180 minutes in one sitting, or two 90-minute parts. Schools can often give it for free, so ask your department before you pay. Details change, so check <a href="https://www.solidworks.com/sw/support/cswa-academic.htm" target="_blank" rel="noopener">the official page</a> first.' },
  { h: 'Exam habits' },
  { list: ['Set units and material before the first sketch.', 'Read all the change questions first, and make those numbers easy to edit.', 'Save after each question under a new name.', 'Assemblies carry half the points, so practice mates and coordinate systems.', 'Name key dimensions A, B and C to match the drawing.'] },
  { h: 'Habits that make you faster' },
  { list: ['Set up mouse gestures: Tools, Customize, Mouse Gestures. Put Smart Dimension, Line, Circle and Normal To on them.', 'Press Enter to repeat the last command.', 'Save part, assembly and drawing templates with your units and material.', 'Hold a stopwatch on yourself. Each practice part here has a timer and remembers your best time.'] },
  { tip: 'Redo a part you already solved a week later, without the steps. Getting faster at the same part is the clearest sign of progress.' },
 ], quiz: [
  { q: 'Which exam section carries the most points?', o: ['Drafting', 'Basic parts', 'Advanced parts', 'Assemblies'], a: 3, w: 'Four questions at 30 points each: 120 of 240.' },
  { q: 'What should you do before the first sketch?', o: ['Add fillets', 'Set units and material', 'Save as a drawing', 'Turn on Simulation'], a: 1, w: 'Wrong units or material make every answer wrong, even with perfect geometry.' } ] },

hardpoints: { title: 'Suspension points', blurb: 'One skeleton file that every suspension part follows.', blocks: [
  { p: 'Suspension design starts as a list of points in space, not as parts. Each point is the center of a joint. Put them all in one skeleton part, and build the A-arms, tabs and uprights off it. When a point moves, everything moves.' },
  { fig: 'img/hp1.webp', alt: 'Lines joining the suspension points of one corner, with the points labeled', cap: 'One corner. Blue lines are A-arms, green is the tie rod and black runs through the upright.' },
  { h: 'Build the skeleton' },
  { steps: [
    { t: 'Agree on the axes', d: 'Use the same origin and axes as the rest of the car, and write them down. These lessons use a simple local origin so the numbers stay small.' },
    { t: 'Add the points', d: 'New part. Insert, 3D Sketch, then Point. Type X, Y and Z in the PropertyManager and add a Fix relation, or dimension each point to the three main planes.', panel: ['Point', [['X', '160.00'], ['Y', '0.00'], ['Z', '0.00'], ['Relation', 'Fix']]] },
    { t: 'Join them', d: 'Draw a line for each tube. The end of a line is the center of a joint, not the end of the metal.' },
    { t: 'Add a plane for each arm', d: 'Reference Geometry, Plane, then pick the arm’s three points. Name it “Lower arm plane”. The arm and its jig are both built on it.', img: 'img/hp2.webp', panel: ['Plane1', [['First Reference', 'Inboard point 1'], ['Second Reference', 'Inboard point 2'], ['Third Reference', 'Outboard point']]] },
    { t: 'Use it first', d: 'Insert the skeleton as the first component of every suspension assembly. Mate parts to its points and planes, not to each other.' } ] },
  { h: 'Practice points' },
  { p: 'These match the pictures and the A-arm problem. They are for practice and are not a tuned suspension.' },
  { table: { head: ['Point', 'X', 'Y', 'Z'], rows: [['Lower inboard front', '-160', '0', '0'], ['Lower inboard rear', '160', '0', '0'], ['Lower outboard', '0', '0', '280'], ['Upper inboard front', '-130', '210', '60'], ['Upper inboard rear', '130', '210', '60'], ['Upper outboard', '0', '210', '280'], ['Tie rod inboard', '90', '60', '20'], ['Tie rod outboard', '75', '60', '285']] } },
  { tip: 'Keep the real numbers in one place, such as a design table or the equations file. If two people type points by hand, the car ends up with two suspensions.' },
 ], quiz: [
  { q: 'What does a suspension point mark?', o: ['The end of a tube', 'The center of a joint', 'A bolt head', 'The tire contact patch'], a: 1, w: 'Tubes stop short of it to leave room for the bearing or rod end.' },
  { q: 'What goes into a suspension assembly first?', o: ['The upright', 'The wheel', 'The frame tabs', 'The skeleton'], a: 3, w: 'Everything else is mated to its points and planes.' } ] },

fsaeparts: { title: 'Tabs, inserts, cups and uprights', blurb: 'The small parts that hold an A-arm on the car.', blocks: [
  { p: 'Most suspension parts are simple. What matters is which feature you start from, so each part begins at the joint center.' },
  { fig: 'img/aa5.webp', alt: 'Two A-arms, an upright and a brake rotor assembled as one corner', cap: 'The parts from this section put together as one corner.' },
  { h: 'Chassis tabs' },
  { grid: [
    { img: 'img/tb1.webp', t: 'Double shear', d: 'A tab on each side of the rod end. The bolt is held at both ends and is cut in two places, so each cut carries half the load.' },
    { img: 'img/tb2.webp', t: 'Single shear', d: 'Held on one side only. The bolt hangs off the tab, so it bends as well as shears.' } ] },
  { list: [
    'Put the origin at the bolt hole. Draw the tube as a circle at the right distance and cut with it. That curved cut is called a cope.',
    'Make the outline tangent to an arc around the hole, so the metal around the bolt stays even.',
    'Leave space beside the rod end for spacers. They let the joint swivel without hitting the tab.'] },
  { h: 'Inserts and bearing cups' },
  { grid: [
    { img: 'img/p_insert.webp', t: 'Tube insert', d: 'Turned on a lathe. The spigot slides in the tube, the shoulder is welded to it, and the rod end threads into the middle.' },
    { img: 'img/p_cup.webp', t: 'Bearing cup', d: 'Holds the spherical bearing. A lip stops it on one side and a snap ring on the other. Press the bearing in after welding, because heat ruins it.' } ] },
  { h: 'Uprights and rotors' },
  { grid: [
    { img: 'img/p_upright.webp', t: 'Upright', d: 'Start at the wheel bearing. Then add the upper and lower joints, then the caliper mounts. Join them with a web, and lighten it last.' },
    { img: 'img/p_rotor.webp', t: 'Brake rotor', d: 'Model one lug and one pair of vent holes, then pattern them. Change the count later with one number.' } ] },
  { h: 'Rules to look up' },
  { p: 'Your team follows the rulebook for its own competition year. Before you finalize a joint, find these topics in it:' },
  { list: ['Critical fasteners: which bolt grades are allowed, and how they must be locked.', 'Spherical bearings and rod ends in the suspension and steering: they need double shear, or a bolt head or washer big enough to keep the arm on if the bearing fails.', 'Thread engagement, and how much thread must show past the nut.', 'Jam nuts on adjustable rod ends.'] },
  { p: 'The current rulebook is on <a href="https://www.fsaeonline.com" target="_blank" rel="noopener">fsaeonline.com</a>.' },
  { avoid: 'The parts here are for practice. Real suspension parts can hurt someone when they fail, so have your loads and drawings checked by your team before anything is made.' },
 ], quiz: [
  { q: 'Why use two tabs at a joint instead of one?', o: ['It is easier to weld', 'It looks better', 'The bolt shears in two places and does not hang off one side', 'It weighs less'], a: 2, w: 'That is double shear.' },
  { q: 'When does the spherical bearing go into the cup?', o: ['After welding', 'Before welding', 'Before the tubes are cut', 'It is welded in'], a: 0, w: 'Welding heat would ruin the bearing and its liner.' } ] },

asmjig: { title: 'Project: make an assembly, then its jig', blurb: 'Build a rocker from three parts, then build the jig that holds it.', blocks: [
  { p: 'This project goes all the way through once: make the parts, put them together, then design a jig from the finished assembly. It uses a suspension rocker, the part that turns pushrod motion into shock motion. The same steps work for any welded assembly.' },
  { fig: 'img/rk0.webp', alt: 'Exploded rocker with a pivot sleeve between two identical side plates', cap: 'Three pieces, but only two part files. The side plate is used twice.' },
  { h: 'Part 1: the assembly' },
  { steps: [
    { t: 'Sleeve first', d: 'Model the sleeve centered on its own origin. New assembly, insert it, and click the green check without placing it. It lands on the assembly origin and is fixed.', img: 'img/rk1.webp' },
    { t: 'First side plate', d: 'Insert the plate. Mate its big hole Concentric to the sleeve, and its outer face Coincident to the sleeve’s end face so they are flush.', img: 'img/rk2.webp', panel: ['Coincident1', [['Mate Selections', 'Plate face, sleeve end'], ['Alignment', 'Aligned']]] },
    { t: 'Second side plate', d: 'Hold Ctrl and drag the plate to copy it. Add the same two mates at the other end. Then make one pair of arm holes Concentric, or the plates can turn separately.', img: 'img/rk3.webp' },
    { t: 'Check it', d: 'Run Interference Detection. Then check the weight against the <a href="#part-rocker">practice problem</a>. Fix mistakes now, because the jig copies whatever is here.' } ] },
  { h: 'Part 2: plan the jig' },
  { p: 'Ask three questions before you sketch anything.' },
  { table: { head: ['Question', 'Answer for the rocker'], rows: [['What has to be right on the car?', 'The three hole centers and the gap between the plates'], ['So what does the jig hold?', 'A pin through each hole, and spacers that set the gap'], ['How does it come out?', 'Straight up, once the pins are pulled']] } },
  { h: 'Part 3: build the jig from the assembly' },
  { steps: [
    { t: 'Make a jig assembly', d: 'New assembly. Insert the finished rocker assembly at the origin. Keeping the jig in its own file leaves the rocker clean for the car.' },
    { t: 'Add a plane under it', d: 'Reference Geometry, Plane, 10 mm below the bottom plate. That gap leaves room to weld.', img: 'img/rj1.webp', panel: ['Plane1', [['First Reference', 'Bottom plate face'], ['Offset distance', '10.00 mm'], ['Flip offset', 'On']]] },
    { t: 'Base plate', d: 'Insert Components, New Part, and pick that plane. Dimension the edges from the rocker’s holes, so the base grows when the rocker does. Extrude 12 mm down.', img: 'img/rj2.webp' },
    { t: 'Bosses', d: 'Sketch three Ø20 circles, each Concentric with a rocker hole. Extrude Up To Surface and pick the rocker’s bottom face.', img: 'img/rj3.webp', panel: ['Boss-Extrude2 ->', [['Direction 1', 'Up To Surface'], ['Face', 'Rocker bottom'], ['Merge result', 'On']]] },
    { t: 'Pin and table holes', d: 'Cut a hole through each boss to match the rocker’s holes. Add four holes to bolt the jig to a table.', img: 'img/rj4.webp' },
    { t: 'Pins and spacers', d: 'Add a pin for each hole. Two 18 mm spacer sleeves keep the plates apart. Use steel pins, because they get pulled out many times.', img: 'img/rj5.webp' },
    { t: 'Load it up', d: 'Make an exploded view in the order you would load the parts. If a part cannot get in, or cannot get out once it is welded, change the jig now.', img: 'img/rj7.webp' },
    { t: 'Test the links', d: 'Open the side plate, change the long arm from 70 to 85 mm and rebuild. The boss, pin hole and base edge should all move.', img: 'img/rj6.webp' } ] },
  { h: 'Step through it in 3D' },
  { model: 'rockerasm', fallback: 'img/rj6.webp', say: 'Drag the bar: first the assembly, then the jig.' },
  { h: 'Using it' },
  { list: ['Real pins need a little clearance. Start about 0.05 mm under the hole size.', 'Tack the top joint in the jig. Pull the arm pins, lift the rocker off, and slide the spacers out sideways.', 'Weld a little at a time on opposite sides, and put it back in the jig to check it.', 'Ream the pivot and arm holes to size after welding, because welds shrink.'] },
  { tip: 'Most assemblies need more than one jig. You might cut tubes in a notching jig, weld in a second one, then use a plate with pins as a go or no-go check.' },
 ], quiz: [
  { q: 'What should you finish before starting the jig?', o: ['The jig drawing', 'The assembly, checked for interference', 'The welds', 'The table holes'], a: 1, w: 'The jig is built off the assembly, so it copies any mistake in it.' },
  { q: 'What decides where the jig’s pins go?', o: ['The rocker’s holes', 'The middle of the base plate', 'The outside edge of the plates', 'The table holes'], a: 0, w: 'The holes are what must be right on the car, so the pins are Concentric with them.' },
  { q: 'Why does the rocker sit 10 mm above the base?', o: ['To make the jig heavier', 'To look like the car', 'To leave room for welding', 'To make the pins longer'], a: 2, w: 'You also need a gap so you do not weld the part to the jig.' } ] },

aarm: { title: 'Build an A-arm', blurb: 'Two tubes, two inserts and a bearing cup on three points.', blocks: [
  { p: 'An A-arm is a triangle between three suspension points. Build it as an assembly: a cup at the outboard point, a tube along each line, and a threaded insert in each inboard end.' },
  { fig: 'img/aa4.webp', alt: 'Finished A-arm with a rod end at each inboard end', cap: 'The finished arm. The rod ends screw into the inserts and are not part of the weld.' },
  { h: 'Build it step by step' },
  { steps: [
    { t: 'Skeleton', d: 'Start with the three points, the two lines and the arm plane from <a href="#lesson-hardpoints">the skeleton lesson</a>.', img: 'img/hp2.webp' },
    { t: 'Bearing cup', d: 'Insert the cup. Make its center Coincident with the outboard point and its middle plane Coincident with the arm plane.', img: 'img/aa1.webp' },
    { t: 'Tubes', d: 'New Part in the assembly. Make a plane normal to the line, 38 mm from the inboard point. Sketch Ø16 and Ø13 circles on the line. Extrude Up To Surface and pick the outside of the cup.', img: 'img/aa2.webp', panel: ['Boss-Extrude1 ->', [['Direction 1', 'Up To Surface'], ['Face', 'Cup outside'], ['Merge result', 'On']]] },
    { t: 'Look at the cope', d: 'Up To Surface shapes the tube end to fit the cup. Make sure the two tubes do not cut into each other. If they do, use a bigger cup or spread the points.', img: 'img/aa3.webp' },
    { t: 'Inserts', d: 'Slide an insert into each tube. Mate it Concentric, with its shoulder against the tube end. Its outside face is now 30 mm from the point, which leaves room for the rod end and jam nut.', img: 'img/aa4.webp' } ] },
  { model: 'aarm', fallback: 'img/aa4.webp', say: 'Drag the bar to add one set of parts at a time.' },
  { h: 'Make a good arm' },
  { list: ['Point both tubes at the center of the joint. If they miss it, the load bends the tubes.', 'Put the pushrod mount as close to the outboard joint as you can, for the same reason.', 'Keep rod ends in push and pull. They are weak in bending.', 'Move the wheel through its full travel and steering in the assembly, and check that nothing touches.', 'Give the shop cut lengths and notch angles. A drawing at 1:1 can be wrapped around the tube as a template.'] },
  { tip: 'Weldments also works here: draw the lines, add a custom tube profile, and trim the ends to the cup. It gives you a cut list for free.' },
 ], quiz: [
  { q: 'Which end condition copes the tube to the cup?', o: ['Blind', 'Through All', 'Mid Plane', 'Up To Surface'], a: 3, w: 'The tube stops exactly on the cup’s curved face.' },
  { q: 'Where should the two tube centerlines meet?', o: ['At the edge of the cup', 'At the center of the outboard joint', 'Halfway along the arm', 'Behind the wheel'], a: 1, w: 'Then the tubes are only pushed and pulled, not bent.' } ] },

aarmjig: { title: 'Make the A-arm weld jig', blurb: 'Hold three points in the right place while you weld.', blocks: [
  { p: 'The arm only works if its three joints end up where the skeleton says. So the jig holds the two inserts and the cup, and the tubes just fit in between. If you have not made a jig from an assembly yet, do <a href="#lesson-asmjig">the rocker project</a> first.' },
  { fig: 'img/wj5.webp', alt: 'A-arm sitting in its weld jig on two blocks and a post', cap: 'Two blocks hold the inserts and a post holds the cup.' },
  { h: 'Build it off the arm' },
  { steps: [
    { t: 'Plane under the arm', d: 'New jig assembly, arm inserted first. Add a plane 40 mm below the arm plane. This is the bottom of the jig, and the height gives your torch room.', img: 'img/wj1.webp', panel: ['Plane1', [['First Reference', 'Lower arm plane'], ['Offset distance', '40.00 mm'], ['Flip offset', 'On']]] },
    { t: 'Base plate', d: 'New Part on that plane, 12 mm thick. Dimension its edges from the suspension points.', img: 'img/wj2.webp' },
    { t: 'Inboard blocks', d: 'Sketch a rectangle for each insert. Make one side Collinear with the insert’s end face, so the block is square to the tube. Then cut a hole Concentric with the insert. A bolt pulls the insert against the block.', img: 'img/wj3.webp', panel: ['Boss-Extrude2 ->', [['Direction 1', 'Offset From Surface'], ['Face', 'Lower arm plane'], ['Offset', '15.00 mm']]] },
    { t: 'Check the contact', d: 'The flat end of the insert touches the flat face of the block. That sets the distance to the joint, and the bolt sets the direction.', img: 'img/wj6.webp' },
    { t: 'Outboard post', d: 'Extrude a Ø40 circle Up To Surface to the bottom of the cup. Add a Ø22 spigot that fits inside the cup’s lip. Tap the top for a clamp bolt, then add holes to bolt the jig to a table.', img: 'img/wj4.webp' } ] },
  { model: 'armjigasm', fallback: 'img/wj5.webp', say: 'Drag the bar to build the jig. The arm drops in last.' },
  { h: 'Details that matter in the shop' },
  { list: ['Make the spigot about 0.05 to 0.1 mm smaller than the cup, so a hot arm still lifts off.', 'Use an old bolt in the insert while you weld, to protect the thread.', 'Keep the bolt loose until all the tubes are in. Then tighten and tack.', 'Weld left, right, left, right. Leave the arm bolted down until it cools.', 'Left and right arms are often the same part flipped over. If yours are not, mark the jig.'] },
  { h: 'One jig for more than one arm' },
  { p: 'Upper and lower arms are often close in size. Put a second set of block holes in the same base, and use a configuration for each arm. Suppress the blocks you are not using.' },
  { avoid: 'Do not locate the arm from the tubes. They are cut by hand and vary in length. Only the joints have to be right.' },
 ], quiz: [
  { q: 'What does the A-arm jig hold?', o: ['The middle of each tube', 'The welds', 'The two inserts and the cup', 'The rod ends only'], a: 2, w: 'Those set the three joint centers. The tubes fit in between.' },
  { q: 'Why make the block’s face Collinear with the insert’s end face?', o: ['So the insert sits flat at the right distance from the point', 'To save material', 'So the tube can slide', 'To hide the weld'], a: 0, w: 'It also turns the block with the tube when the suspension points move.' } ] },

loads: { title: 'Size the tubes and bolts', blurb: 'A quick strength check before you cut metal.', blocks: [
  { p: 'Simple math catches most bad ideas before you need Simulation. First find the force in each tube, then check three things: does it yield, does it buckle, and does the bolt shear?' },
  { h: 'Force in each tube' },
  { fig: 'draw/loads.svg', alt: 'Force F along the arm puts 0.58 F in each tube. Force F across the arm puts 1.01 F in each tube, one pushed and one pulled', cap: 'Forces for the practice arm, 320 wide and 280 long, seen from above. Orange is the load at the wheel end and blue is the tubes.' },
  { p: 'Each tube is √(160² + 280²) = 322 mm from joint to joint. Along the arm, each tube carries F x 322 / (2 x 280). Across it, each carries F x 322 / (2 x 160). A wider arm handles braking better.' },
  { h: 'Tube and bolt calculator' },
  { p: 'Enter the force in one tube. It assumes the tube is pinned at both ends, straight, and only pushed or pulled.' },
  { tube: 1 },
  { p: 'The starting strength of 305 MPa and stiffness of 200 GPa are the values that FSAE’s structural rules have used for plain steel. Those rules drop to 180 MPa next to a weld. 4130 can be stronger, but only use a higher number if you can show it for your material after welding.' },
  { h: 'Then check the real shape' },
  { list: ['Use Simulation for tabs, uprights and rockers, where the load bends the part.', 'Hold the part at its joints and load it at its joints. Fixing a whole face makes it look too stiff.', 'Compare one simple case with your hand calculation first.', 'Check the bearing and rod end ratings too. They are often the weakest part.'] },
  { avoid: 'Bumps, potholes and curbs can load a tube far more than steady cornering. Get your load cases from your team and agree on the safety factor together.' },
 ], quiz: [
  { q: 'A long thin tube is pushed from both ends. What usually limits it?', o: ['Rust', 'Buckling', 'Bolt shear', 'Its color'], a: 1, w: 'It bows sideways long before the steel is crushed.' },
  { q: 'What happens to a bolt’s shear strength when you go from single to double shear?', o: ['It halves', 'It stays the same', 'It doubles', 'It goes up ten times'], a: 2, w: 'The load is shared by two cuts instead of one.' } ] },
};

window.SHORTCUTS = [
  ['Views', [['F', 'Zoom to fit'], ['Ctrl + 8', 'Look straight at the selection'], ['Ctrl + 7', 'Isometric'], ['Ctrl + 1 / 4 / 5', 'Front / right / top'], ['Spacebar', 'View orientation menu'], ['Z, Shift + Z', 'Zoom out, zoom in'], ['Arrow keys', 'Rotate the model']]],
  ['Commands', [['S', 'Shortcut bar at the cursor'], ['Enter', 'Repeat last command'], ['W', 'Search commands'], ['D', 'Bring the OK / Cancel corner to the cursor'], ['Ctrl + B', 'Rebuild'], ['Ctrl + Q', 'Force a full rebuild'], ['Esc', 'Drop the current tool']]],
  ['Sketching', [['L', 'Line'], ['A (while drawing)', 'Switch between line and tangent arc'], ['Ctrl (while drawing)', 'Turn off snapping relations'], ['Ctrl + click', 'Select several items, then add a relation'], ['Shift + click a circle', 'Dimension to its edge']]],
  ['Assemblies and files', [['Tab', 'Hide the part under the cursor'], ['Shift + Tab', 'Show it again'], ['Alt + drag', 'SmartMate'], ['Ctrl + drag', 'Copy a component'], ['R', 'Recent files'], ['Ctrl + Tab', 'Switch open documents'], ['G', 'Magnifying glass']]],
];

window.GLOSSARY = [
  ['Base feature', 'The first solid in a part. Everything else builds on it.'], ['Body', 'One continuous lump of solid. A part can hold several.'], ['Configuration', 'A saved variation of a part or assembly in the same file.'],
  ['Construction geometry', 'Dashed sketch lines used as guides. They make no solid.'], ['Datum', 'A face or axis that measurements start from.'], ['Design intent', 'How the model should behave when a dimension changes.'],
  ['Driven dimension', 'A gray, read-only value that reports a size but does not control it.'], ['End condition', 'The rule for where an extrude or cut stops.'], ['External reference', 'A link from one part to geometry in another.'],
  ['Feature', 'A single step that adds or removes material.'], ['Fully defined', 'Every sketch item is locked by dimensions and relations.'], ['Interference', 'Two parts occupying the same space.'], ['In context', 'Editing a part inside an assembly, using other parts as references.'], ['Jig', 'A fixture that also guides the tool, such as a drill jig with bushings.'], ['Locator', 'A pin, edge or block that sets where a part sits in a fixture.'],
  ['K-factor', 'Where the neutral line sits in bent sheet, as a fraction of thickness.'], ['Mate', 'A rule that positions one part against another.'], ['Origin', 'The fixed zero point of the file.'],
  ['PropertyManager', 'The panel on the left that shows a command’s options.'], ['Relation', 'A geometric rule in a sketch, such as Tangent.'], ['Rollback bar', 'The line in the tree you drag to go back in history.'],
  ['Seed', 'The original feature that a pattern copies.'], ['Suppress', 'Turn a feature or part off without deleting it.'], ['Toolbox', 'The library of standard bolts, nuts, bearings and gears.'], ['Von Mises stress', 'One number that combines all stresses, compared with yield strength.'],
  ['A-arm', 'A triangular suspension link with two inboard joints and one outboard joint.'], ['Cope', 'A curved cut on the end of a tube or tab so it fits against a round tube.'], ['Double shear', 'A bolt held on both sides of the joint, so it would have to be cut in two places.'], ['Rocker', 'A pivoting plate that turns pushrod motion into shock motion. Also called a bell crank.'], ['Skeleton', 'A part with only points, lines and planes that other parts are built on.'], ['Suspension point', 'The center of a suspension joint. Also called a hardpoint.'], ['Upright', 'The part that holds the wheel bearing and joins the A-arms.'],
];
