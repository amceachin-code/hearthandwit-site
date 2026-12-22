"""Make the lane's house pictures (art/lane/house-*.png): the live ones (art/math-hound/street-house-*.png) with the painted name sign taken off
the wall and the plain wall above and below it joined. The board beside each house says the name, so a house says it once.
Run from anywhere: python3 tools/lane-houses.py. The rows were measured from the pictures' pixels; both ends of a cut are plain wall."""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
SOURCE = os.path.join(HERE, "../art/math-hound")
CUTS = {"plus": (450, 725), "times": (450, 735), "div": (450, 730), "frac": (425, 680)}   # rows removed: first, one past last
for name, (top, foot) in CUTS.items():
    whole = Image.open(f"{SOURCE}/street-house-{name}.png").convert("RGBA")
    w, h = whole.size
    out = Image.new("RGBA", (w, h - (foot - top)))
    out.paste(whole.crop((0, 0, w, top)), (0, 0))
    out.paste(whole.crop((0, foot, w, h)), (0, top))
    out.quantize(128, method=Image.Quantize.FASTOCTREE).save(f"{HERE}/../art/lane/house-{name}.png", optimize=True)
    print(name, out.size, os.path.getsize(f"{HERE}/../art/lane/house-{name}.png"))
