# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
"""Build the home page contour map from a USGS 3DEP DEM.

    uv run scripts/build-topo.py [path/to/dem.tif]

Default DEM: ~/repos/bench-to-bowl/data/raw/dem.tif (USGS 3DEP, NAD83 / UTM 12N,
public domain; gitignored there, so this script is not part of `npm run build`).

Writes src/assets/topo/wasatch.svg and src/data/topo.json. Needs gdalwarp,
gdal_contour, ogr2ogr, gdallocationinfo and gdaltransform on PATH.
"""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEM = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / "repos/bench-to-bowl/data/raw/dem.tif"

# Crop band in UTM 12N metres: the Wasatch Front from the Salt Lake valley floor
# east across Big and Little Cottonwood canyons.
XMIN, XMAX = 426_700, 454_000
YMIN, YMAX = 4_486_500, 4_502_500
RES = 60  # metres per cell after resampling
INTERVAL = 40  # contour interval, metres
INDEX_EVERY = 5  # every 5th line (200 m) is an index contour
SIMPLIFY = 18  # metres, Douglas-Peucker tolerance
VIEW_W = 1600
VIEW_H = round(VIEW_W * (YMAX - YMIN) / (XMAX - XMIN))

# Approximate summit positions (lat, lon). Each is snapped to the highest DEM
# cell within SNAP_M, and the script prints the snapped elevation so a wrong
# position shows up as a wrong height.
PEAKS = {
    "Mount Olympus": (40.6564, -111.7710),
    "Twin Peaks": (40.5951, -111.7213),
}
# Checked 2026-12-08: both snap inside the window (62 m, 143 m) and land within
# 15 ft of their published summit heights. Superior, American Fork Twin Peaks
# and Pfeifferhorn were tried and dropped: their snapped point depended on the
# window size, so a name could not be pinned to a point.
SNAP_M = 600


def run(*args: str) -> str:
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def transform(points: list[tuple[float, float]], s_srs: str, t_srs: str) -> list[tuple[float, float]]:
    text = "\n".join(f"{a} {b}" for a, b in points) + "\n"
    out = subprocess.run(
        ["gdaltransform", "-s_srs", s_srs, "-t_srs", t_srs, "-output_xy"],
        input=text, check=True, capture_output=True, text=True,
    ).stdout
    return [tuple(map(float, line.split()[:2])) for line in out.strip().splitlines()]


def px(x: float, y: float) -> tuple[float, float]:
    return (
        round((x - XMIN) / (XMAX - XMIN) * VIEW_W, 1),
        round((YMAX - y) / (YMAX - YMIN) * VIEW_H, 1),
    )


def main() -> None:
    if not DEM.exists():
        sys.exit(f"DEM not found: {DEM}")
    with tempfile.TemporaryDirectory() as tmp:
        small = f"{tmp}/dem60.tif"
        run("gdalwarp", "-q", "-te", str(XMIN), str(YMIN), str(XMAX), str(YMAX),
            "-tr", str(RES), str(RES), "-r", "average", str(DEM), small)
        raw = f"{tmp}/contours.geojson"
        run("gdal_contour", "-q", "-i", str(INTERVAL), "-a", "elev", small, raw)
        simple = f"{tmp}/simple.geojson"
        run("ogr2ogr", "-simplify", str(SIMPLIFY), "-f", "GeoJSON", simple, raw)
        features = json.loads(Path(simple).read_text())["features"]

        # Peaks: snap to the local maximum on the full-resolution DEM.
        utm = transform([(lon, lat) for lat, lon in PEAKS.values()], "EPSG:4326", "EPSG:26912")
        peaks = []
        for name, (ux, uy) in zip(PEAKS, utm):
            win = f"{tmp}/win.tif"
            run("gdalwarp", "-q", "-overwrite", "-te", str(ux - SNAP_M), str(uy - SNAP_M),
                str(ux + SNAP_M), str(uy + SNAP_M), str(DEM), win)
            xyz = f"{tmp}/win.xyz"
            run("gdal_translate", "-q", "-of", "XYZ", win, xyz)
            best = max(
                (tuple(map(float, l.split())) for l in Path(xyz).read_text().splitlines()),
                key=lambda t: t[2],
            )
            snap = ((best[0] - ux) ** 2 + (best[1] - uy) ** 2) ** 0.5
            print(f"{name}: {best[2]:.0f} m ({best[2] * 3.28084:,.0f} ft), snapped {snap:.0f} m")
            x, y = px(best[0], best[1])
            peaks.append({"name": name, "elev_m": round(best[2]), "x": x, "y": y})

    paths_minor, paths_index = [], []
    for f in features:
        elev = round(f["properties"]["elev"])
        geom = f["geometry"]
        lines = geom["coordinates"] if geom["type"] == "MultiLineString" else [geom["coordinates"]]
        for line in lines:
            if len(line) < 3:
                continue
            pts = [px(x, y) for x, y in line]
            d = "M" + "L".join(f"{x:g} {y:g}" for x, y in pts)
            (paths_index if elev % (INTERVAL * INDEX_EVERY) == 0 else paths_minor).append(d)

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VIEW_W} {VIEW_H}" '
        f'fill="none" stroke-linecap="round" stroke-linejoin="round">'
        f'<path class="c-minor" d="{" ".join(paths_minor)}"/>'
        f'<path class="c-index" d="{" ".join(paths_index)}"/>'
        "</svg>\n"
    )
    out_svg = ROOT / "src/assets/topo/wasatch.svg"
    out_svg.parent.mkdir(parents=True, exist_ok=True)
    out_svg.write_text(svg)

    (nw, se) = transform([(XMIN, YMAX), (XMAX, YMIN)], "EPSG:26912", "EPSG:4326")
    meta = {
        "source": "USGS 3DEP elevation, public domain",
        "interval_m": INTERVAL,
        "index_every_m": INTERVAL * INDEX_EVERY,
        "view": {"w": VIEW_W, "h": VIEW_H},
        "width_km": round((XMAX - XMIN) / 1000, 2),
        "nw": {"lat": round(nw[1], 4), "lon": round(nw[0], 4)},
        "se": {"lat": round(se[1], 4), "lon": round(se[0], 4)},
        "peaks": peaks,
    }
    (ROOT / "src/data/topo.json").write_text(json.dumps(meta, indent=2) + "\n")
    print(f"{len(paths_minor)} minor + {len(paths_index)} index paths, {out_svg.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
