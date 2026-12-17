# Third-party assets and licenses

The MIT license in `LICENSE` covers Antidote's own source code. The assets below are
third-party and keep their original licenses.

## 3D anatomical models (`public/models/anatomy/`)

| Source | Use | License |
|---|---|---|
| Z-Anatomy | Adult skeleton, skull, brain, lungs, heart, viscera and cardiovascular vessels | CC BY-SA 4.0 |
| BodyParts3D / The Database Center for Life Science (DBCLS) | Adult body surface (`FMA7163` / `FJ2810`) and foundational anatomical models | CC BY-SA 2.1 Japan |

The meshes in this repository were optimized and Draco-compressed into one coordinate
system. Because the sources are share-alike, those derivative meshes are also shared
under **CC BY-SA 4.0**. Keep this notice, and the attribution in the app's Credits
screen, if you redistribute them.

## Libraries and bundled runtime files

| Component | License |
|---|---|
| Tesseract.js, `tesseract.js-core` WASM and `eng.traineddata` (`public/tesseract/`) | Apache-2.0 |
| Google Draco decoder (`public/draco/`) | Apache-2.0 |
| React, Three.js, Vite, Tailwind CSS, Workbox, Lucide Icons | MIT / Apache-2.0 (see each package) |

## Public data used at runtime (not redistributed)

US FDA openFDA labeling and NIH/NLM services (ClinicalTables, RxNav, PubMed E-utilities)
are queried when the user is online. Antidote is not endorsed by or affiliated with the
FDA or NIH.

---
This file is a good-faith attribution summary, not legal advice. Check each upstream
license before redistributing.
