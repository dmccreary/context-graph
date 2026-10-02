// Context Graph Startup Characteristics — vis-network
// CANVAS_HEIGHT: 570
// Five defining characteristics of a context graph startup and the links that
// make them reinforce each other. Explore mode: click nodes and links.
// Build mode: the links are hidden and the learner reconstructs the model one
// link at a time by clicking the node each link points to. Content follows Chapter 19.

const NODES = [
    { id: 'dfm', kind: 'trait', x: -40, y: -190, label: 'Decision-First\nData Modeling', name: 'Decision-First Data Modeling',
      desc: '<strong>Decision-first data modeling.</strong> The core data structure is a decision node with its associated context, not an entity record with fields. Every technical choice (database, API design, schema) reflects that orientation.' },
    { id: 'wpo', kind: 'trait', x: -150, y: -88, label: 'Write-Path\nObsession', name: 'Write-Path Obsession',
      desc: '<strong>Write-path obsession.</strong> How decisions get into the graph is engineered with the same rigor as how context gets retrieved. Incumbents optimize the read path; a context graph startup knows the read path is only as good as what was written.' },
    { id: 'acc', kind: 'engine', x: -150, y: 18, label: 'Accumulation\nas Strategy', name: 'Accumulation as Strategy',
      desc: '<strong>Accumulation as strategy.</strong> The product roadmap is partly a data accumulation roadmap. Features that increase decision trace coverage are as strategically important as features that improve query performance or AI integration quality.' },
    { id: 'dom', kind: 'trait', x: -150, y: 124, label: 'Domain Depth\nas a Moat', name: 'Domain Depth as a Moat',
      desc: '<strong>Domain depth as a moat.</strong> The startup invests in its target domain\'s decision vocabulary, exception patterns, and compliance requirements. That depth is embedded in the graph schema, the retrieval logic, and the AI prompts; it is not just marketing.' },
    { id: 'cmp', kind: 'trait', x: 110, y: -60, label: 'Compliance\nas a Feature', name: 'Compliance as a Feature',
      desc: '<strong>Compliance as a feature, not a cost.</strong> Because every decision is traceable, audit trails, explainability, and data lineage become a selling point rather than an operational burden.' },
    { id: 'pos', kind: 'outcome', x: 60, y: 218, label: 'Defensible\nMarket Position', name: 'Defensible Market Position',
      desc: '<strong>Defensible market position.</strong> The result of the five characteristics working together: a proprietary decision trace corpus and domain depth that competitors cannot replicate quickly. The remaining question is which beachhead, strategy, and go-to-market motion get you to the first irreplaceable deployment fastest.' }
];

const EDGES = [
    { id: 'a', from: 'dfm', to: 'wpo', label: 'enables',
      desc: '<strong>Decision-first modeling enables write-path obsession.</strong> Once the core data structure is a decision node, the hard engineering problem becomes getting complete, well-formed decisions into the graph.',
      hint: 'If decisions are the core data structure, what must be engineered with the most care?' },
    { id: 'b', from: 'wpo', to: 'acc', label: 'feeds',
      desc: '<strong>Write-path obsession feeds accumulation.</strong> A rigorous write path is what actually puts decision traces into the graph, and decision trace coverage is what the accumulation strategy is counting.',
      hint: 'What grows every time a decision is written into the graph?' },
    { id: 'c', from: 'dfm', to: 'cmp', label: 'supports',
      desc: '<strong>Decision-first modeling supports compliance as a feature.</strong> When every decision is a first-class, traceable record, audit trails and explainability are a by-product of the data model rather than an add-on.',
      hint: 'What do auditors ask for that a traceable decision record already provides?' },
    { id: 'd', from: 'acc', to: 'dom', label: 'deepens',
      desc: '<strong>Accumulation deepens domain depth.</strong> Each trace recorded in a domain exposes more of its decision vocabulary and exception patterns, which is the knowledge that gets embedded in the schema, retrieval logic, and prompts.',
      hint: 'What does a growing pile of real decisions in one domain teach you?' },
    { id: 'e', from: 'dom', to: 'pos', label: 'creates',
      desc: '<strong>Domain depth creates a defensible position.</strong> Domain depth is hard to build from scratch. A generic AI platform can offer general-purpose retrieval, but not a domain-specific decision schema with the integrations and compliance workflow around it.',
      hint: 'Where do all the reinforcing links finally lead?' },
    { id: 'f', from: 'acc', to: 'pos', label: 'creates',
      desc: '<strong>Accumulation creates a defensible position.</strong> Incumbents can ship feature parity, but they cannot retroactively create the proprietary decision trace corpus that a deployed context graph has already accumulated.',
      hint: 'Accumulation pays off twice: once through domain depth, and once directly. Where?' },
    { id: 'g', from: 'cmp', to: 'pos', label: 'reinforces',
      desc: '<strong>Compliance as a feature reinforces the position.</strong> In regulated workflows, built-in audit trails and explainability are a reason to buy and a reason to stay.',
      hint: 'A selling point that also raises switching costs strengthens what?' }
];

