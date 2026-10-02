// Context Graph ROI Model — vis-network
// CANVAS_HEIGHT: 660
// An editable ROI tree: three cost dimensions and four benefit dimensions roll
// up into total costs, total benefits, and ROI over a chosen horizon. Clicking
// a node opens its inputs. The formulas for decision speed, onboarding speed,
// and compliance cost are the ones given in Chapter 22.
//
// IMPORTANT: the starting numbers (EXAMPLE below) are illustrative inputs made
// up for this MicroSim so that the model has something to compute. They are
// not data, benchmarks, or findings, and the sim says so on screen. Nothing
// here should be quoted as the ROI of a context graph.

const EXAMPLE = {
    implCost: 600000, infraCost: 150000, opsCost: 200000,
    oldCycle: 2, newCycle: 1.5, decisions: 16000, hourly: 60,
    oldRate: 8, newRate: 6, reworkCost: 400,
    oldDays: 90, newDays: 60, hires: 8, daily: 500,
    oldPrep: 400, newPrep: 150, audits: 4, compHourly: 100,
    years: 3, ramp: 50, confidence: 100
};
const BLANK = {
    implCost: 0, infraCost: 0, opsCost: 0,
    oldCycle: 0, newCycle: 0, decisions: 0, hourly: 0,
    oldRate: 0, newRate: 0, reworkCost: 0,
    oldDays: 0, newDays: 0, hires: 0, daily: 0,
    oldPrep: 0, newPrep: 0, audits: 0, compHourly: 0,
    years: 3, ramp: 50, confidence: 100
};

const C = {
    cost:    { background: '#ffcdd2', border: '#c62828' },
    benefit: { background: '#c8e6c9', border: '#2e7d32' },
    costSum: { background: '#ffebee', border: '#c62828' },
    benSum:  { background: '#e8f5e9', border: '#2e7d32' },
    roi:     { background: '#c5cae9', border: '#3949ab' },
    roiPos:  { background: '#c8e6c9', border: '#2e7d32' },
    roiNeg:  { background: '#ffcdd2', border: '#c62828' }
};

