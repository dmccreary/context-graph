// Vector Search Architecture for Context Graphs — vis-network
// CANVAS_HEIGHT: 660
// The two-stage retrieval pattern: stage 1 fetches candidates from an
// approximate nearest neighbor (ANN) index, stage 2 re-ranks only those
// candidates with full-precision vectors and graph traversal results. Two
// sliders (collection size, candidates fetched) let the learner apply the
// pattern and read off the consequences.
//
// Every number shown is either taken from Chapter 22 (768-dimension float32
// embeddings = 3,072 bytes; 96 one-byte subvector codes; the algorithm table)
// or is arithmetic on the slider values. No latency or recall is simulated.

const DIMS = 768, BYTES_PER_FLOAT = 4, PQ_BYTES = 96, TOP_K = 5;
const SIZES = [1e5, 5e5, 2e6, 1e7, 5e7, 2e8, 1e9];
const SIZE_NAMES = ['100 thousand', '500 thousand', '2 million', '10 million', '50 million', '200 million', '1 billion'];
const DEFAULTS = { n: 3, k: 100 };

// Algorithm table from the chapter ("Approximate Nearest Neighbor Search").
const TIERS = [
    { max: 1e6, algo: 'HNSW', node: 'ANN Index\nHNSW', recall: '99%', latency: '< 20 ms',
      apply: n => 'At this size the full-precision vectors need only ' + gb(n * DIMS * BYTES_PER_FLOAT) + ', so memory is not the constraint and an HNSW index can aim for 99% recall. The two-stage pattern still applies, but it earns its keep as the collection grows.' },
    { max: 1e8, algo: 'HNSW or IVF-HNSW', node: 'ANN Index\nHNSW or\nIVF-HNSW', recall: '95-98%', latency: '< 50 ms',
      apply: n => 'Uncompressed, this collection needs ' + gb(n * DIMS * BYTES_PER_FLOAT) + ' of RAM. As product-quantized codes it needs ' + gb(n * PQ_BYTES) + ' before index overhead. That is why stage 1 searches compressed codes and only the candidates are re-ranked at full precision.' },
    { max: Infinity, algo: 'IVF-PQ', node: 'ANN Index\nIVF-PQ', recall: '90-95%', latency: '< 100 ms',
      apply: n => 'At this scale the chapter recommends IVF-PQ: search only the most relevant clusters, on compressed codes. The recall target drops to 90-95%, so stage 2 carries more of the quality and fetching enough candidates matters more.' }
];

const C = {
    query:  { background: '#e1bee7', border: '#8e24aa' },
    step:   { background: '#c5cae9', border: '#3949ab' },
    data:   { background: '#fff3c4', border: '#c79a00' },
    graph:  { background: '#a7e5dc', border: '#00897b' },
    store:  { background: '#eceff1', border: '#78909c' },
    result: { background: '#c8e6c9', border: '#2e7d32' }
};

const ZONES = [
    { x: -36, y: -100, w: 232, h: 92, label: 'Stage 1: approximate candidates', fill: '#f1f3fb', stroke: '#9fa8da', text: '#283593' },
    { x: 202, y: -152, w: 108, h: 208, label: 'Stage 2: re-rank', fill: '#f1f3fb', stroke: '#9fa8da', text: '#283593' }
];
const BOUNDS = { minX: -380, maxX: 396, minY: -152, maxY: 114 };

