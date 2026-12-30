# Learn SolidWorks

An illustrated SolidWorks course that runs in the browser: 28 short lessons, 26 practice problems with dimensioned drawings, and a Weight Test where you can only move on once your part's weight is right.

Site: https://moyerseli.github.io/learn-solidworks/

## What is here

| Path | What it is |
| --- | --- |
| `index.html`, `app.js` | The page and its logic |
| `lessons.js` | Lesson text and quizzes |
| `problems.js` | Practice problems, answers and worked steps |
| `variants.js` | Volumes used by the Weight Test |
| `draw/`, `img/`, `mesh/` | Drawings, step pictures and 3D models |
| `source/` | Python scripts that generate the parts, drawings and answers |

There is no build step. To run it locally, use `python3 -m http.server` in this folder and open http://localhost:8000.

Progress is saved in your browser, so it does not carry over between devices.

## Regenerating the parts

Needs Python with `cadquery`, `vtk`, `numpy` and `Pillow`. From `source/`, run `python3 parts.py`, `sketches.py`, `lessons.py`, `build.py`, `jigs.py`, then `variants.py`.

Independent study material, not affiliated with Dassault Systèmes. SOLIDWORKS is their trademark. The pictures come from CAD models made for this course and are not screenshots.
