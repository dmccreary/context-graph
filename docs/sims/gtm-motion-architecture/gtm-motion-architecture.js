// Go-To-Market Motion Architecture — vis-network
// CANVAS_HEIGHT: 640
// Three go-to-market motions shown as one connected sequence. Step through the
// motions with Previous/Next, or click any node. Content follows Chapter 19.

const NODES = [
    { id: 'target', kind: 'people', shape: 'ellipse', x: -300, y: 0, label: 'Target\nCustomer',
      desc: '<strong>Target customer.</strong> An organization with a candidate beachhead workflow. Before investing in a proof of concept, confirm the customer has a sponsor with budget authority, not just an enthusiast without buying power.' },
    { id: 'proof', kind: 'motion', x: -150, y: 0, label: 'Proof-First\nSales Motion',
      desc: '<strong>Proof-first sales motion.</strong> A context graph\'s value depends on the customer\'s own decision data, which must be ingested, structured, and queried before the system can show anything. So the startup commits to a limited proof of concept, often at low or no cost, before the customer commits to a broader purchase.' },
    { id: 'win', kind: 'outcome', x: 0, y: 0, label: 'Beachhead\nWorkflow Win',
      desc: '<strong>Beachhead workflow win.</strong> The proof of concept met its written success criteria on one workflow. This is the hinge of the diagram: it produces the internal champion and the demonstrated value that both later motions build on.' },
    { id: 'champ', kind: 'people', shape: 'ellipse', x: 70, y: -88, label: 'Internal\nChampion',
      desc: '<strong>Internal champion.</strong> Typically the person who sponsored the proof of concept. They understand the technology, have seen the ROI, and have credibility with other decision-makers.' },
    { id: 'expand', kind: 'motion', x: 218, y: -88, label: 'Champion-Driven\nExpansion',
      desc: '<strong>Champion-driven expansion.</strong> The system expands horizontally inside the organization because the champion advocates for it. This is more efficient than cold outbound sales, so the product should make it easy for a champion to show value to a new team.' },
    { id: 'adjacent', kind: 'outcome', x: 362, y: -88, label: 'Adjacent\nWorkflows',
      desc: '<strong>Adjacent workflows.</strong> Neighboring workflows and teams in the same organization adopt the system, widening decision trace coverage with each one.' },
    { id: 'partner', kind: 'motion', x: 120, y: 88, label: 'Integration\nPartnership',
      desc: '<strong>Integration partnership.</strong> Partner with ETL vendors, iPaaS platforms, or the API ecosystems of major incumbents instead of building every connector yourself. If you can ingest from any system the partner supports, you inherit its connector library.' },
    { id: 'newcust', kind: 'outcome', x: 300, y: 88, label: 'New Customer\nAcquisition',
      desc: '<strong>New customer acquisition.</strong> With inherited connectors, integration plumbing stops limiting which customers you can serve, letting the startup scale beyond what its own engineering team could build.' },
    { id: 'n-poc', kind: 'note', x: -150, y: -78, label: 'One workflow\n60–90 day POC',
      desc: '<strong>Planning note — POC scope.</strong> Scope the proof of concept to a single beachhead workflow, with a clear measurable outcome (decision speed, escalation rate, compliance exception resolution time), and finish within 60–90 days.' },
    { id: 'n-tmpl', kind: 'note', x: 218, y: -156, label: 'Template library · ROI calculator',
      desc: '<strong>Planning note — expansion kit.</strong> Give the champion a lightweight onboarding flow, a template library for common decision schemas, and an ROI calculator that uses the organization\'s own data.' },
    { id: 'n-conn', kind: 'note', x: 120, y: 156, label: 'Inherited connector library',
      desc: '<strong>Planning note — keep the value in the graph.</strong> Partnerships create dependency: a partner may build a competing capability. Keep your proprietary value in the graph layer and the AI layer. If the connector logic is all you have, you are an integration vendor, not a context graph vendor.' }
];

