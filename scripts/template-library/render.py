"""Renders the PMPORT project artifact template library to HTML sheets."""
import html as H

TRACKS = {
    'P': ('Predictive', 'pred'),
    'A': ('Agile', 'agile'),
    'B': ('Business Analysis', 'ba'),
}

def esc(s):
    return H.escape(s or '')

def ink(v):
    return f'<span class="ink">{esc(v)}</span>' if v else ''

# ---------- block renderers ----------

def sh(b):
    out = ''
    if b.get('title'):
        out += f'<div class="sh"><span class="sq"></span>{esc(b["title"])}</div>'
    if b.get('hint'):
        out += f'<div class="hint">{esc(b["hint"])}</div>'
    return out

def r_lines(b):
    n = b.get('n', 4)
    style = b.get('style', 'plain')
    fill = b.get('fill', [])
    rows = ''
    for i in range(n):
        v = fill[i] if i < len(fill) else ''
        mark = ''
        if style == 'bullet':
            mark = '<span class="mk">•</span>'
        elif style == 'num':
            mark = f'<span class="mk num">{i+1}.</span>'
        elif style == 'check':
            mark = '<span class="cb"></span>'
        elif style == 'checkdone':
            mark = '<span class="cb done"></span>' if v else '<span class="cb"></span>'
        cls = 'ln' + (' pre' if b.get('pre') and i < len(b.get('pre')) else '')
        txt = esc(b['pre'][i]) if b.get('pre') and i < len(b['pre']) else ink(v)
        rows += f'<div class="{cls}">{mark}<span class="lt">{txt}</span></div>'
    return sh(b) + f'<div class="lines">{rows}</div>'

def r_table(b):
    cols = b['cols']
    fill = b.get('fill', [])
    rowh = b.get('rowh')
    pre = b.get('pre', [])  # printed first-column labels
    head = ''.join(f'<th style="width:{w}%">{esc(c)}</th>' for c, w in cols)
    body = ''
    for i in range(b.get('n', 8)):
        cells = ''
        for j, _ in enumerate(cols):
            v = ''
            if i < len(fill) and j < len(fill[i]):
                v = fill[i][j]
            if j == 0 and i < len(pre) and not v:
                cells += f'<td class="pre">{esc(pre[i])}</td>'
            elif b.get('check') and j == 0:
                cells += f'<td class="c"><span class="cb{" done" if v else ""}"></span></td>'
            elif b.get('rag') and j in b['rag']:
                cells += '<td class="c"><span class="rag g"></span><span class="rag a"></span><span class="rag r"></span></td>'
            else:
                cells += f'<td>{ink(v)}</td>'
        st = f' style="height:{rowh}px"' if rowh else ''
        body += f'<tr{st}>{cells}</tr>'
    return sh(b) + f'<table class="tb"><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table>'

def r_kv(b):
    fill = b.get('fill', {})
    lw = b.get('lw', 34)
    rows = ''
    for lab in b['rows']:
        lines = 1
        if isinstance(lab, tuple):
            lab, lines = lab
        v = fill.get(lab, '')
        vals = v if isinstance(v, list) else [v]
        inner = ''.join(f'<div class="kvl">{ink(vals[k] if k < len(vals) else "")}</div>' for k in range(lines))
        rows += f'<div class="kv"><div class="kvk" style="flex:0 0 {lw}%">{esc(lab)}</div><div class="kvv">{inner}</div></div>'
    return sh(b) + f'<div class="kvs">{rows}</div>'

def r_checks(b):
    cols = b.get('cols', 3)
    on = set(b.get('on', []))
    items = ''.join(
        f'<div class="ci"><span class="cb{" done" if it in on else ""}"></span>{esc(it)}</div>' for it in b['items'])
    return sh(b) + f'<div class="checks" style="grid-template-columns:repeat({cols},1fr)">{items}</div>'

def r_grid(b):
    cols = b.get('cols', 2)
    h = b.get('h', 160)
    cells = ''
    fill = b.get('fill', {})
    for c in b['cells']:
        name, hint = c[0], c[1]
        cls = c[2] if len(c) > 2 else ''
        vals = fill.get(name, [])
        lines = ''.join(f'<div class="gl">{ink(v)}</div>' for v in vals)
        cells += (f'<div class="gc {cls}" style="min-height:{h}px"><div class="gh">{esc(name)}</div>'
                  f'<div class="ghint">{esc(hint)}</div>{lines}</div>')
    return sh(b) + f'<div class="grid" style="grid-template-columns:repeat({cols},1fr)">{cells}</div>'

def r_sign(b):
    cells = ''.join(
        f'<div class="sg"><div class="sgl"></div><div class="sgk">{esc(r)}</div><div class="sgk2">Name · Signature · Date</div></div>'
        for r in b['roles'])
    return sh(b) + f'<div class="signs" style="grid-template-columns:repeat({len(b["roles"])},1fr)">{cells}</div>'

def r_html(b):
    return sh(b) + b['html']

def r_note(b):
    return f'<div class="note">{b["html"]}</div>'

R = {'lines': r_lines, 'table': r_table, 'kv': r_kv, 'checks': r_checks,
     'grid': r_grid, 'sign': r_sign, 'html': r_html, 'note': r_note}

def r_meta(meta, fill):
    items = ''
    for lab, flex in meta:
        items += (f'<div class="mf" style="flex:{flex}"><span class="mk2">{esc(lab)}</span>'
                  f'<span class="mv">{ink(fill.get(lab, ""))}</span></div>')
    return f'<div class="meta">{items}</div>'

def render_sheet(t, page_no=None):
    track, tcls = TRACKS[t['code'][0]]
    land = ' land' if t.get('land') else ''
    ex = t.get('example')
    blocks = ''
    for b in t['blocks']:
        span = ' s2' if b.get('span', 1) == 2 else ''
        blocks += f'<section class="blk{span}">{R[b["t"]](b)}</section>'
    meta = r_meta(t.get('meta', []), t.get('mfill', {})) if t.get('meta') else ''
    tag = f'{track} · {esc(t.get("phase", ""))}'
    exb = '<span class="exb">Worked example</span>' if ex else ''
    return f'''<article class="sheet {tcls}{land}" id="{t['id']}" data-track="{tcls}">
  <header class="band"><div class="bandin">
    <div><div class="tag">{tag}</div><h1>{esc(t['name'])}</h1></div>
    <div class="code">{exb}<span>{esc(t['code'])}</span></div>
  </div><div class="stripe"></div></header>
  {meta}
  <div class="body">{blocks}</div>
  <footer class="foot"><span>PMPORT Template Library · pmport.ca</span><span>{esc(t.get('purpose', ''))}</span></footer>
</article>'''