const ITEMS = [
    { id: 'impl', group: 'cost', x: -122, y: -205, name: 'Implementation', label: 'Implementation', unit: 'once',
      what: 'The one-time cost of designing the schema, building ingestion pipelines, integrating source systems, training the retrieval model, and deploying the user interface. It is highest for the beachhead workflow; adjacent workflows reuse components.',
      formula: '<span class="eq">Counted once</span>, at the start of the horizon.',
      fields: [{ key: 'implCost', label: 'One-time cost ($)', step: 10000 }] },
    { id: 'infra', group: 'cost', x: 0, y: -205, name: 'Infrastructure', label: 'Infrastructure', unit: '/ yr',
      what: 'The ongoing cost of the graph database, vector index, streaming platform, orchestration tools, and observability stack. It scales with data and query volume, so model it at today\'s scale and at the scale projected for 12 and 24 months out.',
      formula: '<span class="eq">cost per year × years in the horizon</span>',
      fields: [{ key: 'infraCost', label: 'Cost per year ($)', step: 10000 }] },
    { id: 'ops', group: 'cost', x: 122, y: -205, name: 'Operations', label: 'Operations', unit: '/ yr',
      what: 'The ongoing cost of keeping the system healthy: data quality monitoring, model retraining, schema evolution, user support, and governance. It is often underestimated in a first ROI model and should be projected explicitly.',
      formula: '<span class="eq">cost per year × years in the horizon</span>',
      fields: [{ key: 'opsCost', label: 'Cost per year ($)', step: 10000 }] },
    { id: 'speed', group: 'benefit', x: -144, y: 208, name: 'Decision speed improvement', label: 'Decision\nSpeed', unit: '/ yr',
      what: 'The reduction in time to complete a decision cycle, from receiving a case to recording a decision. It is the easiest benefit to measure because workflow systems already hold the timestamps.',
      formula: '<span class="eq">(old cycle time − new cycle time) × decisions per year × loaded hourly cost</span>',
      fields: [{ key: 'oldCycle', label: 'Old cycle time (hours)', step: 0.25 }, { key: 'newCycle', label: 'New cycle time (hours)', step: 0.25 },
               { key: 'decisions', label: 'Decisions per year', step: 1000 }, { key: 'hourly', label: 'Loaded hourly cost ($)', step: 5 }] },
    { id: 'quality', group: 'benefit', x: -48, y: 208, name: 'Decision quality improvement', label: 'Decision\nQuality', unit: '/ yr',
      what: 'Fewer reversals, rework, escalations, and compliance exceptions because better context was available at decision time. Harder to measure than speed, and often worth more.',
      formula: '<span class="eq">(old rework rate − new rework rate) × decisions per year × cost per reworked decision</span><br><span class="note">The chapter lists proxy metrics (escalation, rework, audit finding, complaint rates) but no formula. This one is this MicroSim\'s assumption.</span>',
      fields: [{ key: 'oldRate', label: 'Old rework rate (%)', step: 0.5 }, { key: 'newRate', label: 'New rework rate (%)', step: 0.5 },
               { key: 'decisions', label: 'Decisions per year', step: 1000 }, { key: 'reworkCost', label: 'Cost per rework ($)', step: 50 }] },
    { id: 'onboard', group: 'benefit', x: 48, y: 208, name: 'Onboarding speed improvement', label: 'Onboarding\nSpeed', unit: '/ yr',
      what: 'New employees reach full productivity sooner when the institutional knowledge they used to absorb over months of experience is captured in the graph.',
      formula: '<span class="eq">(old time-to-productivity − new time-to-productivity) × new hires per year × loaded daily cost</span>',
      fields: [{ key: 'oldDays', label: 'Old time to productivity (days)', step: 5 }, { key: 'newDays', label: 'New time to productivity (days)', step: 5 },
               { key: 'hires', label: 'New hires per year', step: 1 }, { key: 'daily', label: 'Loaded daily cost ($)', step: 50 }] },
    { id: 'compliance', group: 'benefit', x: 144, y: 208, name: 'Compliance cost reduction', label: 'Compliance\nCost', unit: '/ yr',
      what: 'Less time preparing for and responding to regulatory audits, internal audits, and investigations, because decision traces replace reconstructed documentation.',
      formula: '<span class="eq">(old audit preparation hours − new audit preparation hours) × audits per year × loaded hourly cost</span>',
      fields: [{ key: 'oldPrep', label: 'Old audit prep (hours)', step: 10 }, { key: 'newPrep', label: 'New audit prep (hours)', step: 10 },
               { key: 'audits', label: 'Audits per year', step: 1 }, { key: 'compHourly', label: 'Loaded hourly cost ($)', step: 5 }] }
];

const SUMS = {
    costs: { name: 'Total costs', x: 0, y: -104,
        what: 'The sum of the three cost dimensions over the horizon: implementation once, plus infrastructure and operations every year. Click each red node above to enter its number.',
        formula: '<span class="eq">implementation + (infrastructure + operations) × years</span>' },
    benefits: { name: 'Total benefits', x: 0, y: 104,
        what: 'The sum of the four benefit dimensions over the horizon, after ramp-up and the conservative adjustment. Each dimension must map to a distinct, separately measurable metric.',
        formula: '<span class="eq">annual benefit × (year-1 share + remaining years) × share counted</span>' },
    roi: { name: 'ROI settings', x: 0, y: 0,
        what: 'ROI is net benefit divided by total cost over the horizon. Benefits ramp up through pilot and rollout. "Benefit counted" stands in for the chapter\'s advice to present the 20th-percentile benefit, not the mean: enter the share you would still expect in a poor year.',
        formula: '<span class="eq">ROI = (total benefits − total costs) ÷ total costs</span>',
        fields: [{ key: 'years', label: 'Horizon (years)', step: 1, min: 1, max: 10 }, { key: 'ramp', label: 'Year-1 benefit (%)', step: 5, max: 100 },
                 { key: 'confidence', label: 'Benefit counted (%)', step: 5, max: 100 }] }
};

