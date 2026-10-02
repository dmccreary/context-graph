// Three Startup Strategies Comparison — vis-network
// CANVAS_HEIGHT: 650
// Three strategy columns, each with its advantages, risks, and best market
// condition. Click a strategy to isolate its trade-offs, or pick a dimension
// to compare all three side by side. Content follows Chapter 19.

const COL = { full: -250, module: 0, create: 250 };

const STRATEGIES = [
    { id: 'full', label: 'Full System\nReplacement', name: 'Full System Replacement',
      desc: '<strong>Full System Replacement.</strong> Displace an existing enterprise system wholesale (the CRM, the ERP, the data warehouse) with a context-graph-native one. The upside is total capture of the incumbent\'s revenue; the downside is that it is extraordinarily hard to sell. Even when it fits, the usual advice is to win a beachhead workflow first and let the customer pull you into adjacent systems.',
      cycle: 'Longest. Buying cycles for core systems run 18–36 months and the proof-of-concept scope is enormous.',
      risk: 'Highest. Deep incumbent integration surfaces, and risk-averse IT and procurement want proof of enterprise-scale reliability a startup cannot easily show.',
      moat: 'Strongest once won: the customer\'s cost to leave you is as high as it was to leave the incumbent. Slowest to reach.',
      best: 'The incumbent\'s core architecture cannot add the missing capability without a complete rewrite, so your superiority is structural, not just a feature.' },
    { id: 'module', label: 'Module\nReplacement', name: 'Module Replacement',
      desc: '<strong>Module Replacement.</strong> Find one broken capability inside an existing system (forecasting, account intelligence, escalation logic), build a drop-in replacement for that capability alone, and integrate with the rest of the incumbent through its API. A far more tractable sale, but it creates a window rather than a moat.',
      cycle: 'Short. The proof of concept is a single module and initial deployment is measured in weeks rather than years.',
      risk: 'Low for the customer, who can revert to the incumbent\'s version. The strategic risk is yours: the incumbent can ship a competing feature.',
      moat: 'A window, not a moat. Defensible if and only if you use the window to accumulate proprietary decision traces the incumbent\'s generic model cannot match.',
      best: 'A specific capability in an existing system is broken, and the incumbent exposes an API you can integrate with.' },
    { id: 'create', label: 'New System\nCreation', name: 'New System Creation',
      desc: '<strong>New System Creation.</strong> Build the first system of record for a workflow no incumbent has systematized: one that falls between existing systems, runs on human judgment and spreadsheets, or is too exception-heavy to automate. You replace nothing, so you set the standard instead of chasing feature parity.',
      cycle: 'Often the fastest path to initial deployment. With no incumbent there is no switching-cost objection to overcome.',
      risk: 'Execution risk. Greenfield workflows are usually greenfield because they are hard, and they demand deep domain expertise, not just good technology.',
      moat: 'Often the fastest path to defensibility: you are establishing the standard rather than competing on feature parity.',
      best: 'An exception-heavy, high-headcount workflow that no existing system covers.' }
];

