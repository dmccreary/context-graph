// Attribute-Based Access Control in Context Graphs — vis-network
// CANVAS_HEIGHT: 670
// A query request carries four groups of attributes (subject, resource, action,
// environment). The policy engine evaluates them and returns PERMIT, REDACT, or
// DENY, and always writes an audit record. The learner changes one attribute
// at a time and watches which checks flip the decision.
//
// The policy evaluated here is a small illustrative one. Its department,
// clearance, contractor-window, and AI-agent rules are the three example rules
// in Chapter 22; the write rule and the trusted-network rule are added so that
// the action and environment attributes also take part in the decision.

const LEVEL = { 1: 'Internal', 2: 'Confidential', 3: 'Restricted' };

const SUBJECTS = {
    analyst:    { opt: 'Finance analyst', lines: ['Finance analyst', 'clearance: Confidential'], dept: 'Finance', clearance: 2 },
    controller: { opt: 'Finance controller', lines: ['Finance controller', 'clearance: Restricted'], dept: 'Finance', clearance: 3 },
    contractor: { opt: 'Finance contractor', lines: ['Finance contractor', 'engaged 60 days ago'], dept: 'Finance', clearance: 2, contractor: true, engaged: 60 },
    sales:      { opt: 'Sales analyst', lines: ['Sales analyst', 'clearance: Confidential'], dept: 'Sales', clearance: 2 },
    legal:      { opt: 'Legal counsel', lines: ['Legal counsel', 'clearance: Restricted'], dept: 'Legal', clearance: 3 },
    agent:      { opt: 'AI agent (Finance user)', lines: ['AI agent, launched by', 'a Finance analyst'], dept: 'Finance', clearance: 2, agent: true }
};
const RESOURCES = {
    finInternal:   { opt: 'Finance · Internal', lines: ['Finance trace · Internal', 'decided 30 days ago'], dept: 'Finance', cls: 1, age: 30 },
    finRestricted: { opt: 'Finance · Restricted', lines: ['Finance trace · Restricted', 'decided 30 days ago'], dept: 'Finance', cls: 3, age: 30 },
    finOld:        { opt: 'Finance · 200 days old', lines: ['Finance trace · Internal', 'decided 200 days ago'], dept: 'Finance', cls: 1, age: 200 },
    legal:         { opt: 'Legal · Restricted', lines: ['Legal trace · Restricted', 'existence is sensitive'], dept: 'Legal', cls: 3, age: 30, sensitive: true }
};
const ACTIONS = {
    read:     { opt: 'Read', lines: ['Read a node\'s content'] },
    traverse: { opt: 'Traverse', lines: ['Traverse an edge', 'to this node'] },
    write:    { opt: 'Write', lines: ['Write to the trace'] }
};
const ENVS = {
    corp:      { opt: 'Corporate network', lines: ['Corporate network', 'managed device'], trusted: true },
    untrusted: { opt: 'Untrusted network', lines: ['Untrusted network', 'unmanaged device'], trusted: false }
};

const SCENARIOS = {
    routine:    { state: { subject: 'analyst', resource: 'finInternal', action: 'read', env: 'corp' },
                  ask: 'Now change one attribute at a time. Which single changes give REDACT, and which give DENY?' },
    clearance:  { state: { subject: 'analyst', resource: 'finRestricted', action: 'read', env: 'corp' },
                  ask: 'Find two different single-attribute changes that turn this into PERMIT.' },
    contractor: { state: { subject: 'contractor', resource: 'finOld', action: 'read', env: 'corp' },
                  ask: 'A role-based rule could not express this. Which two attributes does the failed check compare?' },
    agent:      { state: { subject: 'agent', resource: 'legal', action: 'traverse', env: 'corp' },
                  ask: 'Why DENY here and not REDACT? Then find the one subject for whom this trace is permitted.' },
    network:    { state: { subject: 'analyst', resource: 'finInternal', action: 'read', env: 'untrusted' },
                  ask: 'Subject, resource, and action are identical to scenario 1. What does that tell you about roles alone?' }
};

const GROUPS = [
    { id: 'subject',  title: 'Subject',     y: -120, table: SUBJECTS,
      desc: '<strong>Subject attributes</strong> describe who is asking: role, department, clearance level, and for some subjects extra facts such as a contractor\'s engagement start date or the human who launched an AI agent. They come from the user directory.' },
    { id: 'resource', title: 'Resource',    y: -40,  table: RESOURCES,
      desc: '<strong>Resource attributes</strong> describe the graph node or edge being requested: its owning department, its classification, when the decision was made, and whether its very existence is sensitive. They come from the node\'s metadata, assigned by data classification.' },
    { id: 'action',   title: 'Action',      y: 40,   table: ACTIONS,
      desc: '<strong>Action attributes</strong> say what is being done: read, write, or traverse. Traversal matters most in a graph, because a query that starts in one department can follow a "governed by" edge into another. Every hop is its own access decision.' },
    { id: 'env',      title: 'Environment', y: 120,  table: ENVS,
      desc: '<strong>Environment attributes</strong> describe the context of the request: time of day, network location, device security posture. Under zero trust they are re-evaluated at each significant operation, so moving to an untrusted network restricts access immediately, even mid-session.' }
];