const FIT_PAD = { top: 8, right: 10, bottom: 46, left: 10 };
const BOUNDS = { minX: -194, maxX: 194, minY: -234, maxY: 246 };

let network, nodes, edges;
let v = Object.assign({}, EXAMPLE);
let dbl = false;
let selected = 'roi';

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: c.border }, hover: { background: c.background, border: c.border } }; }
function num(k) { const x = Number(v[k]); return isFinite(x) && x > 0 ? x : 0; }

function isExample() { return !dbl && Object.keys(EXAMPLE).every(k => Number(v[k]) === EXAMPLE[k]); }

function money(x) {
    const sign = x < 0 ? '−' : '';
    const a = Math.abs(x);
    if (a >= 1e9) return sign + '$' + (a / 1e9).toFixed(2) + 'B';
    if (a >= 1e6) return sign + '$' + (a / 1e6).toFixed(2) + 'M';
    if (a >= 1e3) return sign + '$' + Math.round(a / 1e3) + 'K';
    return sign + '$' + Math.round(a);
}

function compute() {
    const r = {};
    r.impl = num('implCost'); r.infra = num('infraCost'); r.ops = num('opsCost');
    r.speed = Math.max(0, num('oldCycle') - num('newCycle')) * num('decisions') * num('hourly');
    r.quality = Math.max(0, num('oldRate') - num('newRate')) / 100 * num('decisions') * num('reworkCost');
    r.onboard = Math.max(0, num('oldDays') - num('newDays')) * num('hires') * num('daily');
    r.compliance = Math.max(0, num('oldPrep') - num('newPrep')) * num('audits') * num('compHourly');
    r.years = Math.min(10, Math.max(1, Math.round(num('years')) || 1));
    r.ramp = Math.min(100, num('ramp')) / 100;
    r.conf = Math.min(100, num('confidence')) / 100;
    r.extra = dbl ? r.compliance : 0;                     // the double-counted amount, per year
    r.speedShown = r.speed + r.extra;
    r.annual = r.speed + r.quality + r.onboard + r.compliance + r.extra;
    const factor = y => (r.ramp + (y - 1)) * r.conf;      // benefit-years realized after y years
    r.benefits = r.annual * factor(r.years);
    r.costs = r.impl + (r.infra + r.ops) * r.years;
    r.net = r.benefits - r.costs;
    r.roi = r.costs > 0 ? r.net / r.costs : null;
    r.breakEven = null;
    for (let y = 1; y <= r.years; y++) {
        const b = r.annual * factor(y), c = r.impl + (r.infra + r.ops) * y;
        if (b > 0 && b >= c) { r.breakEven = y; break; }
    }
    r.extraTotal = r.extra * factor(r.years);
    return r;
}

function nodeFont(size) { return { size: size || 15, face: 'Arial', color: '#212121' }; }