const EDGES = [
    { id: 'e1', from: 'target', to: 'proof', label: 'outbound reach' },
    { id: 'e2', from: 'proof', to: 'win', label: 'POC success' },
    { id: 'e3', from: 'win', to: 'champ' },
    { id: 'e4', from: 'champ', to: 'expand' },
    { id: 'e5', from: 'expand', to: 'adjacent' },
    { id: 'e6', from: 'win', to: 'partner' },
    { id: 'e7', from: 'partner', to: 'newcust' },
    { id: 'n1', from: 'n-poc', to: 'proof', note: true },
    { id: 'n2', from: 'n-tmpl', to: 'expand', note: true },
    { id: 'n3', from: 'n-conn', to: 'partner', note: true }
];

const STEPS = [
    { title: 'Overview', focus: null,
      html: '<p>A go-to-market strategy for a context graph startup is not one fixed approach. It is three motions that build on each other: a <strong>proof-first sale</strong> wins the beachhead, an <strong>internal champion</strong> carries the system to adjacent workflows, and <strong>integration partnerships</strong> extend its reach.</p><p>Press <strong>Next</strong> to walk through the motions, or click any node.</p>' },
    { title: 'Motion 1 — Proof-First Sales', focus: ['target', 'proof', 'win', 'n-poc', 'e1', 'e2', 'n1'],
      html: '<p>Buyers cannot evaluate a context graph without seeing it work on their own data, so you run a limited proof of concept first: one beachhead workflow, one measurable outcome, 60–90 days.</p><p><strong>Risk:</strong> the POC consumes engineering for a deal that may not close. <strong>Mitigate:</strong> write the success criteria before starting, confirm a sponsor with budget authority, and treat the POC as data collection that improves the product either way.</p><p class="plan">Plan it: which workflow, which metric, and who holds the budget?</p>' },
    { title: 'Motion 2 — Champion-Driven Expansion', focus: ['win', 'champ', 'expand', 'adjacent', 'n-tmpl', 'e3', 'e4', 'e5', 'n2'],
      html: '<p>Once the beachhead proves value, the POC sponsor becomes an internal champion who advocates for adjacent workflows and teams. That is more efficient than cold outbound because the champion understands the technology, has seen the ROI, and is trusted by other decision-makers.</p><p><strong>Enable it:</strong> a lightweight onboarding flow, a template library of common decision schemas, and an ROI calculator built on the organization\'s own data.</p><p class="plan">Plan it: who is your champion, and what will you hand them to win the next team?</p>' },
    { title: 'Motion 3 — Integration Partnership', focus: ['win', 'partner', 'newcust', 'n-conn', 'e6', 'e7', 'n3'],
      html: '<p>A context graph is only as valuable as the data it ingests. Building every connector yourself turns the company into integration plumbing, so partner with ETL vendors, iPaaS platforms, or incumbent API ecosystems and inherit their connector libraries.</p><p><strong>Risk:</strong> dependency, since a partner may build a competing capability. <strong>Mitigate:</strong> keep your proprietary value in the graph layer and the AI layer, not in the connectors.</p><p class="plan">Plan it: which connectors will you inherit, and what stays proprietary?</p>' }
];

const KIND = {
    motion:  { background: '#c5cae9', border: '#3949ab' },
    outcome: { background: '#c8e6c9', border: '#2e7d32' },
    people:  { background: '#fff3c4', border: '#c79a00' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };
const EDGE_COLOR = '#3949ab';
const NOTE_COLOR = '#546e7a';
const FIT_PAD = { top: 10, right: 14, bottom: 48, left: 14 };

let network, nodes, edges;
let step = 0;

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }

function nodeLook(n, dimmed) {
    if (n.kind === 'note') {
        return { font: { size: 14, face: 'Arial', color: dimmed ? DIM.font : NOTE_COLOR } };
    }
    const c = dimmed ? DIM : KIND[n.kind];
    return {
        color: { background: c.background, border: c.border,
                 highlight: { background: c.background, border: dimmed ? c.border : '#000000' },
                 hover: { background: c.background, border: c.border } },
        font: { size: 14, face: 'Arial', color: dimmed ? DIM.font : '#212121' }
    };
}

