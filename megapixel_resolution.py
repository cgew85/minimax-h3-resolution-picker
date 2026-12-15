"""ComfyUI node for selecting resolution presets by megapixels and aspect ratio.

The shared JSON table maps megapixel labels to landscape [width, height] pairs
in pixels. Both the backend and the browser display use it as their source of
truth; the labels are presets rather than exact megapixel or aspect-ratio values.
"""

import json
from pathlib import Path


with (Path(__file__).parent / "web" / "presets.json").open(encoding="utf-8") as file:
    RESOLUTION_PRESETS = json.load(file)

ASPECT_RATIOS = ("16:9", "9:16")


class MegapixelResolution:
    """Expose the preset dimensions and orientation to other ComfyUI nodes."""

    @classmethod
    def INPUT_TYPES(cls):
        """Define the selectable presets and their defaults for ComfyUI."""
        return {
            "required": {
                "megapixels": (
                    list(RESOLUTION_PRESETS),
                    {
                        "default": "0.98",
                        "tooltip": "0.98 ist der Standardwert.",
                    },
                ),
                "aspect_ratio": (list(ASPECT_RATIOS), {"default": "16:9"}),
            }
        }

    RETURN_TYPES = ("INT", "INT", "STRING", "STRING")
    RETURN_NAMES = ("height", "width", "orientation", "aspect_ratio")
    OUTPUT_TOOLTIPS = (
        "Height in pixels",
        "Width in pixels",
        "Possible values: landscape or portrait",
        "Possible values: 16:9 or 9:16",
    )
    FUNCTION = "get_resolution"
    CATEGORY = "image/size"
    DESCRIPTION = (
        "Select a megapixel preset and aspect ratio. "
        "0.98 megapixels and 16:9 are the defaults."
    )

    def get_resolution(self, megapixels, aspect_ratio):
        """Return (height, width, orientation, aspect_ratio) for the selection.

        Dimensions are integer pixels. The portrait preset swaps the stored
        landscape width and height; orientation is ``landscape`` or ``portrait``.
        The ComfyUI dropdowns restrict direct selections to the listed choices.
        """
        width, height = RESOLUTION_PRESETS[megapixels]

        if aspect_ratio == "9:16":
            width, height = height, width

        orientation = "portrait" if aspect_ratio == "9:16" else "landscape"
        return (height, width, orientation, aspect_ratio)


NODE_CLASS_MAPPINGS = {
    "MegapixelResolution": MegapixelResolution,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "MegapixelResolution": "Resolution Picker",
}
