"""Splits the full PDF into one PDF per template, writes thumbnails and the page data for /pm-templates.
Run after fit.py (which builds out/all.pdf and shots/*.png):  python3 export.py"""
import json, os, sys
from pypdf import PdfReader, PdfWriter
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build
build.apply_growth()
from templates import TEMPLATES, EXAMPLES
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
PUB = os.path.join(ROOT, 'public', 'templates')
TRACK = {'P': 'predictive', 'A': 'agile', 'B': 'ba'}
reader = PdfReader(os.path.join(HERE, 'out', 'all.pdf'))
items = []
for i, t in enumerate(TEMPLATES + EXAMPLES):
    w = PdfWriter(clone_from=os.path.join(HERE, 'out', 'single', t['id'] + '.pdf'))
    w.add_metadata({'/Title': f'{t["name"]}{" (worked example)" if t.get("example") else ""} | PMPORT template', '/Author': 'PMPORT (pmport.ca)'})
    with open(os.path.join(PUB, 'pdf', t['id'] + '.pdf'), 'wb') as f: w.write(f)
    im = Image.open(os.path.join(HERE, 'shots', t['id'] + '.png')).convert('RGB'); im.thumbnail((520, 520))
    im.save(os.path.join(PUB, 'thumbs', t['id'] + '.webp'), 'WEBP', quality=78)
    items.append({'id': t['id'], 'code': t['code'], 'name': t['name'], 'track': TRACK[t['code'][0]], 'phase': t.get('phase', ''),
                  'purpose': t['purpose'], 'landscape': bool(t.get('land')), 'example': bool(t.get('example'))})
json.dump(items, open(os.path.join(ROOT, 'src', 'app', 'pages', 'templates', 'template-library.json'), 'w'), indent=1, ensure_ascii=False)
w = PdfWriter(clone_from=reader); w.add_metadata({'/Title': 'PMPORT Project Artifact Templates', '/Author': 'PMPORT (pmport.ca)'})
w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
with open(os.path.join(PUB, 'pmport-project-artifact-templates.pdf'), 'wb') as f: w.write(f)
print(len(items), 'items')