// Edge labels are pushed below the short horizontal edges (vadjust) so the
// neighbouring boxes never cover them.
function edgeLook(e, dimmed) {
    const col = dimmed ? DIM.edge : (e.note ? '#90a4ae' : EDGE_COLOR);
    return { color: { color: col, highlight: col, hover: col },
             font: { size: 14, face: 'Arial', color: dimmed ? DIM.font : '#1a237e', strokeWidth: 4, strokeColor: '#fafbff', vadjust: 34 } };
}

function buildData() {
    const n = NODES.map(d => Object.assign({
        id: d.id, label: d.label, x: d.x, y: d.y,
        shape: d.kind === 'note' ? 'text' : (d.shape || 'box'),
        borderWidth: 2, margin: 9
    }, nodeLook(d, false)));
    const e = EDGES.map(d => Object.assign({
        id: d.id, from: d.from, to: d.to, label: d.label || undefined,
        width: d.note ? 1 : 2, dashes: !!d.note,
        arrows: { to: { enabled: !d.note, scaleFactor: 0.7 } },
        smooth: false
    }, edgeLook(d, false)));
    return { n, e };
}

function applyStep() {
    const focus = STEPS[step].focus;
    nodes.update(NODES.map(d => Object.assign({ id: d.id }, nodeLook(d, focus !== null && focus.indexOf(d.id) < 0))));
    edges.update(EDGES.map(d => Object.assign({ id: d.id }, edgeLook(d, focus !== null && focus.indexOf(d.id) < 0))));
    document.getElementById('step-label').textContent = 'Step ' + (step + 1) + ' of ' + STEPS.length;
    document.getElementById('prev-btn').disabled = step === 0;
    document.getElementById('next-btn').disabled = step === STEPS.length - 1;
    showStepText();
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}
function showStepText() { setPanel(STEPS[step].title, STEPS[step].html); }

function fitView(animate) {
    const el = document.getElementById('network');
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.getIds().forEach(id => {
        const b = network.getBoundingBox(id);
        if (!b) return;
        minX = Math.min(minX, b.left); maxX = Math.max(maxX, b.right);
        minY = Math.min(minY, b.top);  maxY = Math.max(maxY, b.bottom);
    });
    if (!isFinite(minX)) return;
    const scale = Math.min((w - FIT_PAD.left - FIT_PAD.right) / (maxX - minX),
                           (h - FIT_PAD.top - FIT_PAD.bottom) / (maxY - minY), 1.25);
    network.moveTo({
        position: { x: (minX + maxX) / 2 - ((FIT_PAD.left - FIT_PAD.right) / 2) / scale,
                    y: (minY + maxY) / 2 - ((FIT_PAD.top - FIT_PAD.bottom) / 2) / scale },
        scale: scale,
        animation: animate ? { duration: 300 } : false
    });
}

function init() {
    const d = buildData();
    nodes = new vis.DataSet(d.n);
    edges = new vis.DataSet(d.e);
    const allowMouse = !isInIframe();
    network = new vis.Network(document.getElementById('network'), { nodes: nodes, edges: edges }, {
        layout: { improvedLayout: false },
        physics: { enabled: false },
        nodes: { fixed: { x: true, y: true } },
        interaction: { hover: true, hoverConnectedEdges: false, dragNodes: false, selectConnectedEdges: false,
                       zoomView: allowMouse, dragView: allowMouse,
                       navigationButtons: true, keyboard: { enabled: false } }
    });
    applyStep();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (!p.nodes.length) { showStepText(); return; }
        const n = NODES.find(x => x.id === p.nodes[0]);
        if (n) setPanel(n.label.replace(/\n/g, ' '), n.desc);
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('prev-btn').addEventListener('click', () => {
        if (step > 0) { step--; network.unselectAll(); applyStep(); }
    });
    document.getElementById('next-btn').addEventListener('click', () => {
        if (step < STEPS.length - 1) { step++; network.unselectAll(); applyStep(); }
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        step = 0; network.unselectAll(); applyStep(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
