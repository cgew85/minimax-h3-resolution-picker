![A cheerful robot buried under resolution banners](banner.png)

# Minimax H3 Resolution Picker

> A small, focused [ComfyUI](https://github.com/comfyanonymous/ComfyUI) custom node for selecting consistent image resolutions from megapixel presets.

The **Minimax H3 Resolution Picker** provides a clean pair of dropdowns for choosing a target megapixel value and aspect ratio. It displays the matching resolution directly in the node and returns the width, height, orientation, and aspect ratio.

The node is designed around the resolution presets commonly used for Minimax H3 workflows. The default selection is **0.98 megapixels at 16:9**, producing **1344 × 768**.

## Features

- 14 predefined resolution presets from 0.2 to 2.0 megapixels
- Aspect ratio selection for `16:9` and `9:16`
- Automatic width/height swapping for portrait output
- Useful typed outputs for connecting to other ComfyUI nodes
- Live resolution and orientation display in the node, such as `1344 x 768` and `landscape`
- Default values chosen for a quick, simple workflow setup

## Installation

### Manual installation

1. Open your ComfyUI custom nodes directory:

   ```text
   ComfyUI/custom_nodes/
   ```

2. Clone or copy this repository into that directory:

   ```bash
   cd ComfyUI/custom_nodes
   git clone https://github.com/cgew85/minimax-h3-resolution-picker.git
   ```

   Alternatively, download the repository as a ZIP file and extract the `minimax-h3-resolution-picker` folder into `ComfyUI/custom_nodes/`.

3. Restart ComfyUI, or restart the ComfyUI server if it is already running.

After installation, search for **Resolution Picker** in the node browser under:

```text
image/size
```

## Usage

1. Add the **Resolution Picker** node to your workflow.
2. Select a value from the **Megapixels** dropdown.
   - The default is `0.98`.
3. Select an option from the **Aspect Ratio** dropdown.
   - The default is `16:9`.
4. Read the resulting resolution and orientation directly in the node. Connect the outputs to nodes that accept integer or string values.

The display updates when you change either dropdown. If either input is connected to another node, both display values show `—` because the input value is not known until execution.

For example, the default settings display `1344 x 768` and return:

```text
height:      768
width:       1344
orientation: landscape
aspect_ratio: 16:9
```

Changing the aspect ratio to `9:16` swaps the dimensions while preserving the selected preset. The node displays `768 x 1344` and returns:

```text
height:      1344
width:       768
orientation: portrait
aspect_ratio: 9:16
```

## Inputs

| Input | Type | Default | Description |
|---|---|---:|---|
| **Megapixels** | Dropdown | `0.98` | Selects one of the predefined resolution presets. |
| **Aspect Ratio** | Dropdown | `16:9` | Selects landscape (`16:9`) or portrait (`9:16`) orientation. |

## Outputs

| Output | Type | Description |
|---|---|---|
| **height** | `INT` | The calculated image height in pixels. |
| **width** | `INT` | The calculated image width in pixels. |
| **orientation** | `STRING` | Either `landscape` for `16:9` or `portrait` for `9:16`. |
| **aspect_ratio** | `STRING` | The selected aspect ratio: `16:9` or `9:16`. |

## Resolution presets

The following presets are available. The listed dimensions are the default `16:9` landscape dimensions; `9:16` returns the same values rotated to portrait orientation.

| Megapixels | `16:9` output |
|---:|---:|
| `0.2` | `608 × 352` |
| `0.3` | `736 × 416` |
| `0.4` | `864 × 480` |
| `0.5` | `960 × 544` |
| `0.6` | `1056 × 608` |
| `0.7` | `1152 × 640` |
| `0.8` | `1216 × 672` |
| `0.9` | `1280 × 736` |
| `0.98` | `1344 × 768` |
| `1.0` | `1376 × 768` |
| `1.2` | `1504 × 832` |
| `1.5` | `1664 × 928` |
| `1.8` | `1824 × 1024` |
| `2.0` | `1920 × 1088` |

## Changelog

See the [changelog](CHANGELOG.md) for notable changes.

## License

This project is licensed under the [MIT License](LICENSE).
