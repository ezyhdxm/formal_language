#!/usr/bin/env python3
"""Crop a figure/table from a paper PDF by locating its caption.

Usage:
  _make_fig.py PDF "Figure 1" OUT.png [--page N] [--zoom 3] [--pad 8]
                [--up 520] [--clip x0 y0 x1 y1]

Strategy: find the caption block; union it with vector drawings and raster
images sitting just above it in the same column; render that clip. A manual
--clip (in PDF points, on the caption's page or --page) overrides detection.
"""
import sys, fitz

def find_caption(doc, caption, page=None):
    pages = [page - 1] if page else range(len(doc))
    for pi in pages:
        p = doc[pi]
        d = p.get_text("dict")
        for b in d["blocks"]:
            if "lines" not in b:
                continue
            txt = "".join(s["text"] for l in b["lines"] for s in l["spans"]).strip()
            if txt.startswith(caption):
                return pi, fitz.Rect(b["bbox"]), txt[:80]
        # fall back: any line starting with caption
        for b in d["blocks"]:
            if "lines" not in b:
                continue
            for l in b["lines"]:
                t = "".join(s["text"] for s in l["spans"]).strip()
                if t.startswith(caption):
                    return pi, fitz.Rect(b["bbox"]), t[:80]
    return None, None, None

def main():
    a = sys.argv
    pdf, caption, out = a[1], a[2], a[3]
    page = zoom = pad = up = None
    clip = None
    i = 4
    while i < len(a):
        if a[i] == "--page": page = int(a[i+1]); i += 2
        elif a[i] == "--zoom": zoom = float(a[i+1]); i += 2
        elif a[i] == "--pad": pad = float(a[i+1]); i += 2
        elif a[i] == "--up": up = float(a[i+1]); i += 2
        elif a[i] == "--clip": clip = [float(x) for x in a[i+1:i+5]]; i += 5
        else: i += 1
    zoom = zoom or 3.0; pad = 8 if pad is None else pad; up = up or 520.0
    doc = fitz.open(pdf)
    pi, cap, captxt = find_caption(doc, caption, page)
    if pi is None and page:
        pi = page - 1
    if pi is None:
        print("CAPTION NOT FOUND:", caption); sys.exit(2)
    p = doc[pi]
    pr = p.rect
    if clip:
        rect = fitz.Rect(*clip)
    else:
        # column of the caption
        cx = (cap.x0 + cap.x1) / 2
        twocol = pr.width > 500  # heuristic
        if twocol:
            colx0, colx1 = (pr.x0, pr.width/2) if cx < pr.width/2 else (pr.width/2, pr.x1)
        else:
            colx0, colx1 = pr.x0, pr.x1
        boxes = [cap]
        for dr in p.get_drawings():
            r = fitz.Rect(dr["rect"])
            rc = (r.x0 + r.x1) / 2
            if colx0 - 5 <= rc <= colx1 + 5 and r.y1 <= cap.y0 + 2 and r.y0 >= cap.y0 - up and r.width > 6 and r.height > 4:
                boxes.append(r)
        try:
            for img in p.get_images(full=True):
                for r in p.get_image_rects(img[0]):
                    rc = (r.x0 + r.x1) / 2
                    if colx0 - 5 <= rc <= colx1 + 5 and r.y1 <= cap.y0 + 2 and r.y0 >= cap.y0 - up:
                        boxes.append(fitz.Rect(r))
        except Exception:
            pass
        rect = boxes[0]
        for b in boxes[1:]:
            rect |= b
        rect = fitz.Rect(rect.x0 - pad, rect.y0 - pad, rect.x1 + pad, rect.y1 + pad)
        rect &= pr
    m = fitz.Matrix(zoom, zoom)
    pix = p.get_pixmap(matrix=m, clip=rect, alpha=False)
    pix.save(out)
    print("OK page=%d clip=[%.0f,%.0f,%.0f,%.0f] %dx%dpx cap=%r"
          % (pi + 1, rect.x0, rect.y0, rect.x1, rect.y1, pix.width, pix.height, captxt))

if __name__ == "__main__":
    main()