const OUTCOMES = [
    { id: 'permit', y: -98, label: '<b>PERMIT</b>\nfull result', word: 'PERMIT', tail: 'full result returned',
      color: { background: '#c8e6c9', border: '#2e7d32' },
      desc: '<strong>Permit.</strong> Every check passed. The full node or edge is returned and the traversal continues.' },
    { id: 'redact', y: 0, label: '<b>REDACT</b>\nnode exists,\ncontent hidden', word: 'REDACT', tail: 'node exists, content hidden',
      color: { background: '#ffe0b2', border: '#ef6c00' },
      desc: '<strong>Redact.</strong> A placeholder is returned: the node exists but its content is restricted. The query can continue to other nodes, at the cost of revealing that the restricted node exists. Enterprises typically use this when existence is not sensitive.' },
    { id: 'deny', y: 98, label: '<b>DENY</b>\nno result', word: 'DENY', tail: 'no result',
      color: { background: '#ffcdd2', border: '#c62828' },
      desc: '<strong>Deny (no result).</strong> The system behaves as if the node does not exist. Nothing leaks, but the absence can change the meaning of a result. Typically used when existence itself is sensitive, such as certain legal proceedings or HR investigations. The chapter describes one more option, blocking the traversal with an error, which is the most secure but can break queries that assume a connected graph.' }
];

const STATIC_DESC = {
    request: ['Graph query request', '<strong>Graph query request.</strong> Every query to the context graph is tied to an authenticated identity. The request brings four groups of attributes with it, and ABAC evaluates all of them at query time. A role alone cannot express rules such as "a contractor may see the last 90 days, but nothing from before their engagement began."'],
    engine: ['ABAC policy engine', '<strong>ABAC policy engine.</strong> Compares attributes from several sources (the user directory, the node\'s metadata, the query context) and returns a decision. Every traversal step needs an evaluation, so this is the performance-critical path: results are cached and invalidated when the user\'s attributes or the node\'s classification change. The policy in this MicroSim is a small illustrative one: the chapter\'s three example rules plus one write rule and one environment rule.'],
    audit: ['Audit log', '<strong>Audit log.</strong> Every decision is recorded, whatever the outcome: who queried what, and when. For graph systems the log also records the subgraph that was returned, so that after an exposure incident investigators can determine exactly which information was accessed and by whom.']
};

const PASS = { background: '#e8f5e9', border: '#2e7d32' };
const FAIL = { background: '#ffebee', border: '#c62828' };
const GREY = { background: '#f1f3f6', border: '#c3c9d2', font: '#6b7480' };
const BOUNDS = { minX: -392, maxX: 326, minY: -154, maxY: 154 };
const FLOW = { type: 'cubicBezier', forceDirection: 'horizontal', roundness: 0.55 };
const FIT_PAD = { top: 8, right: 10, bottom: 46, left: 10 };

let network, nodes, edges;
let state = Object.assign({}, SCENARIOS.routine.state);
let scenario = 'routine';

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: c.border }, hover: { background: c.background, border: c.border } }; }