// Satellite nodes: kind = adv | risk | cond; dx/dy are offsets from the strategy node.
const SATELLITES = [
    { id: 'f-a1', of: 'full', kind: 'adv', dx: -64, dy: -100, label: 'Max revenue\ncapture',
      desc: '<strong>Advantage — maximum revenue capture.</strong> Winning a full replacement means capturing the revenue the incumbent system used to earn, not a slice of it.' },
    { id: 'f-a2', of: 'full', kind: 'adv', dx: 64, dy: -100, label: 'New lock-in',
      desc: '<strong>Advantage — new lock-in.</strong> Once you are the core system, the switching cost to leave you is as high as it was to leave the incumbent. You become the new moat.' },
    { id: 'f-r1', of: 'full', kind: 'risk', dx: -64, dy: 100, label: '18–36 month\nsales cycle',
      desc: '<strong>Risk — 18–36 month sales cycle.</strong> Enterprise buying cycles for core systems are long, and the proof-of-concept scope is enormous. A startup has to survive that long before revenue arrives.' },
    { id: 'f-r2', of: 'full', kind: 'risk', dx: 64, dy: 100, label: 'Incumbent\nresistance',
      desc: '<strong>Risk — incumbent resistance.</strong> You compete against a vendor with existing relationships, a multi-decade install base, and integrations into dozens or hundreds of other systems.' },
    { id: 'f-c', of: 'full', kind: 'cond', dx: 0, dy: -200, label: 'Incumbent needs a\nrewrite to catch up',
      desc: '<strong>Best condition — the incumbent cannot catch up without a rewrite.</strong> For example, its schema has no temporal model and its APIs were designed around object state rather than events, so middleware patches cannot close the gap.' },

    { id: 'm-a1', of: 'module', kind: 'adv', dx: -64, dy: -100, label: 'Fast proof\nof concept',
      desc: '<strong>Advantage — fast proof of concept.</strong> The scope is one module and the integration surface is the incumbent\'s API, so initial deployment takes weeks rather than years.' },
    { id: 'm-a2', of: 'module', kind: 'adv', dx: 64, dy: -100, label: 'Data\naccumulation',
      desc: '<strong>Advantage — data accumulation.</strong> Every decision that flows through your module is recorded as a decision trace. Traces build precedent chains, and precedent chains improve future decisions.' },
    { id: 'm-r1', of: 'module', kind: 'risk', dx: -64, dy: 100, label: 'Feature-copy\nrisk',
      desc: '<strong>Risk — feature copy.</strong> The incumbent can watch your module succeed and ship a competing feature in a later release.' },
    { id: 'm-r2', of: 'module', kind: 'risk', dx: 64, dy: 100, label: 'Needs a\ndata window',
      desc: '<strong>Risk — it only works if you use the window.</strong> The strategy is defensible if and only if you accumulate irreplaceable proprietary context before the incumbent responds. The chapter\'s example is about 12 months of live data.' },
    { id: 'm-c', of: 'module', kind: 'cond', dx: 0, dy: -200, label: 'One broken capability\nbehind an open API',
      desc: '<strong>Best condition — one broken capability behind an API.</strong> A specific module is failing users, and the incumbent\'s API is documented well enough for a drop-in replacement.' },

    { id: 'c-a1', of: 'create', kind: 'adv', dx: -64, dy: -100, label: 'No\nincumbent',
      desc: '<strong>Advantage — no incumbent.</strong> With nothing to replace there is no sales objection based on switching costs.' },
    { id: 'c-a2', of: 'create', kind: 'adv', dx: 64, dy: -100, label: 'Fastest\ndefensibility',
      desc: '<strong>Advantage — fastest defensibility.</strong> If the workflow has never been systematized, you are establishing the standard instead of competing on feature parity.' },
    { id: 'c-r1', of: 'create', kind: 'risk', dx: 0, dy: 100, label: 'Domain\ncomplexity',
      desc: '<strong>Risk — domain complexity.</strong> Exception-heavy workflows resist automation, and workflows that fall between systems need cross-system synthesis that every system assumes is someone else\'s problem.' },
    { id: 'c-c', of: 'create', kind: 'cond', dx: 0, dy: -200, label: 'Exception-heavy workflow\nno system covers',
      desc: '<strong>Best condition — an exception-heavy, high-headcount workflow with no system.</strong> When automating the "normal" path adds little value, a context graph built for exception management is a differentiated product rather than a commodity feature.' }
];

const KIND = {
    strategy: { background: '#c5cae9', border: '#3949ab', edge: '#3949ab' },
    adv:      { background: '#c8e6c9', border: '#2e7d32', edge: '#2e7d32' },
    risk:     { background: '#ffcdd2', border: '#c62828', edge: '#c62828' },
    cond:     { background: '#fff3c4', border: '#c79a00', edge: '#c79a00' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };
const DIMENSIONS = { cycle: 'Sales cycle', risk: 'Risk profile', moat: 'Defensibility', best: 'Best market condition' };
const DEFAULT_TEXT = 'Click a <strong>strategy</strong> to isolate its trade-offs, or click any advantage, risk, or condition for the reasoning behind it. Use the menu above to line the three strategies up on one dimension.';
const FIT_PAD = { top: 10, right: 14, bottom: 48, left: 14 };

let network, nodes, edges;

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }

