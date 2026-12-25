# Kurver til en håndtegnet figur. Kun animation, ingen 3D-objekter.
import bpy
import json
import sys
from pathlib import Path

out = Path(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True)
fps = 60
stage = bpy.context.scene
stage.render.fps = fps
stage.frame_start = 1
stage.frame_end = 360
table = {}


def clip(name, seconds, channels):
    action = bpy.data.actions.new(name)
    action.use_fake_user = True
    store = table[name] = {"seconds": seconds, "channels": {}}
    for key, points in channels.items():
        stage[key] = 0.0
        fc = action.fcurves.new(data_path='["' + key + '"]', action_group=name)
        for t, val in points:
            k = fc.keyframe_points.insert(t * fps + 1, val)
            k.interpolation = "BEZIER"
            k.handle_left_type = k.handle_right_type = "AUTO_CLAMPED"
        fc.update()
        assert abs(fc.evaluate(1) - fc.evaluate(1 + seconds * fps)) < 0.001, (
            key,
            fc.evaluate(1),
            fc.evaluate(1 + seconds * fps),
        )
        store["channels"][key] = [round(fc.evaluate(1 + i), 4) for i in range(round(seconds * fps))]
    return action


h = clip(
    "Hvile",
    6,
    {
        "bryst": [
            (0, 0),
            (0.3, 0.4),
            (1.2, 3.8),
            (1.6, 3.5),
            (2.75, 0.15),
            (3, 0),
            (4.13, 3.1),
            (4.42, 3.15),
            (5.85, 0.05),
            (6, 0),
        ],
        "hofte": [
            (0, -2.5),
            (0.64, -2.2),
            (1.9, 1.8),
            (2.55, 2.1),
            (3.8, 2.6),
            (4.48, 1.15),
            (5.54, -2.4),
            (6, -2.5),
        ],
        "skulder": [
            (0, -4),
            (0.56, -3.3),
            (2.28, 3.6),
            (3.05, 3.3),
            (3.8, 4.6),
            (4.44, 2.9),
            (5.63, -3.9),
            (6, -4),
        ],
        "blik": [
            (0, 0),
            (0.88, 0),
            (1.24, 0.75),
            (1.99, 0.75),
            (2.34, 0),
            (3.92, 0),
            (4.27, -1.0),
            (4.9, -1),
            (5.24, 0),
            (6, 0),
        ],
        "vaaben": [
            (0, -0.055),
            (0.81, 0.015),
            (1.47, 0.07),
            (2.75, -0.025),
            (3.58, -0.03),
            (4.24, 0.07),
            (4.6, 0.15),
            (5.16, 0.02),
            (5.83, -0.055),
            (6, -0.055),
        ],
        "blink": [
            (0, 0),
            (1.02, 0),
            (1.08, 1.0),
            (1.18, 0),
            (4.08, 0),
            (4.16, 1.0),
            (4.26, 0),
            (6, 0),
        ],
    },
)
clip(
    "Hug",
    1.65,
    {
        "frem": [
            (0, 0),
            (0.27, -4),
            (0.6, -9),
            (0.82, 2),
            (0.98, 14),
            (1.085, 14.4),
            (1.38, 4),
            (1.65, 0),
        ],
        "knae": [(0, 0), (0.52, -1.5), (0.72, 0.5), (1.01, 8.5), (1.17, 7.5), (1.65, 0)],
        "arm_x": [
            (0, 19),
            (0.28, 24),
            (0.64, 8),
            (0.79, 19),
            (0.93, 31),
            (0.98, 31.5),
            (1.11, 31),
            (1.65, 19),
        ],
        "arm_y": [
            (0, 16),
            (0.23, -3),
            (0.64, -32),
            (0.775, -24),
            (0.936, 2),
            (0.98, 7),
            (1.12, 6),
            (1.65, 16),
        ],
        "vinkel": [
            (0, -0.65),
            (0.31, -1.23),
            (0.63, -2.42),
            (0.76, -2.06),
            (0.865, -0.84),
            (0.98, 0.36),
            (1.07, 0.31),
            (1.21, 0.38),
            (1.65, -0.65),
        ],
    },
)
clip(
    "Udfald",
    2.4,
    {
        "frem": [
            (0, 0),
            (0.22, -2),
            (0.41, -7),
            (0.64, 2),
            (0.8, 14),
            (0.93, 10),
            (1.39, 0),
            (2.4, 0),
        ],
        "knae": [(0, 0), (0.42, 2), (0.54, 0), (0.82, 6), (1.21, 1), (1.55, 0), (2.4, 0)],
        "arm_x": [
            (0, 15),
            (0.28, 8),
            (0.52, -2),
            (0.66, 19),
            (0.8, 33),
            (0.96, 28),
            (1.25, 18),
            (1.55, 15),
            (2.4, 15),
        ],
        "arm_y": [
            (0, 11),
            (0.32, -15),
            (0.56, -32),
            (0.71, -19),
            (0.8, -9),
            (0.92, -12),
            (1.26, 9),
            (1.5, 11),
            (2.4, 11),
        ],
        "vinkel": [
            (0, -1.23),
            (0.5, -2.39),
            (0.63, -1.72),
            (0.8, -0.25),
            (0.89, -0.39),
            (1.18, -0.71),
            (1.45, -1.23),
            (2.4, -1.23),
        ],
        "skjold": [
            (0, 0),
            (0.59, -8),
            (0.91, -4),
            (1.4, 0),
            (1.84, 8),
            (2, 9),
            (2.11, 5),
            (2.4, 0),
        ],
        "rekyl": [(0, 0), (1.94, 0), (2, 0), (2.08, 7), (2.23, 1), (2.4, 0)],
    },
)
clip(
    "Bueskud",
    2.8,
    {
        "loeft": [
            (0, 0),
            (0.24, 0.09),
            (0.67, 1),
            (1.5, 1),
            (1.67, 0.95),
            (2.35, 0.1),
            (2.54, 0),
            (2.8, 0),
        ],
        "traek": [(0, 0), (0.46, 0), (0.92, 0.62), (1.24, 1), (1.48, 1), (1.52, 0), (2.8, 0)],
        "rekyl": [(0, 0), (1.48, 0), (1.56, 1), (1.71, 0.12), (1.87, 0), (2.8, 0)],
        "frem": [
            (0, 0),
            (0.42, 2),
            (0.89, -1),
            (1.29, -4.5),
            (1.48, -4.5),
            (1.68, -2),
            (2.4, 0),
            (2.8, 0),
        ],
    },
)
stage.animation_data_create()
stage.animation_data.action = h
stage.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(out / "Bevaegelser.blend"), compress=True)
(out / "kurver.json").write_text(json.dumps(table, separators=(",", ":")))
print(
    "Blender",
    bpy.app.version_string,
    [(n, len(c["channels"])) for n, c in table.items()],
    "objekter",
    len(bpy.data.objects),
)