// Evaluate the illustrative policy. Returns the individual checks and the decision.
function evaluate() {
    const s = SUBJECTS[state.subject], r = RESOURCES[state.resource], e = ENVS[state.env], a = state.action;
    const checks = [];

    const deptOk = s.dept === r.dept;
    checks.push({ name: 'Department', groups: ['subject', 'resource'], ok: deptOk,
        text: s.agent
            ? (deptOk ? 'the user who launched the agent has access to ' + r.dept : 'the user who launched the agent has no access to ' + r.dept + ', so the agent has none')
            : (deptOk ? 'subject and trace are both ' + r.dept : 'subject is ' + s.dept + ', the trace belongs to ' + r.dept) });

    const clrOk = s.clearance >= r.cls;
    checks.push({ name: 'Clearance', groups: ['subject', 'resource'], ok: clrOk,
        text: LEVEL[s.clearance] + ' clearance ' + (clrOk ? 'covers' : 'is below') + ' a trace classified ' + LEVEL[r.cls] });

    if (s.contractor) {
        const winOk = r.age <= 90 && r.age <= s.engaged;
        checks.push({ name: 'Contractor window', groups: ['subject', 'resource'], ok: winOk,
            text: winOk ? 'the trace is ' + r.age + ' days old: within the last 90 days and after the engagement began'
                        : 'the trace is ' + r.age + ' days old: older than 90 days and from before the engagement began' });
    }

    let actOk = true, actText = a === 'read' ? 'reading needs no extra rule in this policy' : 'each traversal hop is evaluated like a read';
    if (a === 'write') {
        actOk = !s.contractor && !s.agent;
        actText = s.agent ? 'least privilege: this agent was granted read and traverse only'
                : s.contractor ? 'contractors are read-only in this policy'
                : 'employees may write to traces they are permitted to see';
    }
    checks.push({ name: 'Action', groups: ['action'], ok: actOk, text: actText });

    checks.push({ name: 'Environment', groups: ['env'], ok: e.trusted,
        text: e.trusted ? 'corporate network and managed device' : 'untrusted network: access is restricted until conditions change' });

    const allOk = checks.every(c => c.ok);
    let decision, why, tail = null;
    if (allOk) { decision = 'permit'; why = 'Every check passed, so the full result is returned.'; }
    else if (a === 'write') { decision = 'deny'; tail = 'write blocked'; why = 'A check failed, and a write cannot be redacted, so the operation is blocked.'; }
    else if (r.sensitive) { decision = 'deny'; why = 'A check failed and this trace\'s existence is itself sensitive, so the query behaves as if the node does not exist.'; }
    else { decision = 'redact'; why = 'A check failed, but the existence of this trace is not sensitive, so a placeholder is returned.'; }

    const groupOk = {};
    GROUPS.forEach(g => { groupOk[g.id] = checks.filter(c => c.groups.indexOf(g.id) >= 0).every(c => c.ok); });
    return { checks, decision, why, tail, groupOk };
}

function nodeFont(color) {
    return { multi: 'html', size: 13, face: 'Arial', color: color || '#212121',
             bold: { size: 14, face: 'Arial', color: color || '#1a237e' } };
}

function attrLabel(g, ok) {
    const lines = g.table[state[g.id]].lines;
    return '<b>' + g.title + (ok ? '  ✓' : '  ✗') + '</b>\n' + lines.join('\n');
}