function nodeStyle(kind, dimmed) {
    const c = KIND[kind];
    if (dimmed) {
        return { color: { background: DIM.background, border: DIM.border,
                          highlight: { background: DIM.background, border: DIM.border },
                          hover: { background: DIM.background, border: DIM.border } },
                 font: { color: DIM.font } };
    }
    return { color: { background: c.background, border: c.border,
                      highlight: { background: c.background, border: '#000000' },
                      hover: { background: c.background, border: c.border } },
             font: { color: '#212121' } };
}

function buildData() {
    const n = [], e = [];
    STRATEGIES.forEach(s => {
        const st = nodeStyle('strategy', false);
        n.push({
            id: s.id, label: s.label, shape: 'box', x: COL[s.id], y: 0, kind: 'strategy', group_of: s.id,
            borderWidth: 3, margin: 10, widthConstraint: { minimum: 120 },
            color: st.color, font: { size: 16, face: 'Arial', color: st.font.color }
        });
    });
    SATELLITES.forEach(t => {
        const st = nodeStyle(t.kind, false);
        n.push({
            id: t.id, label: t.label, shape: 'box', x: COL[t.of] + t.dx, y: t.dy, kind: t.kind, group_of: t.of,
            borderWidth: 2, margin: 7, shapeProperties: { borderRadius: t.kind === 'cond' ? 3 : 14 },
            color: st.color, font: { size: 14, face: 'Arial', color: st.font.color }
        });
        e.push({
            id: 'e-' + t.id, from: t.of, to: t.id, group_of: t.of, kind: t.kind,
            color: { color: KIND[t.kind].edge, highlight: KIND[t.kind].edge, hover: KIND[t.kind].edge }, width: 2,
            dashes: t.kind === 'cond',
            arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false
        });
    });
    return { n, e };
}

// Fit the diagram into the canvas while keeping the bottom strip clear for
// the navigation buttons.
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

// Highlight one strategy column (or all when focus is null).
function applyFocus(focus) {
    nodes.update(nodes.get().map(n => {
        const st = nodeStyle(n.kind, focus !== null && n.group_of !== focus);
        return { id: n.id, color: st.color, font: Object.assign({}, n.font, { color: st.font.color }) };
    }));
    edges.update(edges.get().map(e => {
        const dim = focus !== null && e.group_of !== focus;
        const col = dim ? DIM.edge : KIND[e.kind].edge;
        return { id: e.id, color: { color: col, highlight: col, hover: col } };
    }));
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function showDimension(key) {
    if (!key) { setPanel('Strategy details', DEFAULT_TEXT); return; }
    const cols = STRATEGIES.map(s => '<div><h4>' + s.name + '</h4>' + s[key] + '</div>').join('');
    setPanel('Compared on: ' + DIMENSIONS[key], '<div class="cmp">' + cols + '</div>');
}

function resetAll(animate) {
    network.unselectAll();
    applyFocus(null);
    document.getElementById('dim-select').value = '';
    setPanel('Strategy details', DEFAULT_TEXT);
    fitView(animate);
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
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        document.getElementById('dim-select').value = '';
        if (!p.nodes.length) { applyFocus(null); setPanel('Strategy details', DEFAULT_TEXT); return; }
        const id = p.nodes[0];
        const s = STRATEGIES.find(x => x.id === id);
        if (s) {
            applyFocus(s.id);
            setPanel(s.name, s.desc);
            return;
        }
        const t = SATELLITES.find(x => x.id === id);
        if (t) {
            applyFocus(t.of);
            setPanel(STRATEGIES.find(x => x.id === t.of).name, t.desc);
        }
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('dim-select').addEventListener('change', ev => {
        network.unselectAll();
        applyFocus(null);
        showDimension(ev.target.value);
    });
    document.getElementById('reset-btn').addEventListener('click', () => resetAll(true));
    setPanel('Strategy details', DEFAULT_TEXT);
}

document.addEventListener('DOMContentLoaded', init);
