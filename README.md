# TurtleID models

Model files and the model list for the TurtleID app.

- `models.json`: the list the app downloads from
  https://keoramets.github.io/turtleid-models/models.json
- The `.onnx` files are attached to this repository's releases.

Each entry in `models.json` is the model's `.json` card plus a `url`. The app
checks the downloaded file against the card's `md5` before installing it.

## Adding a model

1. Export it in the TurtleID repo: `ml\.venv\Scripts\python.exe ml\export_onnx.py <name>`
2. Make a release here with a tag such as `<id>-<version>` and attach the `.onnx` and `.json`.
3. Add the card plus its `url` to `models.json` and push.

## Licences

DINOv2 Small: Apache License 2.0, Copyright Meta Platforms, Inc. and affiliates.
https://github.com/facebookresearch/dinov2