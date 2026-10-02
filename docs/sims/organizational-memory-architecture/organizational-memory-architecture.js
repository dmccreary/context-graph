// Organizational Memory Architecture — vis-network
// CANVAS_HEIGHT: 640
// Left zone: organizational memory before a context graph (experts plus
// informal stores). Right zone: the same organization with a context graph.
// "Expert Departs" removes Alice from both worlds so the learner can compare
// what breaks on each side. Content follows Chapter 20.

const BOUNDS = { minX: -400, maxX: 318, minY: -188, maxY: 168 };   // both zone rectangles
const ZONES = [
    { x: -400, y: -188, w: 392, h: 356, fill: '#fff7f6', stroke: '#ef9a9a', text: '#b71c1c', label: 'BEFORE — distributed and fragile' },
    { x: 8,    y: -188, w: 310, h: 356, fill: '#f3f9f5', stroke: '#a5d6a7', text: '#1b5e20', label: 'AFTER — structured and queryable' }
];

const C = {
    people:   { background: '#fff3c4', border: '#c79a00' },
    informal: { background: '#eceff1', border: '#78909c' },
    lossSoft: { background: '#fdecee', border: '#e57373' },
    loss:     { background: '#ffcdd2', border: '#c62828' },
    graph:    { background: '#c5cae9', border: '#3949ab' },
    struct:   { background: '#a7e5dc', border: '#00897b' },
    gone:     { background: '#f1f3f6', border: '#b0b8c4' }
};

const NODES = [
    { id: 'alice', kind: 'people', shape: 'ellipse', x: -340, y: -85, label: 'Alice\n(expert)', title: 'Alice (expert)',
      desc: '<strong>Alice.</strong> By default, organizational memory lives in individual human brains and informal documents. Alice knows which exceptions matter and why past decisions were made, but only some of that ever reached her email, and the rest is tribal knowledge.',
      gone: '<strong>Alice has left.</strong> On the left, what she knew is now reachable only through whatever she happened to write down. On the right, her decisions were captured as traces when she made them, so they are still there.' },
    { id: 'bob', kind: 'people', shape: 'ellipse', x: -340, y: 0, label: 'Bob\n(expert)', title: 'Bob (expert)',
      desc: '<strong>Bob.</strong> His reasoning is scattered through chat history. It exists, but nobody else knows where to look or what to search for.' },
    { id: 'carol', kind: 'people', shape: 'ellipse', x: -340, y: 85, label: 'Carol\n(expert)', title: 'Carol (expert)',
      desc: '<strong>Carol.</strong> Her decisions are documented in files on a shared drive, without the links to policies and precedents that would make them findable and reusable.' },
    { id: 'email', kind: 'informal', x: -200, y: -40, label: 'Email\nArchive', title: 'Email archive',
      desc: '<strong>Email archive.</strong> An informal store. Decisions and their reasons are buried in threads that are searchable only if you already know what you are looking for.',
      gone: '<strong>Email archive (orphaned).</strong> Alice\'s reasoning is still in her threads, but with her gone nobody knows it is there or how to find it. The information exists; the retrieval fails.' },
    { id: 'slack', kind: 'informal', x: -200, y: 40, label: 'Slack\nHistory', title: 'Slack history',
      desc: '<strong>Slack history.</strong> An informal store. Fast-moving conversation with no structure linking a decision to the policy or precedent behind it.' },
    { id: 'drive', kind: 'informal', x: -200, y: 118, label: 'Shared\nDrive', title: 'Shared drive',
      desc: '<strong>Shared drive.</strong> An informal store. Documents record what was decided, rarely why, and never how one decision relates to another.' },
    { id: 'tribal', kind: 'informal', x: -200, y: -118, label: 'Tribal\nKnowledge', title: 'Tribal knowledge',
      desc: '<strong>Tribal knowledge.</strong> The unwritten part: the three to five situations where an expert would not follow the standard process, and why. It is the most valuable knowledge and the least likely to be documented anywhere.',
      gone: '<strong>Tribal knowledge (lost).</strong> It lived only in Alice\'s head, so it left with her. The new team has to rediscover it, making more mistakes along the way.' },
    { id: 'loss', kind: 'lossSoft', x: -62, y: 0, label: 'Knowledge\nLoss on\nDeparture', title: 'Knowledge loss on departure',
      desc: '<strong>Knowledge loss on departure.</strong> The standing risk of the left-hand world. When a key person leaves, a team is reorganized, or an account changes hands, the new team must reconstruct what the previous team knew.',
      gone: '<strong>Knowledge loss.</strong> The risk has become real. Onboarding Alice\'s replacement is a knowledge <em>reconstruction</em> exercise: rediscovering what the previous team knew, with mistakes along the way.' },

    { id: 'team', kind: 'people', shape: 'ellipse', x: 92, y: -118, label: 'Alice, Bob,\nCarol', title: 'The same experts',
      desc: '<strong>The same experts, different practice.</strong> Knowledge transfer is deliberate: decisions are captured at decision time as part of the normal approval workflow, departing experts give structured exit interviews focused on exception handling, and traces are audited regularly so they do not go stale.',
      gone: '<strong>Bob and Carol remain.</strong> Before Alice left, a structured exit interview captured her exception patterns: the situations where she would not follow the standard process, and why.' },
    { id: 'cg', kind: 'graph', x: 92, y: 0, label: 'Context\nGraph', title: 'Context graph', size: 17, borderWidth: 3,
      desc: '<strong>Context graph.</strong> A structural mechanism for converting organizational memory from brains and informal documents into a structured, queryable, auditable record.',
      gone: '<strong>Context graph.</strong> Unchanged by the departure. Every trace Alice wrote is still linked to its policies and precedents.' },
    { id: 'traces', kind: 'struct', shape: 'ellipse', x: 247, y: -85, label: 'Decision\nTraces', title: 'Decision traces',
      desc: '<strong>Decision traces.</strong> What was decided and why: the pricing structures that were negotiated, the product gaps that were acknowledged, and the commitments made to address them.' },
    { id: 'policy', kind: 'struct', shape: 'ellipse', x: 247, y: 0, label: 'Policy\nLinks', title: 'Policy links',
      desc: '<strong>Policy links.</strong> Each trace points to the policy it applied. When a policy is superseded, a trace audit marks the trace as historical: still a record of what was decided, but flagged because its policy basis has changed.' },
    { id: 'chains', kind: 'struct', shape: 'ellipse', x: 247, y: 85, label: 'Precedent\nChains', title: 'Precedent chains',
      desc: '<strong>Precedent chains.</strong> How similar situations were handled before, including the escalation patterns an account has historically required.' },
    { id: 'newbie', kind: 'people', shape: 'ellipse', x: 92, y: 118, label: 'New\nEmployee', title: 'New employee',
      desc: '<strong>New employee.</strong> Queries the graph and inherits a structured record of every significant decision. Onboarding becomes knowledge transfer rather than knowledge reconstruction.',
      gone: '<strong>Alice\'s replacement.</strong> Queries the graph and inherits her decision history: the same departure, experienced as knowledge <em>transfer</em> instead of knowledge reconstruction.' }
];

