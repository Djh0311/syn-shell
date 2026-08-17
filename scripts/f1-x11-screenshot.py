#!/usr/bin/env python3
"""Capture the Syn shell window via Gdk. Isolated F1 evidence only."""

import os
import sys
from pathlib import Path

os.environ["GDK_BACKEND"] = "x11"
os.environ.setdefault("DISPLAY", os.environ.get("DISPLAY") or ":0")
os.environ.pop("WAYLAND_DISPLAY", None)

import gi

gi.require_version("Gdk", "3.0")
from gi.repository import Gdk  # noqa: E402


def window_title(window) -> str:
    try:
        return window.get_title() or ""
    except Exception:
        return ""


def pick_window():
    display = Gdk.Display.get_default()
    if display is None:
        raise RuntimeError("gdk_display_unavailable")
    screen = display.get_default_screen()
    preferred = None
    largest = None
    largest_area = 0
    for window in screen.get_window_stack() or []:
        if window.get_state() & Gdk.WindowState.WITHDRAWN:
            continue
        geometry = window.get_geometry()
        width = geometry.width if hasattr(geometry, "width") else geometry[2]
        height = geometry.height if hasattr(geometry, "height") else geometry[3]
        title = window_title(window)
        if width >= 400 and height >= 300 and ("Syn" in title):
            preferred = window
            break
        area = max(width, 0) * max(height, 0)
        if area > largest_area and width >= 400 and height >= 300:
            largest = window
            largest_area = area
    if preferred or largest:
        return preferred or largest
    return screen.get_root_window()


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: f1-x11-screenshot.py DEST.png", file=sys.stderr)
        return 2
    dest = Path(sys.argv[1])
    dest.parent.mkdir(parents=True, exist_ok=True)
    window = pick_window()
    if window is None:
        raise RuntimeError("no_window")
    width = window.get_width()
    height = window.get_height()
    pixbuf = Gdk.pixbuf_get_from_window(window, 0, 0, width, height)
    if pixbuf is None:
        raise RuntimeError("pixbuf_failed")
    pixbuf.savev(str(dest), "png", [], [])
    title = window_title(window)
    print(f"wrote {dest} {pixbuf.get_width()}x{pixbuf.get_height()} title={title!r}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
