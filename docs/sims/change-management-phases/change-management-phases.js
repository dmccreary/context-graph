// Change Management Phases — vis-network
// CANVAS_HEIGHT: 610
// Four change management phases in sequence. Each phase has an activity (above)
// and the condition it produces (below). Step through with Previous/Next or
// click any node to jump to its phase. Content follows Chapter 20.

const PHASES = [
    { id: 'p1', x: -285, label: 'Phase 1\nExplain Why', note: 'Frame the problem\nAlign stakeholders', out: 'Pull\ncreated',
      title: 'Phase 1 — Explain Why',
      html: '<p><strong>Principle 1: explain the "why" before the "how."</strong> Do not open with feature training. Open with the structural problem: the current workflow produces worse decisions because it cannot reliably surface relevant precedents. People who recognize the problem approach the system as a solution rather than a tool imposed from above.</p><p><strong>Produces:</strong> pull. The "why" creates pull; the "how" creates only push.</p><p class="plan">Plan it: which recurring decision in your workflow goes wrong because a precedent could not be found?</p>' },
    { id: 'p2', x: -95, label: 'Phase 2\nDemonstrate', note: 'Live demo on\nreal org data', out: 'Credibility\nestablished',
      title: 'Phase 2 — Demonstrate',
      html: '<p><strong>Principle 2: show, don\'t tell.</strong> Run a live demonstration with real organizational data. Ask "has your team ever dealt with a situation like X?" and then query the context graph to surface three prior decisions that addressed similar situations.</p><p><strong>Produces:</strong> credibility. When people see their own organization\'s knowledge retrieved in seconds, the value stops being theoretical.</p><p class="plan">Plan it: which situation would you demo, and which three prior decisions should come back?</p>' },
    { id: 'p3', x: 95, label: 'Phase 3\nEarly Adopters', note: 'Deploy with the five\nlikeliest adopters', out: 'Witnesses\ncreated',
      title: 'Phase 3 — Early Adopters',
      html: '<p><strong>Principle 3: start with witnesses, not converts.</strong> The early goal is not to persuade the skeptics. Identify the five people in the target workflow who are most likely to try new tools and deploy with them first.</p><p><strong>Produces:</strong> witnesses, a critical mass of people who have personally seen the system work.</p><p class="plan">Plan it: who are your five, and what will they see that is worth telling a colleague about?</p>' },
    { id: 'p4', x: 285, label: 'Phase 4\nBroadcast', note: 'Peer testimony\nCase study\nOld-workflow friction', out: 'Broad\nadoption', goal: true,
      title: 'Phase 4 — Broadcast',
      html: '<p><strong>Principles 3 and 4.</strong> Let the witnesses do the internal marketing: skeptics are shown evidence more effectively by peers than by project champions. Then apply <strong>Principle 4: make the old workflow slightly harder</strong>, for example by archiving old channels or applying stricter retention policies so that searching email and Slack becomes slightly less convenient.</p><p><strong>Produces:</strong> broad adoption. Less friction in the new workflow plus more in the old one gives a clear directional incentive.</p><p class="plan">Plan it: whose story will you broadcast, and what friction can you add to the old path?</p>' }
];

const OVERVIEW = {
    title: 'Overview',
    html: '<p>Change management for a context graph is not software training. People are being asked to <strong>trust a new source of information for decisions that matter</strong>, which is a much higher bar.</p><p>The chapter\'s four principles work as a sequence: each phase produces the condition the next one depends on. Press <strong>Next</strong> to walk through the phases, or click any node to jump to its phase.</p>'
};

const COLORS = {
    phase: { background: '#c5cae9', border: '#3949ab' },
    out:   { background: '#fff3c4', border: '#c79a00' },
    goal:  { background: '#c8e6c9', border: '#2e7d32' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };
const FIT_PAD = { top: 10, right: 14, bottom: 48, left: 14 };

let network, nodes, edges;
let step = 0;                       // 0 = overview, 1..4 = phases
let nodeDefs = [], edgeDefs = [];

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }

