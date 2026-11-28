# CTRON Viewer

[Open the web viewer](https://from-trees.github.io/ctron-viewer/) to inspect an editable cabinet. Open a v1 cabinet JSON, a native library ZIP, or a design snapshot containing custom cabinet definitions. Choose a cabinet, orbit the 3D view, and change width, height or depth. Files are processed locally in the browser. Reset restores the opened cabinet.

The viewer displays explicit rectangular part envelopes. For section-only objects it shows the overall envelope. Resizing retains thin stock and follows host-edge anchors. Decorative profiles, hardware assets, constraints, machining and purchasing require a full construction evaluator. The viewer does not modify the source file.

## Development

Requires Node 22 or later. Run `npm ci`, `npm test`, and `npm run dev`. Build a static site with `npm run build`. GitHub Pages serves the contents of the resulting dist directory.

The [canonical public specification](https://github.com/from-trees/ctron-parametric-object/tree/v1.0.0) owns compatibility. The reference directory contains the schemas needed to open a cabinet and its synthetic example from that release. SPEC_REVISION identifies the exact upstream commit. Propose format changes upstream first.