const EDGES = [
    { id: 'a-email', from: 'alice', to: 'email', type: 'scatter' },
    { id: 'a-tribal', from: 'alice', to: 'tribal', type: 'scatter' },
    { id: 'b-slack', from: 'bob', to: 'slack', type: 'scatter' },
    { id: 'c-drive', from: 'carol', to: 'drive', type: 'scatter' },
    { id: 'l-email', from: 'email', to: 'loss', type: 'risk' },
    { id: 'l-slack', from: 'slack', to: 'loss', type: 'risk' },
    { id: 'l-drive', from: 'drive', to: 'loss', type: 'risk' },
    { id: 'l-tribal', from: 'tribal', to: 'loss', type: 'risk' },
    { id: 'capture', from: 'team', to: 'cg', type: 'capture', label: 'capture at\ndecision time' },
    { id: 'g-traces', from: 'cg', to: 'traces', type: 'holds' },
    { id: 'g-policy', from: 'cg', to: 'policy', type: 'holds' },
    { id: 'g-chains', from: 'cg', to: 'chains', type: 'holds' },
    { id: 'query', from: 'newbie', to: 'cg', type: 'query', label: 'queries' }
];

const TEXT = {
    normal: { title: 'Two ways to hold organizational memory',
        html: '<p>Both sides show the same organization. On the left, what Alice, Bob, and Carol know is scattered across informal stores. On the right, their decisions are captured in a context graph as they are made.</p><p class="ask">Predict: if Alice leaves tomorrow, which nodes on each side stop being useful? Then press Expert Departs.</p><p>Click any node for details.</p>' },
    departed: { title: 'Alice has left the organization',
        html: '<p><strong>Before:</strong> her tribal knowledge is gone and her email is orphaned, so the standing risk becomes real knowledge loss. The new team must reconstruct what she knew.</p><p><strong>After:</strong> nothing in the graph changed. Her decisions were captured when she made them and her exit interview captured her exception patterns, so her replacement simply queries the graph.</p><p>Click the red and green nodes to compare what each side lost.</p>' }
};

const FIT_PAD = { top: 8, right: 10, bottom: 46, left: 10 };
let network, nodes, edges;
let departed = false;

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: '#000000' }, hover: { background: c.background, border: c.border } }; }