function defineGraph() {
    PHASES.forEach((p, i) => {
        nodeDefs.push({ id: p.id, phase: i + 1, kind: p.goal ? 'goal' : 'phase', shape: 'box', x: p.x, y: 0, label: p.label, size: 15, borderWidth: 3 });
        nodeDefs.push({ id: p.id + '-note', phase: i + 1, kind: 'note', shape: 'text', x: p.x, y: -96, label: p.note, size: 14 });
        nodeDefs.push({ id: p.id + '-out', phase: i + 1, kind: p.goal ? 'goal' : 'out', shape: 'ellipse', x: p.x, y: 100, label: p.out, size: 14, borderWidth: 2 });
        edgeDefs.push({ id: p.id + '-e-note', phase: i + 1, from: p.id + '-note', to: p.id, note: true });
        edgeDefs.push({ id: p.id + '-e-out', phase: i + 1, from: p.id, to: p.id + '-out', colorKind: p.goal ? 'goal' : 'out' });
        if (i < PHASES.length - 1) {
            edgeDefs.push({ id: p.id + '-next', phase: i + 1, from: p.id, to: PHASES[i + 1].id, main: true });
        }
    });
}

function nodeLook(d, dimmed) {
    if (d.kind === 'note') return { font: { size: d.size, face: 'Arial', color: dimmed ? DIM.font : '#455a64' } };
    const c = dimmed ? DIM : COLORS[d.kind];
    return {
        color: { background: c.background, border: c.border,
                 highlight: { background: c.background, border: dimmed ? c.border : '#000000' },
                 hover: { background: c.background, border: c.border } },
        font: { size: d.size, face: 'Arial', color: dimmed ? DIM.font : '#212121' }
    };
}

function edgeLook(d, dimmed) {
    let col = d.note ? '#90a4ae' : (d.main ? '#3949ab' : COLORS[d.colorKind].border);
    if (dimmed) col = DIM.edge;
    return { color: { color: col, highlight: col, hover: col } };
}

// A node or edge is in focus on the overview, or when it belongs to the current phase.
function inFocus(d) { return step === 0 || d.phase === step; }

function applyStep() {
    nodes.update(nodeDefs.map(d => Object.assign({ id: d.id }, nodeLook(d, !inFocus(d)))));
    edges.update(edgeDefs.map(d => Object.assign({ id: d.id }, edgeLook(d, !inFocus(d)))));
    document.getElementById('step-label').textContent = 'Step ' + (step + 1) + ' of ' + (PHASES.length + 1);
    document.getElementById('prev-btn').disabled = step === 0;
    document.getElementById('next-btn').disabled = step === PHASES.length;
    const s = step === 0 ? OVERVIEW : PHASES[step - 1];
    document.getElementById('dt').textContent = s.title;
    document.getElementById('db').innerHTML = s.html;
    document.getElementById('dp').scrollTop = 0;
}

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
    defineGraph();
    nodes = new vis.DataSet(nodeDefs.map(d => Object.assign({
        id: d.id, label: d.label, shape: d.shape, x: d.x, y: d.y, margin: 9, borderWidth: d.borderWidth || 0
    }, nodeLook(d, false))));
    edges = new vis.DataSet(edgeDefs.map(d => Object.assign({
        id: d.id, from: d.from, to: d.to, width: d.main ? 3 : (d.note ? 1 : 2), dashes: !!d.note,
        arrows: { to: { enabled: !d.note, scaleFactor: 0.7 } }, smooth: false
    }, edgeLook(d, false))));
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
        if (!p.nodes.length) return;
        const d = nodeDefs.find(x => x.id === p.nodes[0]);
        if (d) { step = d.phase; applyStep(); }
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('prev-btn').addEventListener('click', () => {
        if (step > 0) { step--; network.unselectAll(); applyStep(); }
    });
    document.getElementById('next-btn').addEventListener('click', () => {
        if (step < PHASES.length) { step++; network.unselectAll(); applyStep(); }
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        step = 0; network.unselectAll(); applyStep(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