const KIND = {
    trait:   { background: '#c5cae9', border: '#3949ab' },
    engine:  { background: '#ffd3c3', border: '#e76f51' },
    outcome: { background: '#c8e6c9', border: '#2e7d32' }
};
const EDGE_COLOR = '#3949ab';
const ASK_COLOR = '#e65100';
const FIT_PAD = { top: 10, right: 12, bottom: 48, left: 12 };
const EXPLORE_TEXT = '<p>The five characteristics are not a checklist. Each one makes the next one possible, and together they produce a position competitors cannot copy quickly.</p><p>Click any <strong>node</strong> or <strong>labeled link</strong> to see what it means.</p><p>Then press <strong>Build It Yourself</strong> to hide the links and reconstruct the model from memory.</p>';

let network, nodes, edges;
let building = false, qIndex = 0, clicks = 0;

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function nodeById(id) { return NODES.find(n => n.id === id); }

function nodeColor(n, asking) {
    const c = KIND[n.kind];
    const border = asking ? ASK_COLOR : c.border;
    return { background: c.background, border: border,
             highlight: { background: c.background, border: asking ? ASK_COLOR : '#000000' },
             hover: { background: c.background, border: border } };
}

function buildData() {
    const n = NODES.map(d => ({
        id: d.id, label: d.label, shape: 'box', x: d.x, y: d.y, margin: 10,
        borderWidth: d.kind === 'trait' ? 2 : 3, color: nodeColor(d, false),
        font: { size: 14, face: 'Arial', color: '#212121' }
    }));
    const e = EDGES.map(d => ({
        id: d.id, from: d.from, to: d.to, label: d.label, width: 2,
        color: { color: EDGE_COLOR, highlight: '#000000', hover: EDGE_COLOR },
        font: { size: 13, face: 'Arial', color: '#1a237e', strokeWidth: 5, strokeColor: '#fafbff' },
        arrows: { to: { enabled: true, scaleFactor: 0.7 } }, smooth: false
    }));
    return { n, e };
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function markAsking(sourceId) {
    nodes.update(NODES.map(d => ({ id: d.id, color: nodeColor(d, d.id === sourceId),
                                   borderWidth: d.id === sourceId ? 5 : (d.kind === 'trait' ? 2 : 3) })));
}

function showExplore() {
    building = false;
    edges.update(EDGES.map(d => ({ id: d.id, hidden: false })));
    markAsking(null);
    document.getElementById('build-btn').textContent = 'Build It Yourself';
    setPanel('How the characteristics connect', EXPLORE_TEXT);
}

function askQuestion(feedback) {
    const q = EDGES[qIndex];
    markAsking(q.from);
    const src = nodeById(q.from).name;
    setPanel('Build the model — link ' + (qIndex + 1) + ' of ' + EDGES.length,
        (feedback || '') +
        '<p class="ask">' + src + ' <em>' + q.label + '</em> … which node?</p>' +
        '<p>Click the node this link should point to. The source node has the orange border.</p>');
}

function startBuild() {
    building = true; qIndex = 0; clicks = 0;
    network.unselectAll();
    edges.update(EDGES.map(d => ({ id: d.id, hidden: true })));
    document.getElementById('build-btn').textContent = 'Show Full Model';
    askQuestion('');
}

function answer(nodeId) {
    const q = EDGES[qIndex];
    if (nodeId === q.from) return;           // clicking the source itself is not a guess
    clicks++;
    network.unselectAll();
    if (nodeId !== q.to) {
        askQuestion('<p><span class="bad">Not that one.</span> Hint: ' + q.hint + '</p>');
        return;
    }
    edges.update({ id: q.id, hidden: false });
    const good = '<p><span class="good">Correct.</span> ' + q.desc + '</p>';
    qIndex++;
    if (qIndex < EDGES.length) { askQuestion(good); return; }
    building = false;
    markAsking(null);
    document.getElementById('build-btn').textContent = 'Build It Yourself';
    setPanel('Model complete', good +
        '<p>You rebuilt all ' + EDGES.length + ' links in <strong>' + clicks + '</strong> guesses (' + EDGES.length + ' is a perfect run). Notice that every path ends at the same place, and that accumulation sits on two of them.</p>');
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
    showExplore();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (building) {
            if (p.nodes.length) answer(p.nodes[0]);
            return;
        }
        if (p.nodes.length) {
            const n = nodeById(p.nodes[0]);
            setPanel(n.name, '<p>' + n.desc + '</p>');
        } else if (p.edges.length) {
            const e = EDGES.find(x => x.id === p.edges[0]);
            setPanel(nodeById(e.from).name + ' → ' + nodeById(e.to).name, '<p>' + e.desc + '</p>');
        } else {
            setPanel('How the characteristics connect', EXPLORE_TEXT);
        }
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });
    network.on('hoverEdge', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurEdge', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('build-btn').addEventListener('click', () => {
        if (building) { network.unselectAll(); showExplore(); } else { startBuild(); }
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        network.unselectAll(); showExplore(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