const NODES = [
    { id: 'q', kind: 'query', x: -330, y: -46, label: 'User Query\nText', name: 'User query text',
      desc: '<strong>User query text.</strong> A question from a person or an AI agent, in natural language, for example "how do we handle a revenue recognition exception for a contract with variable consideration?"' },
    { id: 'emb', kind: 'step', x: -215, y: -46, label: 'Embedding\nModel', name: 'Embedding model',
      desc: '<strong>Embedding model.</strong> Converts the query text into a dense vector, using the same model that embedded the decision traces. Sentence transformers fine-tuned on domain text pairs give the best retrieval quality. For most context graph applications 768 dimensions is a good balance between quality and cost.' },
    { id: 'qv', kind: 'data', shape: 'ellipse', x: -98, y: -46, label: 'Query Vector\n768 dims', name: 'Query vector',
      desc: '<strong>Query vector.</strong> 768 floating-point numbers. Texts that are similar in meaning produce vectors that are geometrically close, which is what makes search by similarity possible.' },
    { id: 'ann', kind: 'step', x: 22, y: -46, label: 'ANN Index', name: 'ANN index',
      desc: '<strong>ANN index (stage 1).</strong> Exact nearest neighbor search compares the query with every stored vector, so its cost grows linearly with the collection. Approximate nearest neighbor search trades a small amount of recall for a large gain in speed. <strong>HNSW</strong> builds a layered navigable graph: high recall at low latency, high memory use. <strong>IVF-PQ</strong> searches only the most relevant clusters on product-quantized codes: very memory-efficient, moderate recall.' },
    { id: 'cand', kind: 'data', shape: 'ellipse', x: 142, y: -46, label: 'Candidates', name: 'Candidates',
      desc: '<strong>Candidates.</strong> Stage 1 deliberately fetches more results than the context window needs. Compressed, approximate search makes some ranking errors, and over-fetching is cheap, so the true best matches are likely to be somewhere in the candidate set even if they are not at the top of it.' },
    { id: 'fp', kind: 'store', x: 256, y: -108, label: 'Full-Precision\nVectors', name: 'Full-precision vectors',
      desc: '<strong>Full-precision vectors.</strong> The original 768-dimension float32 embeddings, 3,072 bytes each. They are not what stage 1 searches. They are read only for the candidates that stage 1 returned, so the search itself can run on a much smaller compressed copy.' },
    { id: 'rr', kind: 'step', x: 256, y: 16, label: 'Re-ranker', name: 'Re-ranker',
      desc: '<strong>Re-ranker (stage 2).</strong> Re-scores each candidate with its original full-precision embedding, which corrects the approximation error introduced in stage 1, and uses the graph results to filter or re-rank. The cost per item is higher, but the set is tiny. Chapter 14 describes a further second-pass option, cross-encoder reranking.' },
    { id: 'gt', kind: 'graph', x: -42, y: 84, label: 'Graph\nTraversal', name: 'Graph traversal',
      desc: '<strong>Graph traversal.</strong> In parallel with vector search, the graph database follows relationships from the entities and policies named in the query. Traversal gives structural precision that similarity alone cannot guarantee: "decisions that cite policy P" is a fact about edges, not about meaning.' },
    { id: 'gr', kind: 'graph', shape: 'ellipse', x: 104, y: 84, label: 'Graph\nResults', name: 'Graph results',
      desc: '<strong>Graph results.</strong> The entity-specific decision history found by traversal. It is used to filter or re-rank the vector candidates. This combination is the hybrid retrieval pattern from Chapter 14.' },
    { id: 'top', kind: 'result', x: 356, y: 16, label: 'Top-' + TOP_K + '\nContext', name: 'Top-' + TOP_K + ' context results', borderWidth: 3,
      desc: '<strong>Top-' + TOP_K + ' context results.</strong> The few decision traces that are placed in the LLM\'s context window. Every token there costs money, so the whole pipeline exists to make these few the right ones. (Five is this MicroSim\'s setting, not a rule.)' }
];

const EDGES = [
    { id: 'e1', from: 'q', to: 'emb' },
    { id: 'e2', from: 'emb', to: 'qv' },
    { id: 'e3', from: 'qv', to: 'ann' },
    { id: 'e4', from: 'ann', to: 'cand' },
    { id: 'e5', from: 'cand', to: 'rr' },
    { id: 'e6', from: 'q', to: 'gt', kind: 'graph', label: 'entities,\npolicy IDs' },
    { id: 'e7', from: 'gt', to: 'gr', kind: 'graph' },
    { id: 'e8', from: 'gr', to: 'rr', kind: 'graph', label: 'filter /\nre-rank' },
    { id: 'e9', from: 'fp', to: 'rr', kind: 'store', label: 'candidates\nonly' },
    { id: 'e10', from: 'rr', to: 'top' }
];

const FIT_PAD = { top: 8, right: 10, bottom: 46, left: 10 };
let network, nodes, edges;
let nIdx = DEFAULTS.n, k = DEFAULTS.k;

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: c.border }, hover: { background: c.background, border: c.border } }; }
function tier(n) { return TIERS.find(t => n < t.max); }
function commas(x) { return x.toLocaleString('en-US'); }

// Binary gigabytes, which is how the chapter arrives at "approximately 29 GB" for ten million vectors.
function gb(bytes) {
    const g = bytes / Math.pow(2, 30);
    if (g >= 100) return commas(Math.round(g)) + ' GB';
    if (g >= 1) return g.toFixed(1) + ' GB';
    if (g >= 0.1) return g.toFixed(2) + ' GB';
    return Math.round(bytes / Math.pow(2, 20)) + ' MB';
}
function tinyPercent(x) {                       // plain decimal for very small shares
    const p = x * 100;
    let digits = 2;
    while (digits < 9 && Number(p.toFixed(digits)) === 0) digits++;
    return p.toFixed(digits) + '%';
}

