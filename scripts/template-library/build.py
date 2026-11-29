import os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
from render import render_sheet, esc
from templates import TEMPLATES, EXAMPLES

HERE = os.path.dirname(__file__)
CSS = open(os.path.join(HERE, 'sheet.css')).read()
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700&family=Caveat:wght@500;600&display=swap">'

GROUPS = [('P', 'Predictive', 'p', '#0f8b8d', 'Plan-driven projects with defined scope and phase gates.'),
          ('A', 'Agile', 'a', '#d9731f', 'Iterative delivery in sprints with an evolving backlog.'),
          ('B', 'Business Analysis', 'b', '#6a4fb0', 'Needs, requirements and solution evaluation.')]

def cover():
    tr = ''.join(f'<div class="cvtr {c}"><b>{n}</b><span>{sum(1 for t in TEMPLATES if t["code"][0]==k)} templates · {d}</span></div>'
                 for k, n, c, _, d in GROUPS)
    return f'''<article class="sheet cover" id="cover">
<header class="band"><div class="bandin"><div><div class="tag">PMPORT · pmport.ca</div><h1>Template Library</h1></div>
<div class="code"><span>v1 · 2026</span></div></div><div class="stripe"></div></header>
<div class="cvbody">
<div class="cvt">Project Artifact Templates</div>
<div class="cvs">{len(TEMPLATES)} printable, one-page templates for the documents project managers, agile teams and business
analysts produce most. Each page names its purpose and gives short guidance in grey. Three worked examples follow one
clinic booking project from charter to sprint to traceability.</div>
<div class="cvtracks">{tr}</div>
<div class="cvhow">
<div><b>Print or fill</b>Print on Letter paper, or fill in a PDF editor. Landscape pages are for wide registers and logs.</div>
<div><b>Adapt freely</b>Delete what you don’t need. Tailor templates to the project, as PMBOK and the Scrum Guide both expect.</div>
<div><b>Study aid</b>Terms follow PMBOK 7, the Agile Practice Guide, the Scrum Guide and BABOK v3, useful for PMP, PMI-ACP, PMI-PBA and CBAP prep.</div>
</div></div>
<footer class="foot"><span>PMPORT Template Library · pmport.ca</span><span>Free to use and adapt</span></footer></article>'''

def contents():
    cols = ''
    for k, n, c, color, _ in GROUPS:
        items = ''.join(f'<div class="toci"><b><i style="color:{color}">{t["code"]}</i>{esc(t["name"])}</b><div>{esc(t["purpose"])}</div></div>'
                        for t in TEMPLATES if t['code'][0] == k)
        cols += f'<div><div class="toch" style="border-color:{color}">{n}</div>{items}</div>'
    ex = ''.join(f'<div class="toci"><b>{esc(t["name"])}</b><div>{esc(t["code"])}</div></div>' for t in EXAMPLES)
    return f'''<article class="sheet" id="contents">
<header class="band"><div class="bandin"><div><div class="tag">Template Library</div><h1>Contents</h1></div><div class="code"><span>{len(TEMPLATES)+len(EXAMPLES)} pages</span></div></div><div class="stripe"></div></header>
<div class="toc">{cols}</div>
<div class="toc" style="padding-top:12px"><div style="grid-column:1/-1"><div class="toch" style="border-color:#14304f">Worked examples</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0 22px">{ex}</div></div></div>
<div style="flex:1"></div>
<footer class="foot"><span>PMPORT Template Library · pmport.ca</span><span></span></footer></article>'''

def print_doc(sheets, title):
    return f'''<!doctype html><html><head><meta charset="utf-8"><title>{title}</title>{FONTS}
<style>{CSS}
@page{{size:letter portrait;margin:0}}
@page land{{size:letter landscape;margin:0}}
body{{margin:0;background:#fff}}
.sheet{{break-after:page}}
.sheet.land{{page:land}}
</style></head><body>{sheets}</body></html>'''

def all_sheets():
    return [cover(), contents()] + [render_sheet(t) for t in TEMPLATES] + [render_sheet(t) for t in EXAMPLES]

def apply_growth():
    import json
    gp = os.path.join(HERE, 'grow.json')
    grow = json.load(open(gp)) if os.path.exists(gp) else {}
    for t in TEMPLATES + EXAMPLES:
        add = grow.get(t.get('base', t['id']), 0)
        if not add:
            continue
        idx = t.get('grow')
        if idx is None:
            cands = [i for i, b in enumerate(t['blocks']) if b['t'] in ('table', 'lines')]
            wide = [i for i in cands if t['blocks'][i].get('span', 1) == 2]
            idx = [(wide or cands)[-1]] if cands else []
        for i in idx:
            t['blocks'][i]['n'] = t['blocks'][i].get('n', 4) + add

if __name__ == '__main__':
    apply_growth()
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, 'all.html'), 'w').write(print_doc(''.join(all_sheets()), 'PMPORT Project Artifact Templates'))
    for k, n, *_ in GROUPS:
        s = [render_sheet(t) for t in TEMPLATES if t['code'][0] == k] + [render_sheet(t) for t in EXAMPLES if t['code'][0] == k]
        open(os.path.join(out, f'{k}.html'), 'w').write(print_doc(''.join(s), f'PMPORT {n} Templates'))
    os.makedirs(os.path.join(out, 'single'), exist_ok=True)
    for t in TEMPLATES + EXAMPLES:
        open(os.path.join(out, 'single', t['id'] + '.html'), 'w').write(print_doc(render_sheet(t), t['name']))
    print(len(TEMPLATES), 'templates', len(EXAMPLES), 'examples')
