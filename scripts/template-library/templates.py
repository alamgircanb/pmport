"""Content for every template in the library."""

def L(title, n=4, style='plain', hint='', span=1, **kw):
    return dict(t='lines', title=title, n=n, style=style, hint=hint, span=span, **kw)

def T(title, cols, n=8, hint='', span=2, **kw):
    return dict(t='table', title=title, cols=cols, n=n, hint=hint, span=span, **kw)

def KV(title, rows, hint='', span=1, **kw):
    return dict(t='kv', title=title, rows=rows, hint=hint, span=span, **kw)

def C(title, items, cols=3, hint='', span=1, **kw):
    return dict(t='checks', title=title, items=items, cols=cols, hint=hint, span=span, **kw)

def G(title, cells, cols=2, h=150, hint='', span=2, **kw):
    return dict(t='grid', title=title, cells=cells, cols=cols, h=h, hint=hint, span=span, **kw)

def S(roles, title='Approval', span=2):
    return dict(t='sign', title=title, roles=roles, span=span)

def HT(title, html, hint='', span=2):
    return dict(t='html', title=title, html=html, hint=hint, span=span)

def N(html, span=2):
    return dict(t='note', html=html, span=span)

# ---------- special diagrams ----------

def wbs_html():
    l2 = ''
    for i in range(1, 6):
        kids = ''.join(f'<div class="wb l3"><span>1.{i}.{k}</span></div>' for k in range(1, 6))
        l2 += f'<div class="wcol"><div class="wb l2"><span>1.{i}</span></div><div class="wkids">{kids}</div></div>'
    return f'''<div class="wbs"><div class="wtop"><div class="wb l1"><span>1 · Project name</span></div></div>
<div class="wrow">{l2}</div></div>'''

def board_html():
    cols = ['To do', 'In progress', 'Review / test', 'Done']
    out = ''
    for c in cols:
        notes = ''.join('<div class="sticky"><span>ID</span><span>Owner</span></div>' for _ in range(7))
        out += f'<div class="bcol"><div class="bh">{c}</div>{notes}</div>'
    return f'<div class="board">{out}</div>'

def burndown_html():
    w, h, x0, y0 = 600, 390, 46, 20
    gw, gh = w - x0 - 14, h - y0 - 40
    s = [f'<svg viewBox="0 0 {w} {h}" class="bd" role="img" aria-label="Blank burndown grid">']
    for i in range(11):
        x = x0 + gw * i / 10
        s.append(f'<line x1="{x}" y1="{y0}" x2="{x}" y2="{y0+gh}" class="gr"/>')
        s.append(f'<text x="{x}" y="{y0+gh+16}" class="ax" text-anchor="middle">{i}</text>')
    for j in range(11):
        y = y0 + gh * j / 10
        s.append(f'<line x1="{x0}" y1="{y}" x2="{x0+gw}" y2="{y}" class="gr"/>')
        s.append(f'<line x1="{x0-30}" y1="{y}" x2="{x0-6}" y2="{y}" class="tick"/>')
    s.append(f'<line x1="{x0}" y1="{y0}" x2="{x0+gw}" y2="{y0+gh}" class="ideal"/>')
    s.append(f'<line x1="{x0}" y1="{y0}" x2="{x0}" y2="{y0+gh}" class="axl"/><line x1="{x0}" y1="{y0+gh}" x2="{x0+gw}" y2="{y0+gh}" class="axl"/>')
    s.append(f'<text x="{x0+gw/2}" y="{h-4}" class="axt" text-anchor="middle">Sprint day</text>')
    s.append(f'<text x="12" y="{y0+gh/2}" class="axt" text-anchor="middle" transform="rotate(-90 12 {y0+gh/2})">Points remaining (write scale on ticks)</text>')
    s.append(f'<text x="{x0+gw-4}" y="{y0+gh-8}" class="ax" text-anchor="end">dashed line = ideal burn</text>')
    s.append('</svg>')
    return ''.join(s)

def cards_html():
    card = '''<div class="story">
  <div class="sthead"><span>Story ID ______</span><span>Epic ____________</span><span>Points ___</span><span>Priority ___</span></div>
  <div class="stbody">
    <div class="stleft">
      <div class="sf"><b>As a</b><span class="ul"></span></div>
      <div class="sf"><b>I want</b><span class="ul"></span></div>
      <div class="sf"><span class="ul"></span></div>
      <div class="sf"><b>so that</b><span class="ul"></span></div>
      <div class="sf"><span class="ul"></span></div>
    </div>
    <div class="stright">
      <div class="stlab">Acceptance criteria · Given / When / Then</div>
      <div class="sf"><b>Given</b><span class="ul"></span></div>
      <div class="sf"><b>When</b><span class="ul"></span></div>
      <div class="sf"><b>Then</b><span class="ul"></span></div>
      <div class="sf"><span class="ul"></span></div>
      <div class="invest"><span class="cb"></span>I<span class="cb"></span>N<span class="cb"></span>V<span class="cb"></span>E<span class="cb"></span>S<span class="cb"></span>T</div>
    </div>
  </div></div>'''
    return f'<div class="stories">{card * 3}</div>'

