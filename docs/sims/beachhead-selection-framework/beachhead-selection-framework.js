// Beachhead Selection Framework — vis-network
// CANVAS_HEIGHT: 600
// The learner scores a candidate workflow 1-3 on three signals (exception-heavy,
// high-headcount, glue function). The scores flow into a total, and the total
// selects one of three verdicts. Content follows Chapter 19.

const CRITERIA = [
    { id: 'ex', x: -150, name: 'Exception-Heavy', label: 'Exception-\nHeavy?',
      desc: '<strong>Exception-heavy.</strong> The standard process covers a minority of cases; most real work is exceptions. A context graph records why each one was decided and retrieves that precedent next time. Tests: can you name five to ten recurring exception types? Does the team keep an informal "weird cases" knowledge base?' },
    { id: 'hc', x: 0, name: 'High-Headcount', label: 'High-\nHeadcount?',
      desc: '<strong>High-headcount.</strong> Many people doing similar decision work. Small gains per person add up to a clean ROI story, and every decision becomes a trace: forty analysts making ten decisions a day produce 400 traces a day, a corpus an incumbent cannot easily replicate.' },
    { id: 'gl', x: 150, name: 'Glue Function', label: 'Glue\nFunction?',
      desc: '<strong>Glue function.</strong> A person acts as a manual integration layer between systems and applies judgment to resolve conflicts. They already know what context is needed and often become the champion. If their influence depends on being the only expert, make them the architect of the system.' }
];

const OUTCOMES = [
    { id: 'strong', x: -150, label: 'Total ≥ 7\nStrong\nBeachhead', test: t => t >= 7, cls: 'strong', name: 'Strong beachhead',
      color: { background: '#c8e6c9', border: '#2e7d32' },
      desc: '<strong>Strong beachhead (total 7–9).</strong> The workflow is small enough to deploy in weeks, visible enough to create champions, and valuable enough to show clear ROI. Start here.' },
    { id: 'viable', x: 0, label: 'Total 5–6\nViable\nBeachhead', test: t => t >= 5 && t <= 6, cls: 'viable', name: 'Viable beachhead',
      color: { background: '#fff3c4', border: '#c79a00' },
      desc: '<strong>Viable beachhead (total 5–6).</strong> Workable, but compare it against other candidates first and pick the highest total.' },
    { id: 'weak', x: 150, label: 'Total < 5\nLook\nElsewhere', test: t => t < 5, cls: 'weak', name: 'Look elsewhere',
      color: { background: '#ffcdd2', border: '#c62828' },
      desc: '<strong>Look elsewhere (total 3–4).</strong> Too little structural advantage for a context graph. If every candidate lands here, the market may not be ready, or you may be looking in the wrong functional area.' }
];

// Illustrative scorings of workflows described in the chapter (not measured data).
const PRESETS = {
    revenue: { name: 'Revenue exception\nreview', scores: { ex: 3, hc: 2, gl: 3 },
        why: 'Illustrative scores. Month-end close generates many revenue recognition exceptions, each needing contract research, a policy lookup, and a precedent check across systems.' },
    vendor: { name: 'Vendor approval', scores: { ex: 2, hc: 1, gl: 3 },
        why: 'Illustrative scores. Legal, compliance, and finance checks each live in a different system, so someone has to stitch them together, but only a small group decides.' },
    invoice: { name: 'Standard invoice\napproval', scores: { ex: 1, hc: 2, gl: 1 },
        why: 'Illustrative scores. This is the standard path that incumbent systems already route and approve automatically, so a context graph adds little.' }
};

const WORDS = { 1: 'low', 2: 'medium', 3: 'high' };
const SHADE = { 1: '#eef0fa', 2: '#c5cae9', 3: '#9fa8da' };
const GREY = { background: '#f1f3f6', border: '#b0b8c4', font: '#5f6b7a' };
const FIT_PAD = { top: 10, right: 12, bottom: 48, left: 12 };

let network, nodes, edges;
let scores = { ex: 2, hc: 2, gl: 2 };
let preset = 'custom';

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function total() { return scores.ex + scores.hc + scores.gl; }
function verdict() { return OUTCOMES.find(o => o.test(total())); }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: '#000000' }, hover: { background: c.background, border: c.border } }; }

function buildData() {
    const n = [], e = [];
    n.push({ id: 'cand', label: 'Candidate\nWorkflow', shape: 'box', x: 0, y: -205, margin: 10, borderWidth: 3,
             color: solid({ background: '#cbd9ee', border: '#5b7fbd' }), font: { size: 16, face: 'Arial', color: '#212121' } });
    CRITERIA.forEach(c => {
        n.push({ id: c.id, label: c.label, shape: 'box', x: c.x, y: -95, margin: 8, borderWidth: 2,
                 widthConstraint: { minimum: 105 }, font: { size: 15, face: 'Arial', color: '#212121' } });
        e.push({ id: 'in-' + c.id, from: 'cand', to: c.id, color: { color: '#5b7fbd', highlight: '#5b7fbd', hover: '#5b7fbd' },
                 width: 1.5, arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false });
        e.push({ id: 'sum-' + c.id, from: c.id, to: 'total', width: 2, arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false,
                 font: { size: 14, face: 'Arial', color: '#1a237e', strokeWidth: 4, strokeColor: '#fafbff' } });
    });
    n.push({ id: 'total', label: 'Total', shape: 'ellipse', x: 0, y: 30, borderWidth: 3, margin: 8,
             font: { size: 16, face: 'Arial', color: '#212121' } });
    OUTCOMES.forEach(o => {
        n.push({ id: o.id, label: o.label, shape: 'box', x: o.x, y: 150, margin: 8,
                 widthConstraint: { minimum: 105 }, font: { size: 15, face: 'Arial' } });
        e.push({ id: 'out-' + o.id, from: 'total', to: o.id, arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false });
    });
    return { n, e };
}