function showDecision(res) {
    const o = OUTCOMES.find(x => x.id === res.decision);
    document.getElementById('dt').innerHTML = 'Decision: <span class="' + o.id + '">' + o.word + '</span> — ' + (res.tail || o.tail);
    let html = '<ul>';
    res.checks.forEach(c => {
        html += '<li><span class="' + (c.ok ? 'ok">✓ ' : 'bad">✗ ') + c.name + ':</span> ' + c.text + '</li>';
    });
    html += '</ul><p>' + res.why + '</p>';
    html += '<p class="ask">' + (scenario !== 'custom' ? SCENARIOS[scenario].ask : 'Analyze: which single attribute would you change to reach a different outcome?') + '</p>';
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function update() {
    const res = evaluate();
    const nu = [], eu = [];
    GROUPS.forEach(g => {
        const ok = res.groupOk[g.id], c = ok ? PASS : FAIL;
        nu.push({ id: g.id, label: attrLabel(g, ok), color: solid(c), borderWidth: ok ? 2 : 3, font: nodeFont() });
        eu.push({ id: 'in-' + g.id, color: { color: c.border, highlight: c.border, hover: c.border }, width: ok ? 2 : 3 });
    });
    OUTCOMES.forEach(o => {
        const on = o.id === res.decision;
        nu.push({ id: o.id, color: solid(on ? o.color : GREY), borderWidth: on ? 4 : 1,
                  font: nodeFont(on ? '#212121' : GREY.font) });
        const col = on ? o.color.border : '#d5d9e0';
        eu.push({ id: 'out-' + o.id, width: on ? 4 : 1, dashes: !on, color: { color: col, highlight: col, hover: col } });
    });
    nodes.update(nu);
    edges.update(eu);
    showDecision(res);
    GROUPS.forEach(g => { document.getElementById('a-' + g.id).value = state[g.id]; });
    document.getElementById('scenario').value = scenario;
}

function fitView(animate) {
    const el = document.getElementById('network');
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    const bw = BOUNDS.maxX - BOUNDS.minX, bh = BOUNDS.maxY - BOUNDS.minY;
    const scale = Math.min((w - FIT_PAD.left - FIT_PAD.right) / bw, (h - FIT_PAD.top - FIT_PAD.bottom) / bh, 1.25);
    network.moveTo({
        position: { x: (BOUNDS.minX + BOUNDS.maxX) / 2 - ((FIT_PAD.left - FIT_PAD.right) / 2) / scale,
                    y: (BOUNDS.minY + BOUNDS.maxY) / 2 - ((FIT_PAD.top - FIT_PAD.bottom) / 2) / scale },
        scale: scale,
        animation: animate ? { duration: 300 } : false
    });
}

function buildData() {
    const arrow = { to: { enabled: true, scaleFactor: 0.6 } };
    const n = [], e = [];
    n.push({ id: 'request', label: '<b>Graph Query</b>\n<b>Request</b>', shape: 'box', x: -336, y: 0, margin: 9, borderWidth: 3,
             color: solid({ background: '#c5cae9', border: '#3949ab' }), font: nodeFont() });
    GROUPS.forEach(g => {
        n.push({ id: g.id, label: attrLabel(g, true), shape: 'box', x: -122, y: g.y, margin: 6, borderWidth: 2,
                 widthConstraint: { minimum: 166, maximum: 166 }, heightConstraint: { minimum: 50 }, color: solid(PASS), font: nodeFont() });
        e.push({ id: 'req-' + g.id, from: 'request', to: g.id, arrows: arrow, smooth: FLOW, width: 1.5,
                 color: { color: '#3949ab', highlight: '#3949ab', hover: '#3949ab' } });
        e.push({ id: 'in-' + g.id, from: g.id, to: 'engine', arrows: arrow, smooth: FLOW, width: 2 });
    });
    n.push({ id: 'engine', label: '<b>ABAC Policy</b>\n<b>Engine</b>', shape: 'box', x: 92, y: -14, margin: 11, borderWidth: 3,
             color: solid({ background: '#fff3c4', border: '#c79a00' }), font: nodeFont() });
    n.push({ id: 'audit', label: '<b>Audit Log</b>\nwho · what · when', shape: 'box', x: 92, y: 116, margin: 8, borderWidth: 2,
             color: solid({ background: '#eceff1', border: '#78909c' }), font: nodeFont() });
    e.push({ id: 'log', from: 'engine', to: 'audit', arrows: arrow, smooth: false, width: 1.5, dashes: [5, 4], label: 'always logs',
             color: { color: '#78909c', highlight: '#78909c', hover: '#78909c' },
             font: { size: 12, face: 'Arial', color: '#455a64', strokeWidth: 0, background: '#fafbff' } });
    OUTCOMES.forEach(o => {
        n.push({ id: o.id, label: o.label, shape: 'box', x: 268, y: o.y, margin: 8,
                 widthConstraint: { minimum: 104, maximum: 104 }, color: solid(o.color), font: nodeFont() });
        e.push({ id: 'out-' + o.id, from: 'engine', to: o.id, arrows: arrow, smooth: FLOW });
    });
    return { n, e };
}

function fillSelect(id, table) {
    const sel = document.getElementById(id);
    Object.keys(table).forEach(k => {
        const o = document.createElement('option');
        o.value = k; o.textContent = table[k].opt;
        sel.appendChild(o);
    });
}

function init() {
    GROUPS.forEach(g => fillSelect('a-' + g.id, g.table));
    const d = buildData();
    nodes = new vis.DataSet(d.n);
    edges = new vis.DataSet(d.e);
    const allowMouse = !isInIframe();
    network = new vis.Network(document.getElementById('network'), { nodes: nodes, edges: edges }, {
        layout: { improvedLayout: false },
        physics: { enabled: false },
        nodes: { fixed: { x: true, y: true }, chosen: false },
        edges: { chosen: false },
        interaction: { hover: true, hoverConnectedEdges: false, dragNodes: false, selectConnectedEdges: false,
                       zoomView: allowMouse, dragView: allowMouse,
                       navigationButtons: true, keyboard: { enabled: false } }
    });
    update();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (!p.nodes.length) { showDecision(evaluate()); return; }
        const id = p.nodes[0];
        const g = GROUPS.find(x => x.id === id), o = OUTCOMES.find(x => x.id === id);
        let title, html;
        if (g) { title = g.title + ' attributes'; html = g.desc; }
        else if (o) { title = o.word; html = o.desc; }
        else { title = STATIC_DESC[id][0]; html = STATIC_DESC[id][1]; }
        document.getElementById('dt').textContent = title;
        document.getElementById('db').innerHTML = '<p>' + html + '</p>';
        document.getElementById('dp').scrollTop = 0;
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    GROUPS.forEach(g => {
        document.getElementById('a-' + g.id).addEventListener('change', ev => {
            state[g.id] = ev.target.value;
            scenario = 'custom';
            update();
        });
    });
    document.getElementById('scenario').addEventListener('change', ev => {
        scenario = ev.target.value;
        if (scenario !== 'custom') state = Object.assign({}, SCENARIOS[scenario].state);
        update();
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        scenario = 'routine';
        state = Object.assign({}, SCENARIOS.routine.state);
        update();
        fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