function refreshGraph(r) {
    const upd = [];
    ITEMS.forEach(d => {
        const val = d.id === 'speed' ? r.speedShown : r[d.id];
        const flagged = dbl && (d.id === 'speed' || d.id === 'compliance');
        const c = d.group === 'cost' ? C.cost : C.benefit;
        upd.push({ id: d.id, label: d.label + '\n' + money(val) + ' ' + d.unit,
                   color: solid(flagged ? { background: c.background, border: '#c62828' } : c),
                   borderWidth: selected === d.id ? 4 : (flagged ? 3 : 2),
                   shapeProperties: { borderDashes: flagged ? [5, 4] : false } });
    });
    const yrs = r.years + (r.years === 1 ? ' year' : ' years');
    upd.push({ id: 'costs', label: 'Total Costs\n' + money(r.costs) + ' over ' + yrs, borderWidth: selected === 'costs' ? 4 : 2 });
    upd.push({ id: 'benefits', label: 'Total Benefits\n' + money(r.benefits) + ' over ' + yrs + (dbl ? '\n(double-counted)' : ''),
               color: solid(dbl ? { background: C.benSum.background, border: '#c62828' } : C.benSum),
               borderWidth: selected === 'benefits' ? 4 : (dbl ? 3 : 2), shapeProperties: { borderDashes: dbl ? [5, 4] : false } });
    let roiLabel, roiColor = C.roi;
    if (r.roi === null) roiLabel = r.years + '-Year ROI\nenter costs';
    else {
        roiLabel = r.years + '-Year ROI\n' + (r.roi >= 0 ? '+' : '−') + Math.abs(Math.round(r.roi * 100)) + '%' + (isExample() ? '\n(example inputs)' : '');
        roiColor = r.roi >= 0 ? C.roiPos : C.roiNeg;
    }
    upd.push({ id: 'roi', label: roiLabel, color: solid(roiColor), borderWidth: selected === 'roi' ? 5 : 3 });
    nodes.update(upd);
}

function refreshResults(r) {
    const yrs = r.years + (r.years === 1 ? ' year' : ' years');
    document.getElementById('res-title').textContent = 'Result over ' + yrs + (r.conf < 1 ? ', counting ' + Math.round(r.conf * 100) + '% of benefit' : '');
    const cls = r.net >= 0 ? 'pos' : 'neg';
    let html = '<table>' +
        '<tr><td>Total benefits</td><td class="num">' + money(r.benefits) + '</td></tr>' +
        '<tr><td>Total costs</td><td class="num">' + money(r.costs) + '</td></tr>' +
        '<tr class="total"><td>Net benefit</td><td class="num ' + cls + '">' + money(r.net) + '</td></tr>' +
        '<tr><td>ROI</td><td class="num ' + cls + '">' + (r.roi === null ? 'n/a' : (r.roi >= 0 ? '+' : '−') + Math.abs(Math.round(r.roi * 100)) + '%') + '</td></tr>' +
        '<tr><td>Break-even</td><td class="num">' + (r.breakEven ? 'year ' + r.breakEven : 'not within ' + yrs) + '</td></tr>' +
        '</table>';
    if (dbl) html += '<p class="warn">Double counting adds ' + money(r.extraTotal) + ' that does not exist. When two metrics move together, keep only the one most directly attributable to the context graph.</p>';
    if (isExample()) html += '<p>These are the example inputs, not a result about any real deployment.</p>';
    let ask;
    if (r.annual === 0 && r.costs === 0) ask = 'Start by clicking a red or green node and entering your own numbers.';
    else if (dbl) ask = '';
    else if (r.conf >= 1) ask = 'Now stress it: click the ROI node and lower "Benefit counted". Does the case survive a conservative estimate?';
    else if (r.net >= 0) ask = 'Justify: the case holds at ' + Math.round(r.conf * 100) + '%. Which input are you least sure of, and what would you measure to firm it up?';
    else ask = 'Justify: the case fails at ' + Math.round(r.conf * 100) + '%. Would a longer horizon, a faster ramp-up, or a smaller first scope make it defensible?';
    if (ask) html += '<p class="ask">' + ask + '</p>';
    document.getElementById('res-body').innerHTML = html;
}

function recompute() {
    const r = compute();
    refreshGraph(r);
    refreshResults(r);
}