function refreshGraph() {
    const v = verdict();
    const t = total();
    const upd = [];
    upd.push({ id: 'cand', label: preset === 'custom' ? 'Candidate\nWorkflow' : PRESETS[preset].name });
    CRITERIA.forEach(c => {
        const s = scores[c.id];
        upd.push({ id: c.id, label: c.label + '\nscore ' + s,
                   color: solid({ background: SHADE[s], border: '#3949ab' }) });
    });
    upd.push({ id: 'total', label: 'Total\n' + t + ' of 9', color: solid(v.color) });
    OUTCOMES.forEach(o => {
        const on = o.id === v.id;
        upd.push({ id: o.id, borderWidth: on ? 4 : 1,
                   color: solid(on ? o.color : GREY),
                   font: { size: 15, face: 'Arial', color: on ? '#212121' : GREY.font } });
    });
    nodes.update(upd);

    const eu = [];
    CRITERIA.forEach(c => {
        eu.push({ id: 'sum-' + c.id, label: '+' + scores[c.id], width: scores[c.id] + 0.5,
                  color: { color: '#3949ab', highlight: '#3949ab', hover: '#3949ab' } });
    });
    OUTCOMES.forEach(o => {
        const on = o.id === v.id;
        const col = on ? o.color.border : '#d5d9e0';
        eu.push({ id: 'out-' + o.id, width: on ? 4 : 1, dashes: !on, color: { color: col, highlight: col, hover: col } });
    });
    edges.update(eu);
}

function showVerdict() {
    const v = verdict();
    const highs = CRITERIA.filter(c => scores[c.id] === 3).length;
    let html = '<span class="' + v.cls + '">' + total() + ' of 9 — ' + v.name + '.</span> ';
    if (preset !== 'custom') html += PRESETS[preset].why + ' ';
    if (v.id === 'strong') {
        html += highs >= 2
            ? 'High on ' + highs + ' signals, matching Nexus\'s checklist (high on at least two of three).'
            : 'The total clears the bar, but only ' + highs + ' signal' + (highs === 1 ? ' is' : 's are') + ' high. The checklist asks for at least two, so look closer before committing.';
    } else if (v.id === 'viable') {
        html += 'Deployable, but compare it with other candidates and pick the highest total.';
    } else {
        html += 'If no candidate scores above 5, the market may not be ready, or you are looking in the wrong functional area.';
    }
    document.getElementById('dt').textContent = 'Verdict';
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function syncControls() {
    CRITERIA.forEach(c => {
        document.getElementById('s-' + c.id).value = scores[c.id];
        document.getElementById('v-' + c.id).textContent = scores[c.id] + ' · ' + WORDS[scores[c.id]];
    });
    document.getElementById('preset').value = preset;
}

function update() { syncControls(); refreshGraph(); showVerdict(); }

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
    update();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (!p.nodes.length) { showVerdict(); return; }
        const id = p.nodes[0];
        const c = CRITERIA.find(x => x.id === id);
        const o = OUTCOMES.find(x => x.id === id);
        let title = 'Verdict', html = null;
        if (c) { title = c.name + ' signal'; html = c.desc; }
        else if (o) { title = o.name; html = o.desc; }
        else if (id === 'cand') {
            title = 'Candidate workflow';
            html = '<strong>Candidate workflow.</strong> A beachhead is not a market segment. "Finance" is a market; "quarterly revenue exception review at a mid-market SaaS company with 200+ enterprise accounts" is a beachhead workflow: specific, bounded, and repeating.';
        } else if (id === 'total') {
            title = 'Total score';
            html = '<strong>Total score.</strong> Add the three signal scores (1 = low, 3 = high). Score every candidate the same way and pick the highest total. A strong beachhead scores high on at least two of the three signals.';
        }
        if (html) {
            document.getElementById('dt').textContent = title;
            document.getElementById('db').innerHTML = html;
            document.getElementById('dp').scrollTop = 0;
        }
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    CRITERIA.forEach(c => {
        document.getElementById('s-' + c.id).addEventListener('input', ev => {
            scores[c.id] = parseInt(ev.target.value, 10);
            preset = 'custom';
            network.unselectAll();
            update();
        });
    });
    document.getElementById('preset').addEventListener('change', ev => {
        preset = ev.target.value;
        if (preset !== 'custom') scores = Object.assign({}, PRESETS[preset].scores);
        network.unselectAll();
        update();
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        scores = { ex: 2, hc: 2, gl: 2 };
        preset = 'custom';
        network.unselectAll();
        update();
        fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
