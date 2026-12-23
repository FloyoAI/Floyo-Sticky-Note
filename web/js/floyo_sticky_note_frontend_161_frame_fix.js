/* Floyo Sticky Note — frame, footer, lists and title on ComfyUI frontend 1.61
 * ----------------------------------------------------------------------------
 * Ships as a NEW filename (cache-bust): the hosted ComfyUI loads each extension
 * JS from an immutable, edge-cached URL keyed by filename, so a new file is the
 * only delivery that reliably reaches every client.
 *
 * Between 1.57 and 1.61 the frontend changed four things the note relied on:
 *   • The package badges moved out of the node footer and are now the FIRST
 *     child of the node. Our "shell > :first-child" rule, meant for the node
 *     body, puts them in the layout: an empty 24px strip above the title.
 *   • The badge pill lost the classes that switched on the geometry of
 *     new_frontend_chrome_fix.js and image_edges_fix.js, so the old values came
 *     back and the logo, pencil and grip hung below the note.
 *   • A global CSS reset now removes list bullets and numbers.
 *   • The title lost ".editable-text", which title_persist_fix.js looks for.
 *
 * FIX (CSS only): hide the badges on sticky notes, pin the bars with the
 * measured geometry (12px on the sides, 24px at the bottom), and restore the list
 * markers and the title font.
 *
 * Every rule is gated on the badges being a direct child of the node, which
 * older frontends never have, so nothing changes there.
 *
 * Remove only together with moving these rules into floyo_sticky_note.js.
 */

import { app } from "../../../scripts/app.js";

const STYLE_ID = "floyo-sticky-frontend-161-frame-fix";

/* Tripled class: the rules it replaces use !important with a doubled one. */
const G = '.floyo-sticky-node-shell.floyo-sticky-node-shell.floyo-sticky-node-shell:has(> [data-testid="node-badges"])';

const CSS = `
${G} > [data-testid="node-badges"] {
    display: none !important;
}

${G} [data-testid="node-title"] {
    font-family: "ArcadePixelNeue", "Courier New", monospace !important;
    color: var(--fg-color, #fff) !important;
}

/* Display mode: logo, pencil and grip inside the bottom corners */
${G} .floyo-sticky-wrapper[data-mode="display"] .floyo-display-actions {
    left: -12px !important;
    right: -12px !important;
    bottom: -24px !important;
    min-height: 24px !important;
    padding: 0 10px 6px !important;
}
${G} .floyo-sticky-wrapper.floyo-sticky-wrapper[data-mode="display"] .floyo-sticky-body {
    padding-bottom: 10px !important;
}

/* Editor mode: toolbar and footer flush with the node */
${G} .floyo-sticky-wrapper[data-mode="editor"] .floyo-sticky-footer {
    left: -12px !important;
    right: -12px !important;
    bottom: -24px !important;
    min-height: 34px !important;
    border-radius: 0 0 14px 14px !important;
}
${G} .floyo-sticky-wrapper[data-mode="editor"] .floyo-sticky-toolbar {
    margin-left: -12px !important;
    margin-right: -12px !important;
}
${G} .floyo-sticky-wrapper[data-mode="editor"] .floyo-sticky-body {
    padding-bottom: 22px !important;
}

${G} .floyo-sticky-body ul {
    list-style: disc;
}
${G} .floyo-sticky-body ol {
    list-style: decimal;
}
`;

function injectStyle() {
    try {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = CSS;
        (document.head || document.documentElement).appendChild(style);
    } catch (_) {}
}

app.registerExtension({
    name: "Floyo.StickyNote.Frontend161FrameFix",
    async setup() {
        // Never let a setup error break the ComfyUI canvas.
        try {
            injectStyle();
            [200, 800, 2000].forEach((d) => setTimeout(injectStyle, d));
        } catch (_) {}
    },
});
