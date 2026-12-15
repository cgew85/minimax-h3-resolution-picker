import { app } from "../../scripts/app.js";

// The backend reads the same table; values are landscape [width, height] pairs.
const presetsPromise = fetch(new URL("./presets.json", import.meta.url)).then((response) => {
    if (!response.ok) throw new Error(`Could not load resolution presets: ${response.status}`);
    return response.json();
}).catch((error) => {
    console.error("Resolution display:", error);
    return null;
});

// Grow the node when necessary without shrinking a user's existing layout.
function ensureDisplayFits(node) {
    const minimum = node.computeSize?.();
    if (!minimum || !node.size) return;
    node.setSize([
        Math.max(node.size[0], minimum[0]),
        Math.max(node.size[1], minimum[1]),
    ]);
}

app.registerExtension({
    name: "minimax-h3-resolution-picker.display",

    nodeCreated(node) {
        if (node.comfyClass !== "MegapixelResolution") return;

        const megapixels = node.widgets?.find((widget) => widget.name === "megapixels");
        const aspectRatio = node.widgets?.find((widget) => widget.name === "aspect_ratio");
        if (!megapixels || !aspectRatio) return;

        const display = document.createElement("div");
        display.style.cssText = "color: var(--input-text, #ddd); font-size: 13px; line-height: 18px; padding: 6px 10px; text-align: center; white-space: pre-line;";
        display.textContent = "Resolution: —\nOrientation: —";
        // The display is derived from the inputs and must not be saved as a widget value.
        node.addDOMWidget("resolution_display", "resolution_display", display, {
            serialize: false,
            hideOnZoom: false,
            getMinHeight: () => 48,
            getMaxHeight: () => 48,
        });
        ensureDisplayFits(node);

        let presets;
        const update = () => {
            // A linked input's runtime value is not available from its local widget.
            const connected = node.inputs?.some(
                (input) => (input.name === "megapixels" || input.name === "aspect_ratio") && input.link != null
            );
            const dimensions = presets?.[megapixels.value];
            const ratio = aspectRatio.value;
            if (connected || !dimensions || (ratio !== "16:9" && ratio !== "9:16")) {
                display.textContent = "Resolution: —\nOrientation: —";
            } else {
                const [width, height] = ratio === "9:16" ? [...dimensions].reverse() : dimensions;
                const orientation = ratio === "9:16" ? "portrait" : "landscape";
                display.textContent = `Resolution: ${width} x ${height}\nOrientation: ${orientation}`;
            }
            node.setDirtyCanvas?.(true, true);
        };
        node.updateResolutionDisplay = update;

        // Preserve ComfyUI's existing callbacks while refreshing after user changes.
        for (const widget of [megapixels, aspectRatio]) {
            const callback = widget.callback;
            widget.callback = function (...args) {
                const result = callback?.apply(this, args);
                update();
                return result;
            };
        }

        const onConnectionsChange = node.onConnectionsChange;
        node.onConnectionsChange = function (...args) {
            const result = onConnectionsChange?.apply(this, args);
            update();
            return result;
        };

        presetsPromise.then((values) => {
            presets = values;
            update();
        });
    },

    loadedGraphNode(node) {
        // Workflow values are restored after node creation, so refresh once more.
        if (node.updateResolutionDisplay) {
            ensureDisplayFits(node);
            node.updateResolutionDisplay();
        }
    },
});
