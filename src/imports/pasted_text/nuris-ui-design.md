## Context
Project: NURIS — Satellite Image Analysis System
Competition: Hackathon case — extracting objects and features from satellite imagery to produce GIS layers
This is a prototype, not a production system. Keep it simple, functional, and visually clean.

## What the system does (simplified)
1. User uploads a satellite image (GeoTIFF)
2. System automatically detects objects on the image (buildings, roads, vegetation, water, bare land)
3. System outputs results as GIS layers (GeoJSON) with statistics
4. User can view results on a map

## Technical specification summary (from NURIS PDF)

### Input
- Satellite images in GeoTIFF format (georeferenced)
- Area of Interest (AOI) polygon
- Optional: DEM/elevation data, administrative boundaries

### What the system must detect
The team defines their own categories. Our chosen categories:
- **Buildings / Structures** — point or polygon geometry
- **Roads / Linear infrastructure** — line geometry
- **Vegetation / Green zones** — polygon geometry
- **Water bodies** — polygon geometry
- **Bare land / Open soil** — polygon geometry

### Output requirements
- GeoJSON format (mandatory), optionally GeoPackage or Shapefile
- Each detected object must have: id, class, confidence (0-100), source, geometry
- Optional fields: area_m2, length_m, date, change_flag
- Must open correctly in QGIS with proper CRS (EPSG specified)

### Processing requirements
- Tile-based processing (split image → process tiles → merge results)
- Post-processing: filter false positives by size/shape, remove duplicates
- Must include launch instructions (dependencies, versions, commands)

### Quality evaluation
- Metrics: Precision, Recall, F1, mAP, IoU
- If no labeled data: manual spot-check on control areas
- Report must include: chosen metrics with justification, final metric values, 2-3 examples of typical errors with explanations

### Deliverables
1. Source code + launch instructions
2. Short technical report
3. Demo results: minimum 2 AOI examples with GeoJSON layers + summary statistics table + map visualization
4. Presentation for defense

---

## UI/UX design task for Figma

Design a simple, clean web interface for this system. The user is a GIS analyst or territory monitoring specialist — they are technical but want a tool that is easy and fast to use.

### Design style
- Minimalist, clean, modern
- Dark theme (dark gray/navy background — NOT pure black)
- Accent color: choose 1 vibrant accent (teal, electric blue, or green — fits geospatial/map aesthetic)
- Font: clean sans-serif (Inter, DM Sans, or similar)
- Map-centric layout — the map is the hero, everything else supports it

### Pages to design (5 screens)

**Screen 1 — Upload / Start page**
- Simple drag-and-drop zone for GeoTIFF upload
- "Upload satellite image" as the main action
- Optional: field to upload AOI polygon (GeoJSON/Shapefile)
- Show file info after upload: filename, size, dimensions, CRS
- Big "Analyze" button to start processing
- Minimal — no clutter, just the upload zone centered on the page
- Left sidebar with project history (previous analyses)

**Screen 2 — Processing / Loading state**
- Show a progress indicator with clear steps:
  - Step 1: "Loading image..." (with checkmark when done)
  - Step 2: "Splitting into tiles..." 
  - Step 3: "Detecting objects..."
  - Step 4: "Post-processing results..."
  - Step 5: "Generating GIS layers..."
- Show a small preview of the satellite image being processed
- Progress bar or percentage for the current step
- Estimated time remaining
- Keep it calm and simple — the user just waits here

**Screen 3 — Results / Map view (MAIN SCREEN)**
- Full-screen interactive map as the central element (~75% of viewport)
- Satellite image as the base layer with detected objects overlaid:
  - Buildings: pink/red polygons
  - Roads: yellow/orange lines
  - Vegetation: green polygons
  - Water: blue polygons
  - Bare land: brown/tan polygons
- Left panel — layer controls:
  - Toggle each category on/off (checkbox + color indicator)
  - Show object count per category
  - Confidence slider (filter: show only objects with confidence > X%)
- Right panel — object details (appears when clicking an object on the map):
  - Object ID, class, confidence score
  - Area (m²) or length (m)
  - Source image name
  - Small cropped preview of the original satellite image at that location
- Top bar: project name, export button, settings icon

**Screen 4 — Statistics / Dashboard**
- Summary cards at the top:
  - Total objects detected
  - Area analyzed (km²)
  - Average confidence score
  - Processing time
- Bar chart: object count by category
- Pie chart: area distribution by category (% of total area)
- Table: detailed statistics per AOI zone
  - Columns: Zone name | Buildings count | Road length (km) | Green area (km²) | Water area (km²) | Bare land (km²)
- All numbers should feel real and specific (use plausible mock data, not "123" or "N/A")

**Screen 5 — Export page**
- Export options presented as clean cards:
  - GeoJSON (mandatory — highlighted as primary)
  - GeoPackage
  - Shapefile
  - CSV (statistics only)
  - PDF report
- Checkboxes to select which layers to include in export
- "Download" button for each format or "Download all"
- Preview of what the export contains (file list with sizes)
- Option: "Open in QGIS" with instructions

### Component design details
- Buttons: rounded corners (8px), accent color fill for primary, outline for secondary
- Cards: dark background, subtle border (1px, rgba white), slight shadow
- Map controls: floating, semi-transparent, bottom-right corner
- Layer toggles: compact, color dot + label + count, checkbox style
- Charts: clean, minimal axes, accent colors per category, no 3D effects
- Progress indicators: thin horizontal bar, accent color, with step labels

### What NOT to do
- Do NOT make it look like a complex GIS application (no QGIS/ArcGIS aesthetic)
- Do NOT show code, terminal outputs, or technical jargon on the UI
- Do NOT use more than 5-6 colors total (1 accent + category colors + neutrals)
- Do NOT clutter the map view — it must breathe, the map is the star
- Do NOT design for mobile — this is desktop-only (1440px+ viewport)
- Do NOT add features not in the technical specification — keep scope tight