function showStats() {
    const n = SIZES[nIdx], t = tier(n);
    // Fetching few candidates is cheap but risks losing a true match that stage 1 ranked low;
    // fetching many is safer and costs more re-ranking work.
    const kNote = k <= 40 ? 'cheap, may miss a match' : k >= 300 ? 'safer, more re-rank work' : 'then cut to the top ' + TOP_K;
    document.getElementById('dt').textContent = 'Your pipeline at these settings';
    document.getElementById('db').innerHTML =
        '<div class="stats">' +
        '<div class="stat"><span class="k">Index:</span> <span class="v">' + t.algo + '</span><div class="n">chapter table: recall ' + t.recall + ', latency ' + t.latency + '</div></div>' +
        '<div class="stat"><span class="k">Stage 2 reads:</span> <span class="v">' + commas(k) + ' of ' + SIZE_NAMES[nIdx] + ' vectors</span><div class="n">' + tinyPercent(k / n) + ' of all vectors · ' + kNote + '</div></div>' +
        '<div class="stat"><span class="k">Full precision:</span> <span class="v">' + gb(n * DIMS * BYTES_PER_FLOAT) + '</span><div class="n">768 dims × 4 bytes = 3,072 bytes per vector</div></div>' +
        '<div class="stat"><span class="k">PQ codes:</span> <span class="v">' + gb(n * PQ_BYTES) + '</span><div class="n">96 one-byte codes = 96 bytes per vector (32× smaller)</div></div>' +
        '</div><p>' + t.apply(n) + '</p>';
    document.getElementById('dp').scrollTop = 0;
}

function update() {
    const n = SIZES[nIdx], t = tier(n);
    document.getElementById('v-n').textContent = SIZE_NAMES[nIdx] + ' vectors';
    document.getElementById('v-k').textContent = k;
    document.getElementById('s-n').value = nIdx;
    document.getElementById('s-k').value = k;
    nodes.update([
        { id: 'ann', label: t.node },
        { id: 'cand', label: 'Candidates\ntop-' + k }
    ]);
    showStats();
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
        ctx.lineWidth = 1.2; ctx.strokeStyle = z.stroke; ctx.stroke();
        ctx.fillStyle = z.text;
        ctx.font = 'bold 13px Arial';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(z.label, z.x + z.w / 2, z.y + 13);
    });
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
    nodes = new vis.DataSet(NODES.map(d => ({
        id: d.id, label: d.label, shape: d.shape || 'box', x: d.x, y: d.y, margin: 7,
        borderWidth: d.borderWidth || 2, color: solid(C[d.kind]),
        font: { size: 14, face: 'Arial', color: '#212121' }
    })));
    edges = new vis.DataSet(EDGES.map(d => {
        const col = d.kind === 'graph' ? '#00897b' : d.kind === 'store' ? '#78909c' : '#3949ab';
        return { id: d.id, from: d.from, to: d.to, label: d.label, smooth: false, width: 2,
                 dashes: d.kind === 'store' ? [5, 4] : false,
                 arrows: { to: { enabled: true, scaleFactor: 0.6 } },
                 color: { color: col, highlight: col, hover: col },
                 font: { size: 12, face: 'Arial', color: '#37474f', strokeWidth: 0, background: d.kind === 'store' ? '#f1f3fb' : '#fafbff' } };
    }));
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
    network.on('beforeDrawing', drawZones);
    update();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        if (!p.nodes.length) { showStats(); return; }
        const d = NODES.find(x => x.id === p.nodes[0]);
        document.getElementById('dt').textContent = d.name;
        document.getElementById('db').innerHTML = '<p>' + d.desc + '</p><p class="ask">Move a slider or click empty space to return to the numbers.</p>';
        document.getElementById('dp').scrollTop = 0;
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('s-n').addEventListener('input', ev => { nIdx = parseInt(ev.target.value, 10); update(); });
    document.getElementById('s-k').addEventListener('input', ev => { k = parseInt(ev.target.value, 10); update(); });
    document.getElementById('reset-btn').addEventListener('click', () => {
        nIdx = DEFAULTS.n; k = DEFAULTS.k; update(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