def swim_html():
    lanes = ''.join('<div class="lane"><div class="lanek"><span>Role / system</span></div><div class="lanev"></div></div>' for _ in range(5))
    legend = '''<div class="shapes">
<svg viewBox="0 0 30 20" width="30" height="20"><circle cx="10" cy="10" r="7" class="shp"/></svg><span>Start</span>
<svg viewBox="0 0 30 20" width="30" height="20"><circle cx="10" cy="10" r="7" class="shp thick"/></svg><span>End</span>
<svg viewBox="0 0 34 20" width="34" height="20"><rect x="2" y="3" width="28" height="14" rx="3" class="shp"/></svg><span>Task</span>
<svg viewBox="0 0 30 20" width="30" height="20"><path d="M15 1 L28 10 L15 19 L2 10 Z" class="shp"/></svg><span>Decision</span>
<svg viewBox="0 0 30 22" width="30" height="22"><path d="M3 2 H27 V17 Q21 13 15 17 T3 17 Z" class="shp"/></svg><span>Document</span>
<svg viewBox="0 0 34 20" width="34" height="20"><line x1="2" y1="10" x2="28" y2="10" class="shp"/><path d="M24 6 L30 10 L24 14" class="shp"/></svg><span>Flow</span>
</div>'''
    return legend + f'<div class="swim">{lanes}</div>'

def fishbone_html():
    w, h = 980, 360
    cy = h / 2
    s = [f'<svg viewBox="0 0 {w} {h}" class="fish" role="img" aria-label="Blank fishbone diagram">']
    s.append(f'<line x1="30" y1="{cy}" x2="{w-190}" y2="{cy}" class="spine"/>')
    s.append(f'<path d="M{w-190} {cy-16} L{w-170} {cy} L{w-190} {cy+16}" class="spine" fill="none"/>')
    s.append(f'<rect x="{w-168}" y="{cy-60}" width="160" height="120" rx="6" class="head"/>')
    s.append(f'<text x="{w-88}" y="{cy-40}" class="fk" text-anchor="middle">PROBLEM / EFFECT</text>')
    cats = ['People', 'Process', 'Technology', 'Data / materials', 'Environment', 'Measurement']
    xs = [140, 400, 660]
    for k, c in enumerate(cats):
        top = k < 3
        x = xs[k % 3]
        ye = 30 if top else h - 30
        s.append(f'<line x1="{x}" y1="{ye}" x2="{x+110}" y2="{cy}" class="bone"/>')
        s.append(f'<rect x="{x-60}" y="{ye-22 if top else ye-2}" width="120" height="24" rx="4" class="cat"/>')
        s.append(f'<text x="{x}" y="{ye-5 if top else ye+15}" class="ck" text-anchor="middle">{c}</text>')
        for r in range(1, 4):
            t = r / 4
            px = x + 110 * t
            py = ye + (cy - ye) * t
            s.append(f'<line x1="{px}" y1="{py}" x2="{px-110}" y2="{py}" class="rib"/>')
    s.append('</svg>')
    return ''.join(s)

def pig_html():
    """Power / interest grid with axes."""
    q = [('Keep satisfied', 'High power · low interest. Consult on key decisions.', 'q1'),
         ('Manage closely', 'High power · high interest. Engage fully, co-decide.', 'q2'),
         ('Monitor', 'Low power · low interest. Light-touch updates.', 'q3'),
         ('Keep informed', 'Low power · high interest. Regular updates, invite input.', 'q4')]
    cells = ''.join(f'<div class="pq {c}"><div class="gh">{a}</div><div class="ghint">{b}</div></div>' for a, b, c in q)
    return f'''<div class="pig"><div class="pya">POWER / INFLUENCE →</div><div class="pgrid">{cells}</div><div class="pxa">INTEREST →</div></div>'''

def mood_html():
    faces = ''.join(f'<div class="mood"><span class="mc">{i}</span><span>{l}</span></div>' for i, l in
                    [(1, 'Drained'), (2, 'Meh'), (3, 'Okay'), (4, 'Good'), (5, 'Energised')])
    return f'<div class="moods">{faces}</div><div class="hint">Each person marks a tally under one number. Compare with last sprint.</div>'

def heat_html():
    rows = ''
    for p in range(5, 0, -1):
        cells = ''
        for i in range(1, 6):
            sc = p * i
            cls = 'hl' if sc <= 4 else ('hm' if sc <= 12 else 'hh')
            cells += f'<td class="{cls}">{sc}</td>'
        rows += f'<tr><th>{p}</th>{cells}</tr>'
    return f'''<table class="heat"><tbody>{rows}<tr><th></th>{"".join(f"<th>{i}</th>" for i in range(1,6))}</tr></tbody></table>
<div class="hint">Rows = probability, columns = impact. Score = P × I. Green 1–4 · Amber 5–12 · Red 15–25.</div>'''

# ---------- templates ----------

TEMPLATES = []
def add(**t):
    TEMPLATES.append(t)

# ===== PREDICTIVE =====
add(id='project-charter', code='P-01', name='Project Charter', phase='Initiating',
    purpose='Formally authorizes the project and the PM.',
    meta=[('Project name', 3), ('Sponsor', 2), ('Project manager', 2), ('Date', 1.2)],
    blocks=[
        L('Purpose and business need', 3, hint='Why this project, why now? Link to the business case.', span=2),
        T('Measurable objectives and success criteria', [('Objective', 42), ('Success measure', 38), ('Target', 20)], 3,
          hint='Make each objective SMART.'),
        L('In scope', 4, 'bullet'), L('Out of scope', 4, 'bullet'),
        L('Key deliverables', 4, 'check'), L('High-level risks', 4, 'bullet'),
        T('Summary milestones', [('Milestone', 70), ('Due', 30)], 4, span=1),
        T('Summary budget', [('Item', 65), ('Amount', 35)], 4, span=1, pre=['', '', '', 'Total']),
        L('Assumptions and constraints', 3, 'bullet', span=1),
        T('Key stakeholders', [('Name', 50), ('Role', 50)], 3, span=1),
        S(['Sponsor', 'Project manager']),
    ])

