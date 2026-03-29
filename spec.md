# Cute Stickers App

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- A cute sticker design app where users can browse a collection of pre-made stickers
- Sticker gallery grid showing stickers with name and category
- Sticker detail view with design specs (dimensions, DPI, format info)
- Sticker download/save flow (PNG with transparent background simulation)
- Visual checklist panel for Redbubble compliance: resolution (300 DPI, 3000x3000px), RGB color mode, transparent background, safe zone, file size under 20MB
- Category filter tabs: Animals, Food, Nature, Abstract, Kawaii
- A "Design Tips" sidebar or modal showing Redbubble guidelines
- Sticker preview card showing: sticker image, name, category badge, compliance status badge

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store sticker metadata (id, name, category, description, tags, complianceStatus)
2. Backend: CRUD for sticker collection, add/remove favorites
3. Frontend: Main gallery page with filter tabs and sticker grid
4. Frontend: Sticker card component with compliance badge
5. Frontend: Sticker detail modal with full specs and Redbubble checklist
6. Frontend: Design tips panel summarizing Redbubble guidelines
7. Frontend: Category filter state management
8. Generate cute sticker images for each category (animals, food, nature, kawaii)
