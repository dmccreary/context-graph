// Adoption Roadmap Timeline — vis-network
// CANVAS_HEIGHT: 640
// Five adoption phases laid out left to right as a timeline, with a go/no-go
// gate at the end of each of the first four phases. Step through with
// Previous/Next or click any node. Content follows Chapter 20.

const SPACING = 138;

const PHASES = [
    { id: 'p0', label: 'Phase 0\nPreparation\nWeeks 1–8', note: 'Success criteria\nBaseline metrics\nBrief stakeholders',
      title: 'Phase 0 — Preparation (weeks 1–8)',
      html: '<p><strong>Do:</strong> define success criteria, select pilot participants, measure baseline metrics, establish support infrastructure, and brief all stakeholder groups.</p><p><strong>Why it comes first:</strong> every later go/no-go decision is judged against the success criteria written here, and a pilot with no baseline cannot answer "compared to what?"</p><p class="plan">Plan it: which metrics will you baseline, and who signs the success criteria?</p>' },
    { id: 'p1', label: 'Phase 1\nBeachhead\nPilot\nWeeks 9–24', note: '8–20 pilot users\nBi-weekly feedback\nFirst case study',
      title: 'Phase 1 — Beachhead Pilot (weeks 9–24)',
      html: '<p><strong>Do:</strong> deploy with the pilot group, collect feedback bi-weekly, instrument measurement, fix critical issues, and generate the first internal case study.</p><p><strong>Scale:</strong> a pilot group of 8–20 participants that reflects the range of people in the workflow, including at least two skeptics.</p><p class="plan">Plan it: who is in the pilot group, and who is their dedicated point of contact?</p>' },
    { id: 'p2', label: 'Phase 2\nBeachhead\nRollout\nWeeks 25–40', note: 'Full workflow team\nRefined training\nSponsor reporting',
      title: 'Phase 2 — Beachhead Rollout (weeks 25–40)',
      html: '<p><strong>Do:</strong> expand to the full target workflow team, refine training and onboarding materials using what the pilot taught you, establish a regular reporting cadence to executive sponsors, and begin identifying the workflows for Phase 3.</p><p class="plan">Plan it: what did the pilot teach you that changes the onboarding material, and which workflow is next?</p>' },
    { id: 'p3', label: 'Phase 3\nAdjacent\nExpansion\nWeeks 41–80', note: 'Adjacent workflow\nCross-functional\ngovernance',
      title: 'Phase 3 — Adjacent Expansion (weeks 41–80)',
      html: '<p><strong>Do:</strong> deploy to the first adjacent workflow using the playbook developed in Phases 1–2, establish cross-functional governance, and measure inter-workflow benefits: the gains that only appear when several workflows share one knowledge graph.</p><p class="plan">Plan it: which benefit would only show up once two workflows share the same graph?</p>' },
    { id: 'p4', goal: true, label: 'Phase 4\nCenter of\nExcellence\nMonth 20+', note: 'Operational team\nGovernance policies\nTrain departments',
      title: 'Phase 4 — Center of Excellence (month 20+)',
      html: '<p><strong>Do:</strong> transition from a project team to an operational team, establish governance policies, build internal expertise, and begin training adjacent departments to deploy independently.</p><p><strong>End state:</strong> the organization can deploy, maintain, and expand context graph systems on its own, with shared standards and a library of reusable templates.</p><p class="plan">Plan it: which standards must be shared so that separate business units build compatible graphs?</p>' }
];

// One gate after each of phases 0-3. "ask" lists what that phase was meant to deliver.
const GATES = [
    { after: 0, ask: 'Are the success criteria agreed by every stakeholder group, the baseline measured, and the pilot participants and support in place?' },
    { after: 1, ask: 'Did the pilot meet the success criteria written in Phase 0? Exit criteria set in advance decide whether the pilot is extended, expanded, or terminated.' },
    { after: 2, ask: 'Is the full workflow team using the system, are sponsors receiving regular reports, and is the next workflow identified?' },
    { after: 3, ask: 'Did the playbook work on an adjacent workflow, is cross-functional governance in place, and are inter-workflow benefits being measured?' }
];

const OVERVIEW = {
    title: 'Overview',
    html: '<p>An adoption roadmap sequences <strong>organizational</strong> changes, not product features. It runs from an initial beachhead workflow to an organization that can deploy context graphs on its own.</p><p>At the end of each phase the roadmap is reviewed with executive sponsors, who make an explicit <strong>go/no-go decision</strong> against the success criteria defined in Phase 0. Press <strong>Next</strong> to walk the roadmap, or click any node.</p>'
};

