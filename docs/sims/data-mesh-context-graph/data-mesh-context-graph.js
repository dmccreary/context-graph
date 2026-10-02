// Data Mesh for Context Graphs — vis-network
// CANVAS_HEIGHT: 640
// Three domain teams each own a data product; every product passes its data
// contract before the central context graph platform accepts it. Federated
// governance is drawn as a zone around the products and contracts because it
// owns the rules, not the data. Three ownership lenses and one what-if (a
// broken Sales contract) let the learner analyze who is responsible for what.
// Content follows Chapter 21.

const ZONE = { x: -282, y: -172, w: 322, h: 340, fill: '#faf3fc', stroke: '#ba68c8' };
const BOUNDS = { minX: -440, maxX: 400, minY: -172, maxY: 168 };

const C = {
    team:     { background: '#fff3c4', border: '#c79a00' },
    product:  { background: '#a7e5dc', border: '#00897b' },
    contract: { background: '#eceff1', border: '#78909c' },
    platform: { background: '#c5cae9', border: '#3949ab' },
    gov:      { background: '#e1bee7', border: '#8e24aa' },
    consumer: { background: '#c8e6c9', border: '#2e7d32' },
    fail:     { background: '#ffcdd2', border: '#c62828' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };

const ROWS = [
    { key: 'fin', name: 'Finance', y: -68 },
    { key: 'sales', name: 'Sales', y: 30 },
    { key: 'eng', name: 'Engineering', y: 128 }
];

const NODES = [
    { id: 'gov', kind: 'gov', x: -121, y: -140, label: 'Federated Governance (CoE)', title: 'Federated governance',
      desc: '<strong>Federated governance.</strong> A cross-domain function, typically the Center of Excellence, that sets and enforces the standards spanning every domain: data retention policies, access control requirements, and audit trail standards. It does not own any data product. It owns the rules all products must follow, which is why it is drawn as a zone around them rather than as a step in the flow.',
      breach: '<strong>Federated governance.</strong> Governance did not detect the broken field and will not fix it. Its part was done earlier: the rule that schema changes need advance notice and a migration plan is a standard every domain agreed to follow.' },
    { id: 'platform', kind: 'platform', x: 160, y: 30, label: 'Context Graph\nPlatform', title: 'Central graph platform', size: 16, borderWidth: 3,
      desc: '<strong>Central graph platform.</strong> The platform team operates the shared infrastructure: the graph database, the query layer, the AI integration, and the observability stack. It also defines the schema standards and ingestion protocols every data product must conform to. It does not own the quality of any domain\'s data.',
      breach: '<strong>Central graph platform.</strong> The platform accepted nothing from Sales, so no malformed records reached the graph. Finance and Engineering data keep flowing. The platform team runs the check but does not repair Sales\' pipeline.' },
    { id: 'ai', kind: 'consumer', x: 340, y: -42, label: 'AI Inference\nLayer', title: 'AI inference layer',
      desc: '<strong>AI inference layer.</strong> A consumer of the platform. AI agents retrieve subgraphs and precedent chains as context. They see one graph with one schema, whatever team produced the underlying data.',
      breach: '<strong>AI inference layer.</strong> Agents still get correct Finance and Engineering context. Sales context is correct but getting older with every minute the contract stays broken, which is a freshness problem rather than a wrong-answer problem.' },
    { id: 'users', kind: 'consumer', x: 340, y: 102, label: 'Decision\nUsers', title: 'Decision users',
      desc: '<strong>Decision users.</strong> People who query the context graph while making decisions. Like AI agents, they consume the platform and never deal with individual domain pipelines.' }
];

ROWS.forEach(r => {
    NODES.push({ id: 't-' + r.key, kind: 'team', row: r.key, x: -378, y: r.y, label: r.name + '\nDomain Team', title: r.name + ' domain team',
        desc: '<strong>' + r.name + ' domain team.</strong> Owns and operates the data pipelines for its own domain, and owns the quality and freshness of its data product. The people who best understand a domain\'s exception patterns are in that domain, which is why ownership sits here and not with a central data team.',
        breach: r.key === 'sales'
            ? '<strong>Sales domain team owns the fix.</strong> The source system change happened in their domain and broke their product\'s contract. Under a data mesh the producing team has the same obligations to its consumers that a product team has to customers, so the repair and the migration plan are theirs.'
            : '<strong>' + r.name + ' domain team.</strong> Unaffected. Each domain has its own product and its own contract, so a failure in Sales does not stop this team\'s data from reaching the graph.' });
    NODES.push({ id: 'p-' + r.key, kind: 'product', row: r.key, shape: 'ellipse', x: -208, y: r.y, label: r.name + '\nData Product', title: r.name + ' data product',
        desc: '<strong>' + r.name + ' data product.</strong> A curated, validated, documented stream or batch of decision events, entity updates, and policy changes in the context graph\'s ingestion schema. It is not raw database records: the platform can ingest it without domain-specific transformation logic.',
        breach: r.key === 'sales'
            ? '<strong>Sales data product (schema changed).</strong> The Sales source system renamed a field without notice, so the product no longer matches the schema in its contract. A contract requires advance notice and a migration plan for schema changes; neither happened.'
            : null });
    NODES.push({ id: 'c-' + r.key, kind: 'contract', row: r.key, x: -44, y: r.y, label: 'Data\nContract', title: r.name + ' data contract',
        desc: '<strong>' + r.name + ' data contract.</strong> The formal agreement between this producer and its consumers, implemented as code: a schema in a schema registry plus automated checks that run before the platform accepts each batch or stream. It specifies the <strong>schema</strong>, a <strong>freshness SLA</strong> (for example, events appear within 15 minutes), a <strong>completeness guarantee</strong> (for example, 99.9% of source events), and <strong>quality assertions</strong> (no nulls in required fields, no future-dated timestamps, no unresolved entity references).',
        breach: r.key === 'sales'
            ? '<strong>Sales contract check failed.</strong> The automated schema check ran before ingestion and rejected the batch. This is the contract doing its job: the failure is caught at the boundary instead of becoming a silent data quality problem inside the graph.'
            : null });
});

const EDGES = [];
ROWS.forEach(r => {
    EDGES.push({ id: 'own-' + r.key, from: 't-' + r.key, to: 'p-' + r.key, row: r.key, type: 'own', label: 'owns' });
    EDGES.push({ id: 'chk-' + r.key, from: 'p-' + r.key, to: 'c-' + r.key, row: r.key, type: 'check' });
    EDGES.push({ id: 'in-' + r.key, from: 'c-' + r.key, to: 'platform', row: r.key, type: 'ingest' });
});
EDGES.push({ id: 'out-ai', from: 'platform', to: 'ai', type: 'serve' });
EDGES.push({ id: 'out-users', from: 'platform', to: 'users', type: 'serve' });

const LENSES = {
    domain: {
        title: 'Lens: what the domain teams own',
        focus: id => /^(t-|p-|c-|own-|chk-)/.test(id),
        html: '<p><strong>Owned here:</strong> the pipelines for each domain, the quality and freshness of each data product, and meeting the terms of its data contract. Ownership is decentralized because the people who understand a domain\'s decisions and exceptions are in that domain.</p><p><strong>Not owned here:</strong> the graph database, the schema standards, or the cross-domain rules.</p><p class="ask">Analyze: what would a central data team have to learn to maintain all three of these pipelines well?</p>' },
    platform: {
        title: 'Lens: what the central platform team owns',
        focus: id => /^(platform|ai|users|c-|in-|out-)/.test(id),
        html: '<p><strong>Owned here:</strong> the shared infrastructure (graph database, query layer, AI integration, observability stack) and the schema standards and ingestion protocols that every data product must conform to. The contract checks run at this boundary.</p><p><strong>Not owned here:</strong> the content, quality, or freshness of any domain\'s data.</p><p class="ask">Analyze: why does standardizing the interface make it safe to decentralize everything to the left of it?</p>' },
    gov: {
        title: 'Lens: what federated governance owns',
        focus: id => /^(gov|p-|c-)/.test(id),
        html: '<p><strong>Owned here:</strong> the standards that span domains: data retention policies, access control requirements, and audit trail standards. Every product and contract inside the zone must follow them.</p><p><strong>Not owned here:</strong> any specific data product. Governance owns the rules, not the data.</p><p class="ask">Analyze: governance has no arrow in the data flow. What would be lost if it were removed anyway?</p>' }
};

const TEXT = {
    normal: { title: 'Decentralized ownership, central standards',
        html: '<p>Left to right: each <strong>domain team</strong> owns a <strong>data product</strong>, each product must pass its <strong>data contract</strong>, and only then does the <strong>central platform</strong> accept it. The purple zone is <strong>federated governance</strong>: rules for everything inside it. Use the lens buttons or click any node.</p><p class="ask">Predict: the Sales source system renames a field without notice. Who detects it, who fixes it, and what happens to Finance and Engineering data? Then press Break Sales Contract.</p>' },
    breach: { title: 'Scenario: the Sales data product broke its contract',
        html: '<p><strong>Detected by:</strong> the automated schema check in the Sales data contract, before ingestion. <strong>Fixed by:</strong> the Sales domain team, who own the product. <strong>Blast radius:</strong> Sales only. Finance and Engineering keep flowing, and nothing malformed reaches the graph.</p><p>The remaining cost is freshness: Sales decisions in the graph go stale until the product conforms again, so its freshness SLA is at risk. Click the red-bordered nodes for each party\'s part.</p>' }
};

const FIT_PAD = { top: 8, right: 10, bottom: 46, left: 10 };
let network, nodes, edges;
let lens = null;
let breach = false;

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: '#000000' }, hover: { background: c.background, border: c.border } }; }
function dimmed(id) { return lens !== null && !LENSES[lens].focus(id); }

