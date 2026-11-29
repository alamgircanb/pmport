import json, os, re, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
gp = os.path.join(D, 'grow.json')
json.dump({}, open(gp, 'w'))
for it in range(4):
    subprocess.run(['python3', 'build.py', 'out'], cwd=D, check=True, capture_output=True)
    r = subprocess.run(['node', 'pdf.js', 'out'] + (['shots'] if it == 3 else []), cwd=D, capture_output=True, text=True)
    g = json.load(open(gp)); changed = False
    for line in r.stdout.splitlines():
        m = re.match(r'(\S+)\s+slack (-?\d+)', line)
        if not m or m.group(1).startswith('example') or m.group(1) in ('cover', 'contents'): continue
        sid, slack = m.group(1), int(m.group(2))
        if 'FOOT' in line or slack < 0:
            g[sid] = g.get(sid, 0) - 1; changed = True
        elif slack > 40:
            g[sid] = g.get(sid, 0) + max(1, (slack - 16) // 26 // (2 if it == 0 else 1)); changed = True
    if it == 3: print(r.stdout)
    elif changed: json.dump(g, open(gp, 'w'))
print(json.load(open(gp)))