add(id='one-page-plan', code='P-02', name='One-Page Project Plan', phase='Planning',
    purpose='A single-page view of what, why, how and when.',
    meta=[('Project name', 3), ('Start date', 1.2), ('Due date', 1.2)],
    blocks=[
        L('Objectives', 3, 'bullet', span=2),
        L('Project description', 4), L('Deliverables', 4, 'check'),
        L('Approach and key ideas', 5, 'bullet'),
        T('Milestone tracker', [('✓', 9), ('Milestone', 63), ('Deadline', 28)], 12, span=1, check=True,
          hint='Tick when complete.'),
        L('Problems or challenges', 5, 'bullet'),
        L('Action plan', 7, 'num'),
        L('Notes', 4, 'bullet', hint='Budget, sponsor, cadence of status reporting.'),
    ])

add(id='stakeholder-register', code='P-03', name='Stakeholder Register', phase='Initiating', land=True,
    purpose='Who is affected, what they need, how to engage them.',
    meta=[('Project name', 3), ('Prepared by', 2), ('Version / date', 1.4)],
    blocks=[
        T('Register', [('ID', 4), ('Name', 11), ('Title / organization', 12), ('Role in project', 11), ('Contact', 11),
                       ('Key requirements and expectations', 19), ('Power H/M/L', 6), ('Interest H/M/L', 6),
                       ('Int / Ext', 5), ('Engagement now → desired', 15)], 14),
        N('<b>Engagement levels:</b> U = Unaware · R = Resistant · N = Neutral · S = Supportive · L = Leading. '
          'Record current (C) and desired (D), e.g. <i>R → S</i>. Review the register at every phase gate.'),
    ])

add(id='wbs', code='P-04', name='Work Breakdown Structure', phase='Planning', land=True,
    purpose='Decomposes the full scope into deliverables and work packages.',
    meta=[('Project name', 3), ('Prepared by', 2), ('Version / date', 1.4)],
    blocks=[
        HT('Decomposition tree', wbs_html(),
           hint='Level 1 is the project. Level 2 is phases or major deliverables. The lowest level is the work package. '
                'Use nouns, not verbs. The 100% rule: children add up to exactly the parent scope.'),
        L('Scope notes and exclusions', 2, span=2),
    ])

wbs_card = ['WBS ID and name', ('Description of work', 4), 'Deliverable', 'Responsible', ('Acceptance criteria', 3),
            'Milestones / dates', 'Resources', 'Cost estimate', 'Dependencies', ('Assumptions and notes', 3)]