// Rebuild the editor only when the selection changes, so typing never loses focus.
function renderEditor() {
    const d = ITEMS.find(x => x.id === selected) || SUMS[selected];
    document.getElementById('ed-title').textContent = d.name;
    document.getElementById('ed-what').textContent = d.what;
    document.getElementById('ed-formula').innerHTML = d.formula;
    document.getElementById('ed-check-row').classList.toggle('show', selected === 'roi');
    const box = document.getElementById('ed-fields');
    box.innerHTML = '';
    (d.fields || []).forEach(f => {
        const wrap = document.createElement('div');
        wrap.className = 'f';
        const lab = document.createElement('label');
        lab.setAttribute('for', 'in-' + f.key);
        lab.textContent = f.label;
        const inp = document.createElement('input');
        inp.type = 'number'; inp.id = 'in-' + f.key; inp.min = f.min !== undefined ? f.min : 0; inp.step = f.step;
        if (f.max !== undefined) inp.max = f.max;
        inp.value = v[f.key];
        inp.addEventListener('input', () => { v[f.key] = inp.value === '' ? 0 : parseFloat(inp.value); recompute(); });
        wrap.appendChild(lab); wrap.appendChild(inp);
        box.appendChild(wrap);
    });
    box.style.display = (d.fields && d.fields.length) ? 'grid' : 'none';
}

function select(id) { selected = id; renderEditor(); recompute(); }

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

function init() {
    const arrow = { to: { enabled: true, scaleFactor: 0.6 } };
    const n = [], e = [];
    ITEMS.forEach(d => {
        const cost = d.group === 'cost';
        n.push({ id: d.id, label: d.label, shape: 'box', x: d.x, y: d.y, margin: 6, color: solid(cost ? C.cost : C.benefit), font: nodeFont(14) });
        const col = cost ? '#c62828' : '#2e7d32';
        e.push({ id: 'e-' + d.id, from: d.id, to: cost ? 'costs' : 'benefits', arrows: arrow, smooth: false, width: 1.5,
                 color: { color: col, highlight: col, hover: col } });
    });
    n.push({ id: 'costs', label: 'Total Costs', shape: 'box', x: SUMS.costs.x, y: SUMS.costs.y, margin: 8, color: solid(C.costSum), font: nodeFont() });
    n.push({ id: 'benefits', label: 'Total Benefits', shape: 'box', x: SUMS.benefits.x, y: SUMS.benefits.y, margin: 8, color: solid(C.benSum), font: nodeFont() });
    n.push({ id: 'roi', label: 'ROI', shape: 'box', x: SUMS.roi.x, y: SUMS.roi.y, margin: 10, borderWidth: 3, color: solid(C.roi),
             font: { size: 17, face: 'Arial', color: '#212121' } });
    e.push({ id: 'e-sub', from: 'costs', to: 'roi', arrows: arrow, smooth: false, width: 3,
             color: { color: '#c62828', highlight: '#c62828', hover: '#c62828' } });
    e.push({ id: 'e-add', from: 'benefits', to: 'roi', arrows: arrow, smooth: false, width: 3,
             color: { color: '#2e7d32', highlight: '#2e7d32', hover: '#2e7d32' } });
    nodes = new vis.DataSet(n);
    edges = new vis.DataSet(e);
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
    // The two roll-up edges are short and vertical, so their captions are drawn beside them.
    network.on('afterDrawing', ctx => {
        ctx.font = 'bold 13px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#c62828'; ctx.fillText('subtracted', 12, -58);
        ctx.fillStyle = '#2e7d32'; ctx.fillText('added', 12, 60);
    });
    select('roi');
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => { if (p.nodes.length) select(p.nodes[0]); });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('dbl').addEventListener('change', ev => { dbl = ev.target.checked; recompute(); });
    document.getElementById('example-btn').addEventListener('click', () => {
        v = Object.assign({}, EXAMPLE); dbl = false; document.getElementById('dbl').checked = false;
        select('roi');
    });
    document.getElementById('clear-btn').addEventListener('click', () => {
        v = Object.assign({}, BLANK); dbl = false; document.getElementById('dbl').checked = false;
        select('roi');
    });
    // Reset View only re-centres the diagram; it never discards the learner's own numbers.
    document.getElementById('reset-btn').addEventListener('click', () => { select('roi'); fitView(true); });
}

document.addEventListener('DOMContentLoaded', init);