const COLORS = {
    phase: { background: '#c5cae9', border: '#3949ab' },
    gate:  { background: '#fff3c4', border: '#c79a00' },
    goal:  { background: '#c8e6c9', border: '#2e7d32' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };
const FIT_PAD = { top: 10, right: 14, bottom: 48, left: 14 };

let network, nodes, edges;
let step = 0;                       // 0 = overview, then phases and gates in time order
let nodeDefs = [], edgeDefs = [], STEPS = [OVERVIEW];
let gateNeighbors = {};             // gate step -> the two phases it sits between

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function px(i) { return (i - 2) * SPACING; }

function defineGraph() {
    PHASES.forEach((p, i) => {
        const s = STEPS.length;
        STEPS.push({ title: p.title, html: p.html });
        nodeDefs.push({ id: p.id, step: s, kind: p.goal ? 'goal' : 'phase', shape: 'box', x: px(i), y: 0, label: p.label, size: 13, borderWidth: 3 });
        nodeDefs.push({ id: p.id + '-note', step: s, kind: 'note', shape: 'text', x: px(i), y: -110, label: p.note, size: 13 });
        edgeDefs.push({ id: p.id + '-e-note', step: s, from: p.id + '-note', to: p.id, type: 'note' });
        if (i < PHASES.length - 1) edgeDefs.push({ id: p.id + '-next', step: s, from: p.id, to: PHASES[i + 1].id, type: 'main' });
        const g = GATES.find(x => x.after === i);
        if (g) {
            const gs = STEPS.length, gid = 'g' + i;
            STEPS.push({ title: 'Go/no-go gate — end of Phase ' + i,
                html: '<p><strong>Ask:</strong> ' + g.ask + '</p><p><strong>Who decides:</strong> the executive sponsor makes the call personally at each phase transition rather than delegating it entirely to the project team.</p><p><strong>Go</strong> moves the roadmap to Phase ' + (i + 1) + '. <strong>No-go</strong> keeps the work in Phase ' + i + ' until the criteria are met, or ends it.</p>' });
            nodeDefs.push({ id: gid, step: gs, kind: 'gate', shape: 'ellipse', x: px(i) + SPACING / 2, y: 112, label: 'Go /\nNo-Go', size: 13, borderWidth: 2 });
            edgeDefs.push({ id: gid + '-in', step: gs, from: p.id, to: gid, type: 'review' });
            edgeDefs.push({ id: gid + '-out', step: gs, from: gid, to: PHASES[i + 1].id, type: 'go' });
            gateNeighbors[gs] = [p.id, PHASES[i + 1].id];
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
    let col = { note: '#90a4ae', main: '#3949ab', review: '#c79a00', go: '#2e7d32' }[d.type];
    if (dimmed) col = DIM.edge;
    return { color: { color: col, highlight: col, hover: col } };
}

// In focus: everything on the overview, the current step's own nodes and edges,
// and (on a gate step) the two phases the gate sits between.
function inFocus(d) {
    if (step === 0 || d.step === step) return true;
    return !!gateNeighbors[step] && gateNeighbors[step].indexOf(d.id) >= 0;
}

function applyStep() {
    nodes.update(nodeDefs.map(d => Object.assign({ id: d.id }, nodeLook(d, !inFocus(d)))));
    edges.update(edgeDefs.map(d => Object.assign({ id: d.id }, edgeLook(d, !inFocus(d)))));
    document.getElementById('step-label').textContent = 'Step ' + (step + 1) + ' of ' + STEPS.length;
    document.getElementById('prev-btn').disabled = step === 0;
    document.getElementById('next-btn').disabled = step === STEPS.length - 1;
    document.getElementById('dt').textContent = STEPS[step].title;
    document.getElementById('db').innerHTML = STEPS[step].html;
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
        id: d.id, label: d.label, shape: d.shape, x: d.x, y: d.y, margin: 8, borderWidth: d.borderWidth || 0
    }, nodeLook(d, false))));
    edges = new vis.DataSet(edgeDefs.map(d => Object.assign({
        id: d.id, from: d.from, to: d.to,
        width: d.type === 'main' ? 3 : (d.type === 'note' ? 1 : 2), dashes: d.type === 'note',
        arrows: { to: { enabled: d.type !== 'note', scaleFactor: 0.7 } }, smooth: false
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
        if (d) { step = d.step; applyStep(); }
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
