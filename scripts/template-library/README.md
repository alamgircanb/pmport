# Template library generator

Builds the printable templates on `/pm-templates`. Content lives in `templates.py`, layout in `render.py` and `sheet.css`.

```
pip install pypdf pillow        # Playwright (node) is also needed for pdf.js
python3 fit.py                  # builds out/*.html and out/all.pdf, sizes rows so every page is full, saves shots/
python3 export.py               # writes public/templates/** and src/app/pages/templates/template-library.json
```

`out/` and `shots/` are build output and are not committed.