add(id='wbs-dictionary', code='P-05', name='WBS Dictionary', phase='Planning',
    purpose='Detail behind each work package in the WBS.',
    meta=[('Project name', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        KV('Work package A', wbs_card, span=2, lw=26),
        KV('Work package B', wbs_card, span=2, lw=26),
    ])

add(id='schedule', code='P-06', name='Project Schedule', phase='Planning', land=True,
    purpose='Activities, dependencies and a week-by-week bar view.',
    meta=[('Project name', 3), ('Schedule owner', 2), ('Baseline date', 1.4)],
    blocks=[
        T('Activities', [('ID', 4), ('Activity', 20), ('Owner', 8), ('Start', 7), ('Finish', 7), ('Dur.', 5), ('Pred.', 6)]
          + [(f'W{i}', 3.58) for i in range(1, 13)], 16,
          hint='Shade the week cells to draw the bar. Mark milestones with ◆. FS = finish-to-start, SS, FF, SF.'),
        N('<b>Critical path:</b> highlight activities with zero total float. Re-baseline only through an approved change request.'),
    ])

add(id='raci', code='P-07', name='RACI Matrix', phase='Planning', land=True,
    purpose='Who is Responsible, Accountable, Consulted and Informed.',
    meta=[('Project name', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        T('Responsibility assignment', [('Activity or deliverable', 28)] + [('Role ______', 9)] * 8, 16),
        N('<b>R</b> Responsible · does the work &nbsp; <b>A</b> Accountable · signs off, exactly one per row &nbsp; '
          '<b>C</b> Consulted · two-way input &nbsp; <b>I</b> Informed · kept up to date.'),
    ])

add(id='communications-plan', code='P-08', name='Communications Management Plan', phase='Planning', land=True,
    purpose='What gets communicated, to whom, how and how often.',
    meta=[('Project name', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        T('Communication matrix', [('Communication', 14), ('Purpose', 18), ('Audience', 14), ('Method / channel', 13),
                                   ('Frequency', 10), ('Owner', 11), ('Format / template', 20)], 11),
        L('Escalation path', 3, 'num', span=1, hint='Who to go to, in order, and within what time.'),
        L('Communication constraints', 3, 'bullet', span=1, hint='Time zones, language, confidentiality, tools.'),
    ])

add(id='risk-register', code='P-09', name='Risk Register', phase='Planning · Monitoring', land=True,
    purpose='Identified risks, their analysis and planned responses.',
    meta=[('Project name', 3), ('Risk owner', 2), ('Last reviewed', 1.4)],
    blocks=[
        T('Risks', [('ID', 4), ('Raised', 6), ('Risk statement: cause → risk → effect', 22), ('Category', 8), ('P 1–5', 5),
                    ('I 1–5', 5), ('Score', 5), ('Strategy', 8), ('Response actions', 16), ('Owner', 7),
                    ('Trigger', 8), ('Status', 6)], 11, span=2),
        N('<b>Threat strategies:</b> escalate, avoid, transfer, mitigate, accept. '
          '<b>Opportunity strategies:</b> escalate, exploit, share, enhance, accept. '
          'Score with the matrix below and review the top risks every status meeting.'),
        HT('Probability × impact matrix', heat_html(), span=1),
        L('Risk review notes', 5, span=1),
    ])

add(id='issue-log', code='P-10', name='Issue Log', phase='Executing · Monitoring', land=True,
    purpose='Problems happening now, who owns them and how they close.',
    meta=[('Project name', 3), ('Log owner', 2), ('Last updated', 1.4)],
    blocks=[
        T('Issues', [('ID', 4), ('Raised', 7), ('Issue description', 22), ('Type', 8), ('Priority', 7), ('Raised by', 8),
                     ('Owner', 8), ('Action / resolution', 19), ('Target', 7), ('Status', 6), ('Closed', 6)], 16),
        N('A risk is uncertain and in the future. An issue is happening now. When a risk occurs, move it here and cross-reference its ID.'),
    ])

add(id='change-request', grow=[1, 2],  code='P-11', name='Change Request', phase='Monitoring & Controlling',
    purpose='Proposes a change to a baseline for review by the CCB.',
    meta=[('CR number', 1), ('Project', 2.4), ('Requested by', 1.6), ('Date', 1)],
    blocks=[
        C('Change type', ['Scope', 'Schedule', 'Cost', 'Quality', 'Resources', 'Other'], 6, span=2),
        L('Description of the change', 3, span=2),
        L('Reason and justification', 3, span=2, hint='What happens if we do not make this change?'),
        T('Impact assessment', [('Area', 16), ('Impact description', 60), ('Estimate', 24)], 6,
          pre=['Scope', 'Schedule', 'Cost', 'Quality', 'Risk', 'Resources']),
        L('Alternatives considered', 3, 'bullet'),
        C('CCB decision', ['Approved', 'Rejected', 'Deferred', 'More info needed'], 2, span=1),
        L('Decision notes', 2, span=2),
        S(['Requester', 'Project manager', 'CCB chair'], 'Sign-off'),
    ])

add(id='status-report', grow=[5, 6],  code='P-12', name='Project Status Report', phase='Monitoring & Controlling',
    purpose='Regular snapshot of health, progress and asks.',
    meta=[('Project', 2.4), ('Reporting period', 1.6), ('Prepared by', 1.4), ('Date', 1)],
    blocks=[
        T('Health', [('Area', 22), ('Status', 22), ('Comment', 56)], 6, rag=[1],
          pre=['Overall', 'Scope', 'Schedule', 'Cost', 'Quality', 'Risks'], hint='Circle G, A or R.'),
        L('Accomplished this period', 4, 'check'), L('Planned next period', 4, 'bullet'),
        T('Milestones', [('Milestone', 46), ('Baseline', 18), ('Forecast', 18), ('Status', 18)], 4, span=1),
        KV('Key metrics', ['% complete', 'Planned value (PV)', 'Earned value (EV)', 'Actual cost (AC)', 'SPI = EV ÷ PV',
                           'CPI = EV ÷ AC'], lw=52),
        T('Top risks and issues', [('Item', 50), ('Owner', 20), ('Next step', 30)], 3),
        L('Decisions or help needed', 2, span=2),
    ])

add(id='lessons-learned', code='P-13', name='Lessons Learned Register', phase='All phases', land=True,
    purpose='Knowledge to repeat or avoid, captured as you go.',
    meta=[('Project name', 3), ('Facilitator', 2), ('Date', 1.2)],
    blocks=[
        T('Lessons', [('ID', 4), ('Phase / area', 10), ('Category', 9), ('What happened', 20), ('Impact + / −', 7),
                      ('Root cause', 15), ('Recommendation', 20), ('Owner', 8), ('Reuse?', 7)], 14),
        N('Capture lessons throughout the project, not only at closure. Categories: scope, schedule, cost, quality, resources, '
          'communications, risk, procurement, stakeholders, technical.'),
    ])

add(id='closure-report', grow=[4],  code='P-14', name='Project Closure Report', phase='Closing',
    purpose='Confirms acceptance, final performance and handover.',
    meta=[('Project name', 3), ('Project manager', 2), ('Closure date', 1.2)],
    blocks=[
        T('Objectives vs results', [('Objective', 40), ('Target', 20), ('Actual', 20), ('Met?', 20)], 4),
        T('Deliverable acceptance', [('Deliverable', 50), ('Accepted by', 30), ('Date', 20)], 4),
        KV('Final performance', ['Planned budget', 'Actual cost', 'Cost variance', 'Planned finish', 'Actual finish',
                                 'Schedule variance'], lw=50),
        C('Closure checklist', ['Formal acceptance received', 'Contracts closed', 'Final invoices paid',
                                'Documents archived', 'Resources released', 'Operations handover done',
                                'Lessons learned shared', 'Team recognized'], 1),
        L('Open items and transition', 3, 'bullet', span=2, hint='Item, new owner, due date.'),
        S(['Sponsor', 'Project manager', 'Operations / client']),
    ])

# ===== AGILE =====
add(id='product-vision-board', code='A-01', name='Product Vision Board', phase='Vision', land=True,
    purpose='Shared picture of who the product serves and why.',
    meta=[('Product', 3), ('Product owner', 2), ('Date', 1.2)],
    blocks=[
        L('Vision statement', 2, span=2, hint='The change the product brings to the world, in one or two sentences.'),
        G('', [('Target group', 'Which users and customers? Which segment first?'),
               ('Needs', 'What problem does it solve? What benefit does it give?'),
               ('Product', 'The 3–5 features or qualities that make it stand out.'),
               ('Business goals', 'How does it help the organization? Revenue, cost, reach.')], 4, 420),
        L('Elevator pitch', 3, span=2, hint='For [target] who [need], [product] is a [category] that [benefit]. '
                                               'Unlike [alternative], it [differentiator].'),
    ])

add(id='product-backlog', code='A-02', name='Product Backlog', phase='Backlog', land=True,
    purpose='Ordered list of everything the product might need.',
    meta=[('Product', 3), ('Product owner', 2), ('Last refined', 1.4)],
    blocks=[
        T('Backlog items', [('Rank', 5), ('ID', 6), ('Item / user story', 33), ('Type', 9), ('Value', 7), ('Points', 7),
                            ('Acceptance criteria / notes', 19), ('Status', 7), ('Sprint', 7)], 16,
          hint='Type: feature, bug, tech debt, spike. Order by value, risk and dependencies. Top items must be ready.'),
    ])

add(id='user-story-cards', code='A-03', name='User Story Cards', phase='Backlog',
    purpose='Three cut-out cards for writing and refining stories.',
    blocks=[HT('', cards_html(), hint='INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable. Cut along the card edges.')])

add(id='sprint-planning', code='A-04', name='Sprint Planning', phase='Sprint',
    purpose='Why, what and how for the coming sprint.',
    meta=[('Team', 2), ('Sprint #', 0.8), ('Sprint dates', 1.8), ('Planning date', 1.2)],
    blocks=[
        L('Sprint goal', 2, span=2, hint='One objective that gives the sprint focus. The why of the sprint.'),
        T('Team capacity', [('Member', 40), ('Days', 18), ('Focus %', 20), ('Hours', 22)], 6, span=1,
          pre=['', '', '', '', '', 'Total']),
        KV('Forecast', ['Last 3 sprints velocity', 'Average velocity', 'Capacity adjustment', 'Points forecast'], lw=55),
        T('Selected backlog items', [('ID', 10), ('Story', 54), ('Points', 12), ('Owner', 24)], 9),
        L('Risks and dependencies', 3, 'bullet'), L('Notes', 3),
    ])

add(id='task-board', code='A-05', name='Sprint Backlog Task Board', phase='Sprint', land=True,
    purpose='Visual plan of tasks for the sprint.',
    meta=[('Team', 2), ('Sprint #', 0.8), ('Sprint goal', 4)],
    blocks=[HT('', board_html(), hint='Write one task per note. Limit work in progress and swarm on blocked items.'),
            L('Blocked items and impediments', 1, 'bullet', span=2)])

add(id='burndown', code='A-06', name='Sprint Burndown Chart', phase='Sprint', land=True,
    purpose='Remaining work plotted each day of the sprint.',
    meta=[('Team', 2), ('Sprint #', 0.8), ('Committed points', 1.4), ('Sprint dates', 1.8)],
    blocks=[
        dict(t='html', title='', span=2, html=f'''<div class="bdwrap"><div>{burndown_html()}</div><div>
          <div class="sh"><span class="sq"></span>Daily log</div>
          <table class="tb"><thead><tr><th style="width:22%">Day</th><th style="width:34%">Remaining</th><th>Note</th></tr></thead>
          <tbody>{"".join(f"<tr><td class='pre'>{i}</td><td></td><td></td></tr>" for i in range(0, 11))}</tbody></table></div></div>'''),
        L('Observations and impediments', 2, 'bullet', span=2),
        N('Plot remaining points (or hours) at the end of each day. Above the ideal line means behind. A flat line means work is stuck or not being updated.'),
    ])

add(id='standup-log', code='A-07', name='Daily Scrum Log', phase='Sprint', land=True,
    purpose='15-minute check of progress toward the sprint goal.',
    meta=[('Team', 2), ('Sprint #', 0.8), ('Date', 1.2), ('Sprint goal', 4)],
    blocks=[
        T('Updates', [('Member', 12), ('Progress since last scrum', 28), ('Plan until next scrum', 28), ('Impediments', 20),
                      ('Help from', 12)], 12),
        L('Parked topics for after the scrum', 3, 'bullet', span=2),
    ])

add(id='sprint-review', grow=[5, 6],  code='A-08', name='Sprint Review', phase='Sprint',
    purpose='Inspect the increment with stakeholders and adapt.',
    meta=[('Team', 2), ('Sprint #', 0.8), ('Review date', 1.2)],
    blocks=[
        L('Sprint goal', 2, span=2),
        C('Goal achieved?', ['Yes', 'Partly', 'No'], 3, span=2),
        T('Increment demonstrated', [('Item', 50), ('Demo by', 20), ('Accepted?', 15), ('Notes', 15)], 6),
        KV('Sprint metrics', ['Points committed', 'Points done', 'Velocity', 'Bugs escaped'], lw=55),
        L('Market or context changes', 4, 'bullet'),
        L('Stakeholder feedback', 4, 'bullet', span=2),
        L('Product backlog updates', 4, 'check', span=2, hint='New, reordered or removed items. Update the release forecast.'),
    ])

add(id='retrospective', grow=[2, 3],  code='A-09', name='Sprint Retrospective', phase='Sprint',
    purpose='Improve how the team works, one sprint at a time.',
    meta=[('Team', 2), ('Sprint #', 0.8), ('Facilitator', 1.6), ('Date', 1)],
    blocks=[
        HT('Team mood', mood_html()),
        G('', [('Went well', 'Keep doing this.', 'gw'), ('To improve', 'What slowed us down?', 'ti'),
               ('Try next', 'Experiments for next sprint.', 'tn'), ('Shout-outs', 'Thanks and recognition.', 'so')], 2, 250),
        T('Last sprint actions', [('Action', 70), ('Done?', 30)], 3, span=1),
        T('New actions', [('Action', 56), ('Owner', 24), ('Due', 20)], 3, span=1),
    ])

dor = ['Written as a user story with clear value', 'Acceptance criteria agreed', 'Estimated by the team',
       'Small enough for one sprint', 'Dependencies identified', 'UX / design attached if needed']
dod = ['Code reviewed and merged', 'Unit and integration tests pass', 'Acceptance criteria met',
       'No open critical defects', 'Docs and release notes updated', 'Accepted by the product owner']
add(id='definition-of-done', grow=[0, 1],  code='A-10', name='Definition of Ready and Done', phase='Team agreements',
    purpose='Shared quality bar before and after work.',
    meta=[('Team', 2), ('Product', 2), ('Agreed on', 1.2)],
    blocks=[
        L('Definition of Ready', 11, 'check', pre=dor, hint='A backlog item may enter a sprint when…'),
        L('Definition of Done', 11, 'check', pre=dod, hint='An increment is done when…'),
        L('Non-functional standards', 4, 'bullet', span=2, hint='Performance, security, accessibility, browser support.'),
        S(['Product owner', 'Scrum master', 'Developers'], 'Team agreement'),
    ])

add(id='release-plan', code='A-11', name='Release Plan', phase='Release', land=True,
    purpose='Which epics and features land in which sprint.',
    meta=[('Product', 2), ('Release name', 1.6), ('Target date', 1.2), ('Avg velocity', 1)],
    blocks=[
        L('Release goal', 2, span=2),
        T('Plan by sprint', [('Theme / epic', 16)] + [(f'Sprint {i}  ___/___', 14) for i in range(1, 7)], 7,
          pre=['Sprint goal', '', '', '', '', '', 'Points planned'], rowh=40),
        L('MVP scope (must ship)', 3, 'check'), L('Risks and dependencies', 3, 'bullet'),
    ])

add(id='working-agreement', grow=[4, 5],  code='A-12', name='Team Working Agreement', phase='Team agreements',
    purpose='How we work together, written by the team.',
    meta=[('Team', 2), ('Agreed on', 1.2), ('Review by', 1.2)],
    blocks=[
        L('Core hours and availability', 3, 'bullet'), L('Communication norms', 3, 'bullet'),
        T('Events', [('Event', 40), ('Day and time', 35), ('Timebox', 25)], 5,
          pre=['Sprint planning', 'Daily scrum', 'Backlog refinement', 'Sprint review', 'Retrospective']),
        L('How we make decisions', 3, 'bullet'), L('How we handle conflict', 3, 'bullet'),
        L('Tools and where things live', 3, 'bullet', span=2),
        L('Team members', 4, span=2, hint='Everyone signs.'),
    ])

# ===== BUSINESS ANALYSIS =====
add(id='business-case', code='B-01', name='Business Case', phase='Needs assessment',
    purpose='Justifies investment by comparing options.',
    meta=[('Initiative', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        L('Problem or opportunity', 3, span=2, hint='What is happening, who is affected, what it costs to do nothing.'),
        L('Desired outcomes', 3, 'bullet', span=2),
        T('Options analysis', [('Option', 18), ('Description', 32), ('Cost', 14), ('Benefits', 18), ('Risks', 18)], 4,
          pre=['Do nothing', '', '', '']),
        L('Recommended option and rationale', 4),
        KV('Financial summary', ['Initial investment', 'Annual benefits', 'Payback period', 'NPV', 'ROI'], lw=48),
        L('Assumptions and constraints', 3, 'bullet'), L('Strategic alignment', 3, 'bullet'),
        S(['Sponsor', 'Finance', 'Business analyst']),
    ])

add(id='ba-plan', grow=[4],  code='B-02', name='Business Analysis Plan', phase='Planning',
    purpose='How analysis will be done, by whom and when.',
    meta=[('Initiative', 3), ('Business analyst', 2), ('Date', 1.2)],
    blocks=[
        C('Approach', ['Predictive', 'Adaptive', 'Hybrid'], 3, span=1),
        C('Prioritization method', ['MoSCoW', 'Ranking', 'Kano', 'Weighted scoring'], 2, span=1),
        T('Stakeholder involvement', [('Stakeholder / group', 32), ('Role', 22), ('Involvement', 26), ('Availability', 20)], 5),
        C('Elicitation techniques', ['Interviews', 'Workshops', 'Observation', 'Surveys', 'Document analysis', 'Prototyping',
                                     'Focus groups', 'Brainstorming', 'Interface analysis'], 3, span=2),
        T('Deliverables and schedule', [('Deliverable', 44), ('Due', 18), ('Reviewer', 20), ('Approver', 18)], 5),
        KV('Governance', ['Approval authority', 'Change control process', 'Decision making'], lw=45),
        KV('Information management', ['Repository / tool', 'Traceability approach', 'Level of detail'], lw=45),
        L('BA performance measures', 3, 'bullet', span=2),
    ])

add(id='stakeholder-analysis', code='B-03', name='Stakeholder Analysis', phase='Planning',
    purpose='Maps power and interest to pick an engagement approach.',
    meta=[('Initiative', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        HT('Power / interest grid', pig_html(), hint='Write stakeholder names or IDs in the matching quadrant.'),
        T('Analysis', [('Stakeholder', 18), ('Power', 8), ('Interest', 8), ('Attitude', 11), ('Key concerns', 27),
                       ('Engagement approach', 28)], 9, hint='Attitude: champion, supporter, neutral, critic, blocker.'),
    ])

add(id='elicitation-record', grow=[3],  code='B-04', name='Elicitation Plan and Record', phase='Elicitation',
    purpose='Prepare a session and capture what came out of it.',
    meta=[('Session', 2), ('Technique', 1.4), ('Facilitator', 1.4), ('Date', 1)],
    blocks=[
        L('Objectives', 3, 'bullet'),
        T('Participants', [('Name', 46), ('Role', 34), ('Present', 20)], 4, span=1),
        L('Agenda and questions', 6, 'num', span=2),
        L('Notes', 5, span=2),
        T('Requirements captured', [('ID', 9), ('Statement', 55), ('Type', 16), ('Source', 20)], 5),
        T('Follow-ups', [('Action', 60), ('Owner', 22), ('Due', 18)], 3),
    ])

add(id='swot', code='B-05', name='SWOT Analysis', phase='Strategy analysis',
    purpose='Internal strengths and weaknesses, external opportunities and threats.',
    meta=[('Subject', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        G('', [('Strengths', 'Internal · helpful', 'sw-s'), ('Weaknesses', 'Internal · harmful', 'sw-w'),
               ('Opportunities', 'External · helpful', 'sw-o'), ('Threats', 'External · harmful', 'sw-t')], 2, 290),
        G('Turn it into strategy (TOWS)', [('SO · use strengths to seize opportunities', ''), ('WO · fix weaknesses to unlock opportunities', ''),
                                         ('ST · use strengths to counter threats', ''), ('WT · reduce weaknesses and avoid threats', '')], 2, 125),
    ])

add(id='brd', grow=[5],  code='B-06', name='Business Requirements Document', phase='Requirements analysis',
    purpose='What the business needs, before any solution design.',
    meta=[('Project', 2.4), ('Version', 0.8), ('Author', 1.4), ('Date', 1)],
    blocks=[
        L('Executive summary', 3, span=2),
        L('Business objectives', 3, 'num'), L('Stakeholders', 3, 'bullet'),
        L('In scope', 3, 'bullet'), L('Out of scope', 3, 'bullet'),
        T('Business requirements', [('ID', 8), ('Requirement', 40), ('Priority', 10), ('Source', 14), ('Acceptance criteria', 28)], 8,
          hint='Priority: Must, Should, Could, Won’t. One requirement per row, testable, no solution words.'),
        L('Assumptions, constraints and dependencies', 3, 'bullet', span=2),
        S(['Business owner', 'Sponsor', 'Business analyst']),
    ])

add(id='rtm', code='B-07', name='Requirements Traceability Matrix', phase='Traceability',
    land=True, purpose='Links each requirement to its source, design and test.',
    meta=[('Project', 3), ('Owner', 2), ('Version / date', 1.4)],
    blocks=[
        T('Traceability', [('Req ID', 6), ('Requirement', 24), ('Type', 8), ('Source / objective', 12), ('Priority', 7),
                           ('Design ref', 8), ('Build ref', 8), ('Test case', 8), ('Test result', 7), ('Status', 7),
                           ('Owner', 5)], 15,
          hint='Type: business, stakeholder, solution (functional / non-functional), transition. Trace backward to objectives and forward to tests.'),
    ])

add(id='use-case', grow=[1],  code='B-08', name='Use Case Specification', phase='Requirements analysis',
    purpose='How an actor achieves a goal with the system.',
    meta=[('Use case ID', 1), ('Use case name', 3), ('Version', 0.8)],
    blocks=[
        KV('Summary', ['Primary actor', 'Secondary actors', 'Description', 'Trigger', 'Preconditions', 'Postconditions'],
           span=2, lw=22),
        T('Main success scenario', [('Step', 8), ('Actor action', 46), ('System response', 46)], 7),
        L('Alternative flows', 3, span=2, hint='Reference the step, e.g. 3a. If the card is expired…'),
        L('Exception flows', 2, span=2),
        L('Business rules', 3, 'bullet'), L('Non-functional notes', 3, 'bullet'),
    ])

add(id='process-map', code='B-09', name='Process Map (Swimlane)', phase='Strategy analysis', land=True,
    purpose='Who does what, in what order, across roles.',
    meta=[('Process', 2.4), ('Owner', 1.4), ('As-is ☐  To-be ☐', 1.3), ('Date', 1)],
    blocks=[
        HT('', swim_html(), hint='Draw one lane per role or system. Flow left to right. Mark pain points with a red ✱.'),
        L('Pain points and improvement ideas', 2, 'bullet', span=2),
    ])

add(id='gap-analysis', code='B-10', name='Gap Analysis', phase='Strategy analysis', land=True,
    purpose='From current state to future state, and what closes the gap.',
    meta=[('Initiative', 3), ('Prepared by', 2), ('Date', 1.2)],
    blocks=[
        T('Gaps', [('Capability / area', 14), ('Current state', 20), ('Future state', 20), ('Gap', 16),
                   ('Action to close', 16), ('Priority', 7), ('Owner', 7)], 11, rowh=34,
          hint='Look across people, process, technology, data and organization.'),
    ])

add(id='root-cause', grow=[1, 2],  code='B-11', name='Root Cause Analysis', phase='Needs assessment', land=True,
    purpose='Fishbone and 5 Whys to find the real cause.',
    meta=[('Problem statement', 4), ('Team', 2), ('Date', 1)],
    blocks=[
        HT('Fishbone (Ishikawa)', fishbone_html(), hint='Write causes on the ribs. Circle the most likely root causes.'),
        L('5 Whys', 5, 'num', span=1, hint='Ask why until you reach a cause you can act on.'),
        L('Root cause and countermeasure', 5, span=1),
    ])

# ===== WORKED EXAMPLES =====
import copy

def by_id(i):
    return next(t for t in TEMPLATES if t['id'] == i)

EXAMPLES = []

ex = copy.deepcopy(by_id('project-charter'))
ex.update(base='project-charter', id='example-charter', code='P-01 · Example', example=True,
          mfill={'Project name': 'Lakeview Clinic online booking', 'Sponsor': 'Dr. Amira Patel',
                 'Project manager': 'Jordan Lee', 'Date': 'Jan 6, 2027'})
f = {
    'Purpose and business need': ['Patients can only book by phone; 38% of calls go unanswered at peak.',
                                  'Front desk spends ~20 hrs/week on scheduling. Competing clinics offer online booking.',
                                  'Delivers objective 2 of the 2027 patient-experience strategy.'],
}
for b in ex['blocks']:
    t = b.get('title')
    if t in f:
        b['fill'] = f[t]
    elif t == 'Measurable objectives and success criteria':
        b['fill'] = [['Let patients book online 24/7', '% of bookings made online', '≥ 40% by Sep 2027'],
                     ['Cut phone scheduling load', 'Front-desk hours on scheduling', '−50% (to 10 hrs/wk)'],
                     ['Reduce no-shows', 'No-show rate after SMS reminders', '12% → 7%']]
    elif t == 'In scope':
        b['fill'] = ['Web + mobile booking page', 'SMS / email reminders', 'Integration with practice system', 'Staff training']
    elif t == 'Out of scope':
        b['fill'] = ['Video consultations', 'Online payments', 'Other clinic locations', 'Patient medical records']
    elif t == 'Key deliverables':
        b['fill'] = ['Booking web app', 'Reminder service', 'Integration + data migration', 'Training + go-live support']
    elif t == 'High-level risks':
        b['fill'] = ['Practice-system API limits', 'Privacy review delays (PHIPA)', 'Low adoption by older patients',
                     'Key developer availability']
    elif t == 'Summary milestones':
        b['fill'] = [['Charter approved', 'Jan 15'], ['Requirements signed off', 'Feb 28'], ['Pilot live', 'May 31'],
                     ['Full launch', 'Jul 15']]
    elif t == 'Summary budget':
        b['fill'] = [['Vendor + development', '$96,000'], ['Integration + testing', '$28,000'], ['Training + contingency', '$16,000'],
                     ['', '$140,000']]
    elif t == 'Assumptions and constraints':
        b['fill'] = ['Vendor API available by Feb', 'Budget capped at $140K', 'Must meet PHIPA privacy rules']
    elif t == 'Key stakeholders':
        b['fill'] = [['Dr. A. Patel', 'Sponsor'], ['M. Chen', 'Front-desk lead'], ['IT vendor', 'Build + support']]
EXAMPLES.append(ex)

ex = copy.deepcopy(by_id('sprint-planning'))
ex.update(base='sprint-planning', id='example-sprint-planning', code='A-04 · Example', example=True,
          mfill={'Team': 'Booking squad', 'Sprint #': '3', 'Sprint dates': 'Mar 1 – Mar 12, 2027', 'Planning date': 'Mar 1'})
for b in ex['blocks']:
    t = b.get('title')
    if t == 'Sprint goal':
        b['fill'] = ['A patient can pick a doctor and an open slot, book it, and get an email confirmation.']
    elif t == 'Team capacity':
        b['fill'] = [['Sam (dev)', '9', '70%', '50'], ['Priya (dev)', '10', '70%', '56'], ['Luis (dev)', '7', '70%', '39'],
                     ['Kim (QA)', '10', '75%', '60'], ['Ana (UX)', '5', '60%', '24'], ['', '41', '', '229']]
    elif t == 'Forecast':
        b['fill'] = {'Last 3 sprints velocity': '21 · 24 · 23', 'Average velocity': '≈ 23 pts',
                     'Capacity adjustment': 'Luis off 3 days → −2 pts', 'Points forecast': '21 pts'}
    elif t == 'Selected backlog items':
        b['fill'] = [['BK-12', 'As a patient I want to see open slots by doctor', '5', 'Sam'],
                     ['BK-13', 'As a patient I want to book a slot in 3 taps', '8', 'Priya'],
                     ['BK-15', 'As a patient I want an email confirmation', '3', 'Luis'],
                     ['BK-18', 'As front desk I want booked slots to block the calendar', '5', 'Sam + Kim'],
                     ['', '', '21', '']]
    elif t == 'Risks and dependencies':
        b['fill'] = ['Vendor calendar API sandbox access', 'Email template needs privacy wording', 'BK-18 depends on BK-13']
    elif t == 'Notes':
        b['fill'] = ['Refinement Wed 2 pm', 'Demo to front desk at sprint review']
EXAMPLES.append(ex)

ex = copy.deepcopy(by_id('rtm'))
ex.update(base='rtm', id='example-rtm', code='B-07 · Example', example=True,
          mfill={'Project': 'Lakeview Clinic online booking', 'Owner': 'R. Okafor (BA)', 'Version / date': 'v1.2 · Mar 20'})
ex['blocks'][0]['fill'] = [
    ['BR-01', 'Patients can book appointments online 24/7', 'Business', 'Obj. 1', 'Must', '—', '—', '—', '—', 'Approved', 'RO'],
    ['SR-04', 'Patient sees open slots filtered by doctor', 'Solution · F', 'BR-01', 'Must', 'UX-02', 'BK-12', 'TC-031', 'Pass', 'Done', 'Sam'],
    ['SR-05', 'Booking takes no more than 3 steps', 'Solution · F', 'BR-01', 'Must', 'UX-03', 'BK-13', 'TC-034', 'Pass', 'Done', 'Priya'],
    ['SR-06', 'Confirmation email within 1 minute', 'Solution · NF', 'BR-01', 'Should', 'ARC-1', 'BK-15', 'TC-040', 'Fail', 'Fixing', 'Luis'],
    ['BR-02', 'Reduce front-desk scheduling effort', 'Business', 'Obj. 2', 'Must', '—', '—', '—', '—', 'Approved', 'RO'],
    ['SR-09', 'Booked slots block the practice calendar', 'Solution · F', 'BR-02', 'Must', 'INT-1', 'BK-18', 'TC-052', '—', 'In dev', 'Sam'],
    ['SH-03', 'Front desk can override a booking', 'Stakeholder', 'BR-02', 'Should', 'UX-07', '—', '—', '—', 'Draft', 'RO'],
    ['TR-01', 'Migrate 1,200 future appointments', 'Transition', 'BR-02', 'Must', 'DM-1', 'MIG-1', 'TC-070', '—', 'Planned', 'Kim'],
]
EXAMPLES.append(ex)