function nodeState(d) {
    let c = C[d.kind], label = d.label, dashes = false, fontColor = '#212121', bw = d.borderWidth || 2;
    if (departed) {
        if (d.id === 'alice')  { c = C.gone; label = 'Alice\n(departed)'; dashes = true; fontColor = '#5f6b7a'; }
        if (d.id === 'tribal') { c = C.loss; label = 'Tribal Knowledge\n(lost)'; bw = 3; }
        if (d.id === 'email')  { c = { background: '#eceff1', border: '#c62828' }; label = 'Email Archive\n(orphaned)'; dashes = true; }
        if (d.id === 'loss')   { c = C.loss; bw = 4; }
        if (d.id === 'team')   { label = 'Bob, Carol\n(Alice left)'; }
        if (d.id === 'newbie') { c = { background: '#c8e6c9', border: '#2e7d32' }; label = 'Alice\'s\nReplacement'; bw = 3; }
    }
    return { id: d.id, label: label, color: solid(c), borderWidth: bw,
             shapeProperties: { borderDashes: dashes ? [5, 4] : false },
             font: { size: d.size || 14, face: 'Arial', color: fontColor } };
}

function edgeState(d) {
    let col = '#78909c', width = 1.5, dashes = false, label = d.label;
    if (d.type === 'scatter') { col = '#78909c'; dashes = [5, 4]; }
    if (d.type === 'risk')    { col = '#e57373'; dashes = [2, 4]; width = 1; }
    if (d.type === 'capture') { col = '#3949ab'; width = 2; }
    if (d.type === 'holds')   { col = '#00897b'; width = 2; }
    if (d.type === 'query')   { col = '#c79a00'; width = 2; }
    if (departed) {
        if (d.id === 'a-email' || d.id === 'a-tribal') { col = '#c62828'; dashes = [2, 5]; width = 1.5; }
        if (d.id === 'l-email' || d.id === 'l-tribal') { col = '#c62828'; dashes = false; width = 3.5; }
        if (d.id === 'query') { col = '#2e7d32'; width = 3.5; label = 'inherits\nhistory'; }
    }
    return { id: d.id, label: label, width: width, dashes: dashes,
             color: { color: col, highlight: col, hover: col } };
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function applyState() {
    nodes.update(NODES.map(nodeState));
    edges.update(EDGES.map(edgeState));
    const t = departed ? TEXT.departed : TEXT.normal;
    setPanel(t.title, t.html);
    document.getElementById('depart-btn').textContent = departed ? 'Bring Alice Back' : 'Expert Departs';
    document.getElementById('state-label').textContent = departed ? 'Scenario: Alice has left' : 'Scenario: everyone is still here';
}

function drawZones(ctx) {
    ZONES.forEach(z => {
        const r = 10;
        ctx.beginPath();
        ctx.moveTo(z.x + r, z.y);
        ctx.arcTo(z.x + z.w, z.y, z.x + z.w, z.y + z.h, r);
        ctx.arcTo(z.x + z.w, z.y + z.h, z.x, z.y + z.h, r);
        ctx.arcTo(z.x, z.y + z.h, z.x, z.y, r);
        ctx.arcTo(z.x, z.y, z.x + z.w, z.y, r);
        ctx.closePath();
        ctx.fillStyle = z.fill; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = z.stroke; ctx.stroke();
        ctx.fillStyle = z.text;
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(z.label, z.x + z.w / 2, z.y + 17);
    });
}

// Fit the two zone rectangles into the canvas, leaving the bottom strip for
// the navigation buttons.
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
    nodes = new vis.DataSet(NODES.map(d => Object.assign({ shape: d.shape || 'box', x: d.x, y: d.y, margin: 8 }, nodeState(d))));
    edges = new vis.DataSet(EDGES.map(d => Object.assign({
        from: d.from, to: d.to, smooth: false,
        arrows: { to: { enabled: true, scaleFactor: 0.6 } },
        font: { size: 13, face: 'Arial', color: '#1a237e', strokeWidth: 4, strokeColor: '#f3f9f5' }
    }, edgeState(d))));
    const allowMouse = !isInIframe();
    network = new vis.Network(document.getElementById('network'), { nodes: nodes, edges: edges }, {
        layout: { improvedLayout: false },
        physics: { enabled: false },
        nodes: { fixed: { x: true, y: true } },
        interaction: { hover: true, hoverConnectedEdges: false, dragNodes: false, selectConnectedEdges: false,
                       zoomView: allowMouse, dragView: allowMouse,
                       navigationButtons: true, keyboard: { enabled: false } }
    });
    network.on('beforeDrawing', drawZones);
    applyState();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (!p.nodes.length) { const t = departed ? TEXT.departed : TEXT.normal; setPanel(t.title, t.html); return; }
        const d = NODES.find(x => x.id === p.nodes[0]);
        if (d) setPanel(d.title, '<p>' + (departed && d.gone ? d.gone : d.desc) + '</p>');
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('depart-btn').addEventListener('click', () => {
        departed = !departed; network.unselectAll(); applyState();
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        departed = false; network.unselectAll(); applyState(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