function nodeState(d) {
    let c = C[d.kind], label = d.label, bw = d.borderWidth || 2, dashes = false;
    if (breach && d.row === 'sales') {
        if (d.kind === 'contract') { c = C.fail; label = 'Contract\nCheck FAILED'; bw = 3; }
        if (d.kind === 'product')  { c = { background: '#a7e5dc', border: '#c62828' }; bw = 3; dashes = true; }
        if (d.kind === 'team')     { c = { background: '#fff3c4', border: '#c62828' }; label = 'Sales\nDomain Team\n(owns the fix)'; bw = 3; }
    }
    const dim = dimmed(d.id);
    if (dim) c = DIM;
    return { id: d.id, label: label, color: solid(c), borderWidth: bw, borderWidthSelected: Math.max(bw, 3),
             shapeProperties: { borderDashes: dashes ? [5, 4] : false },
             font: { size: d.size || 14, face: 'Arial', color: dim ? DIM.font : '#212121' } };
}

function edgeState(d) {
    let col = '#607d8b', width = 2, dashes = false, label = d.label;
    if (d.type === 'own')    col = '#c79a00';
    if (d.type === 'check')  col = '#00897b';
    if (d.type === 'ingest') col = '#3949ab';
    if (d.type === 'serve')  col = '#2e7d32';
    if (breach && d.row === 'sales') {
        if (d.type === 'check')  { col = '#c62828'; width = 3; }
        if (d.type === 'ingest') { col = '#c62828'; dashes = [3, 5]; width = 1.5; label = 'rejected'; }
    }
    const dim = dimmed(d.id);
    if (dim) col = DIM.edge;
    return { id: d.id, label: label || ' ', width: width, dashes: dashes,
             color: { color: col, highlight: col, hover: col },
             font: { size: 13, face: 'Arial', color: dim ? DIM.font : (label === 'rejected' ? '#c62828' : '#5d4a00'),
                     strokeWidth: 4, strokeColor: '#fafbff', align: 'top' } };
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function showStateText() {
    const t = lens ? LENSES[lens] : (breach ? TEXT.breach : TEXT.normal);
    setPanel(t.title, t.html);
}

function applyState() {
    nodes.update(NODES.map(nodeState));
    edges.update(EDGES.map(edgeState));
    Object.keys(LENSES).forEach(k => {
        document.getElementById('lens-' + k).classList.toggle('active', lens === k);
    });
    document.getElementById('breach-btn').textContent = breach ? 'Repair Sales Contract' : 'Break Sales Contract';
    showStateText();
    network.redraw();
}

// Governance is a zone, not a pipeline step: it encloses everything its rules apply to.
function drawZone(ctx) {
    const z = ZONE, r = 12;
    const faded = lens !== null && lens !== 'gov';
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(z.x + r, z.y);
    ctx.arcTo(z.x + z.w, z.y, z.x + z.w, z.y + z.h, r);
    ctx.arcTo(z.x + z.w, z.y + z.h, z.x, z.y + z.h, r);
    ctx.arcTo(z.x, z.y + z.h, z.x, z.y, r);
    ctx.arcTo(z.x, z.y, z.x + z.w, z.y, r);
    ctx.closePath();
    ctx.fillStyle = faded ? '#fbfbfd' : z.fill; ctx.fill();
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = lens === 'gov' ? 2.5 : 1.5;
    ctx.strokeStyle = faded ? '#dcdfe6' : z.stroke; ctx.stroke();
    ctx.restore();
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

function init() {
    nodes = new vis.DataSet(NODES.map(d => Object.assign({ shape: d.shape || 'box', x: d.x, y: d.y, margin: 8 }, nodeState(d))));
    edges = new vis.DataSet(EDGES.map(d => Object.assign({
        from: d.from, to: d.to, smooth: false,
        arrows: { to: { enabled: true, scaleFactor: 0.6 } }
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
    network.on('beforeDrawing', drawZone);
    applyState();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (!p.nodes.length) { showStateText(); return; }
        const d = NODES.find(x => x.id === p.nodes[0]);
        if (d) setPanel(d.title, '<p>' + (breach && d.breach ? d.breach : d.desc) + '</p>');
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    Object.keys(LENSES).forEach(k => {
        document.getElementById('lens-' + k).addEventListener('click', () => {
            lens = (lens === k) ? null : k;
            network.unselectAll(); applyState();
        });
    });
    document.getElementById('breach-btn').addEventListener('click', () => {
        breach = !breach; lens = null; network.unselectAll(); applyState();
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        breach = false; lens = null; network.unselectAll(); applyState(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
