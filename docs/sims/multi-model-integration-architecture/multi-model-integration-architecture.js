// Multi-Model Integration Architecture — vis-network
// CANVAS_HEIGHT: 640
// A query layer in the middle and the four storage models around it: graph,
// document, time-series, and vector. Explore mode: click a store to see what
// it holds, the query pattern it is built for, and how it links back to the
// graph. Quiz mode: route eight questions to the store that should answer
// them. Content follows Chapters 21 and 22.

const C = {
    hub:   { background: '#c5cae9', border: '#3949ab' },
    graph: { background: '#a7e5dc', border: '#00897b' },
    doc:   { background: '#fff3c4', border: '#c79a00' },
    ts:    { background: '#ffe0b2', border: '#ef6c00' },
    vec:   { background: '#e1bee7', border: '#8e24aa' },
    right: { background: '#c8e6c9', border: '#2e7d32' },
    wrong: { background: '#ffcdd2', border: '#c62828' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };

const STORES = [
    { id: 'graph', x: -262, y: -108, name: 'Graph database', label: '<b>Graph Database</b>\nDecisions · Entities\nRelationships', edge: 'traversal\nqueries',
      holds: 'decision traces, entities, policies, and the relationships between them, plus the temporal metadata of each decision.',
      pattern: 'structured traversal, such as "find all decisions that cite policy P and were made by approvers in department D."',
      link: 'It is the primary store. The other three are reached through identifiers the graph already holds.',
      notFor: 'A graph database is optimized for traversal. It is not built to store large unstructured documents, long metric histories, or to compare meaning.' },
    { id: 'doc', x: 262, y: -108, name: 'Document store', label: '<b>Document Store</b>\nContracts · Policies\nTranscripts', edge: 'full document\nretrieval',
      holds: 'the full content of documents that decision traces refer to: contracts, compliance policy PDFs, meeting transcripts.',
      pattern: 'fetching a whole document by its ID, with access control applied per document.',
      link: 'The same document ID is used in both systems, so a traversal that reaches a document reference fetches the content with no mapping lookup. The graph keeps only metadata: ID, title, creation date, relevant sections.',
      notFor: 'A document store holds content, not relationships. It cannot follow a "cites" or "governed by" edge.' },
    { id: 'ts', x: -262, y: 108, name: 'Time-series database', label: '<b>Time-Series DB</b>\nMetrics · Prices\nPerformance', edge: 'point-in-time\nmetric lookup',
      holds: 'quantitative measurements over time: system performance metrics, market prices, operational statistics.',
      pattern: '"what was the value of metric X at time T?"',
      link: 'The graph supplies the decision and its timestamp; the time-series database supplies the metric history around that moment, so a trace can be enriched with the numbers that were true at decision time.',
      notFor: 'A time-series database knows values at times. It has no notion of decisions, policies, or precedent, and it cannot judge similarity of meaning.' },
    { id: 'vec', x: 262, y: 108, name: 'Vector index', label: '<b>Vector Index</b>\nEmbeddings\nSemantic Search', edge: 'semantic\nsimilarity',
      holds: 'one embedding vector per decision trace (or per text segment of a trace).',
      pattern: 'semantic similarity, such as "find decisions similar in meaning to this query text," even when no keywords match.',
      link: 'Each vector belongs to a decision trace in the graph. Similarity search returns candidate traces, which are then filtered or re-ranked using graph traversal results.',
      notFor: 'A vector index finds things that are close in meaning. It cannot guarantee a structural fact such as "this decision cites policy P."' }
];

const HUB = { id: 'hub', x: 0, y: 0, label: '<b>Context Graph</b>\n<b>Query Layer</b>' };

// Fixed order so that two neighbouring questions never share an answer.
const QUESTIONS = [
    { a: 'graph', q: 'Find every decision that cites policy P and was made by an approver in department D.',
      why: 'This is a structured traversal across decision, policy, and approver relationships, which is exactly what a graph database is optimized for.' },
    { a: 'ts', q: 'What was the inventory level on the date this exception was approved?',
      why: 'The graph holds the decision and its date. The value of a metric at a point in time comes from the time-series database.' },
    { a: 'vec', q: 'Find past decisions that mean the same thing as this request, even though they use different words.',
      why: 'Similarity of meaning without shared keywords is a nearest-neighbor search over embeddings in the vector index.' },
    { a: 'doc', q: 'Open the full text of the contract that this decision trace refers to.',
      why: 'The trace holds only the document ID and metadata. The full content lives in the document store and is fetched by the shared ID.' },
    { a: 'ts', q: 'How did the market price move in the 30 days before this pricing decision?',
      why: 'A range of metric values over a time window is a time-series query. The graph only contributes the decision timestamp that anchors the window.' },
    { a: 'graph', q: 'Which earlier decisions form the precedent chain behind this override?',
      why: 'A precedent chain is a path of relationships. Following it is a multi-hop traversal in the graph database.' },
    { a: 'vec', q: 'A user describes a situation in plain language, with no entity names or policy IDs. Where do the candidate precedents come from?',
      why: 'With nothing to anchor a traversal, candidates come from semantic similarity in the vector index and are then filtered or re-ranked with graph results.' },
    { a: 'doc', q: 'Retrieve the meeting transcript where this exception was discussed, but only for users cleared to read it.',
      why: 'Transcripts are full documents. Keeping them in the document store lets access control be applied at the document level.' }
];

const INTRO = { title: 'Why four stores instead of one',
    html: '<p>A context graph deployment is not a single database. The <strong>query layer</strong> in the middle sends each kind of question to the store that is built for it, and the four stores complement each other instead of competing.</p><p>Click a store to see what it holds, the query pattern it is optimized for, and how it links back to the graph.</p><p class="ask">Then press Start Quiz and route eight questions to the store that should answer each one.</p>' };

const FIT_PAD = { top: 10, right: 14, bottom: 48, left: 14 };
let network, nodes, edges;
let mode = 'explore';       // 'explore' | 'quiz' | 'done'
let focus = null;           // store id focused in explore mode
let qIndex = 0, score = 0;
let picked = null;          // store id chosen for the current question

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: '#000000' }, hover: { background: c.background, border: c.border } }; }
function store(id) { return STORES.find(s => s.id === id); }

function nodeState(id) {
    let c = C[id], bw = id === 'hub' ? 3 : 2, dim = false;
    if (mode === 'explore' && focus && id !== focus && id !== 'hub') dim = true;
    if (mode === 'quiz' && picked && id !== 'hub') {
        const answer = QUESTIONS[qIndex].a;
        if (id === answer) { c = C.right; bw = 4; }
        else if (id === picked) { c = C.wrong; bw = 4; }
        else dim = true;
    }
    if (dim) c = DIM;
    return { id: id, color: solid(c), borderWidth: bw,
             font: { multi: 'html', size: id === 'hub' ? 16 : 14, face: 'Arial', color: dim ? DIM.font : '#212121',
                     bold: { size: id === 'hub' ? 16 : 14, face: 'Arial', color: dim ? DIM.font : '#1a237e' } } };
}

function edgeState(id) {
    const s = store(id);
    let col = C[id].border, width = 2, dim = false;
    if (mode === 'explore' && focus) { if (id === focus) width = 4; else dim = true; }
    if (mode === 'quiz' && picked) {
        const answer = QUESTIONS[qIndex].a;
        if (id === answer) { col = C.right.border; width = 4; }
        else if (id === picked) { col = C.wrong.border; }
        else dim = true;
    }
    if (dim) col = DIM.edge;
    return { id: 'e-' + id, label: s.edge, width: width, color: { color: col, highlight: col, hover: col },
             font: { size: 13, face: 'Arial', color: dim ? DIM.font : '#37474f', strokeWidth: 0, background: '#fafbff' } };
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function storeHtml(s) {
    return '<p><strong>Holds:</strong> ' + s.holds + '</p>' +
           '<p><strong>Optimized for:</strong> ' + s.pattern + '</p>' +
           '<p><strong>Link to the graph:</strong> ' + s.link + '</p>' +
           '<p><strong>Not its job:</strong> ' + s.notFor + '</p>';
}

function showPanel() {
    if (mode === 'explore') {
        if (focus) setPanel(store(focus).name, storeHtml(store(focus)));
        else setPanel(INTRO.title, INTRO.html);
    } else if (mode === 'quiz') {
        const q = QUESTIONS[qIndex];
        let html = '<p class="question">' + q.q + '</p>';
        if (!picked) {
            html += '<p class="ask">Click the store that should answer this.</p>';
        } else if (picked === q.a) {
            html += '<p><span class="right">Correct: ' + store(q.a).name + '.</span> ' + q.why + '</p>';
        } else {
            html += '<p><span class="wrong">Not the ' + store(picked).name.toLowerCase() + '.</span> ' + store(picked).notFor + '</p>' +
                    '<p><span class="right">Answer: ' + store(q.a).name + '.</span> ' + q.why + '</p>';
        }
        setPanel('Question ' + (qIndex + 1) + ' of ' + QUESTIONS.length, html);
    } else {
        const n = QUESTIONS.length;
        let msg = score === n ? 'You routed every question to the right store.'
                : score >= n - 2 ? 'Nearly there. Click the stores you missed and reread what each is optimized for.'
                : 'Click each store and compare the "Optimized for" and "Not its job" lines, then try again.';
        setPanel('Quiz complete: ' + score + ' of ' + n + ' correct',
            '<p>' + msg + '</p><p>The pattern to take away: the <strong>graph</strong> answers questions about relationships, the <strong>document store</strong> returns whole documents, the <strong>time-series database</strong> answers "what was the value at time T," and the <strong>vector index</strong> answers "what is similar in meaning."</p><p class="ask">Analyze: which single business question would need all four stores to answer?</p>');
    }
}

function applyState() {
    nodes.update(['hub'].concat(STORES.map(s => s.id)).map(nodeState));
    edges.update(STORES.map(s => edgeState(s.id)));
    const btn = document.getElementById('quiz-btn');
    const lab = document.getElementById('quiz-label');
    if (mode === 'explore') { btn.textContent = 'Start Quiz'; btn.disabled = false; lab.textContent = ''; }
    else if (mode === 'quiz') {
        btn.textContent = qIndex === QUESTIONS.length - 1 ? 'See Result' : 'Next Question';
        btn.disabled = !picked;
        lab.textContent = 'Question ' + (qIndex + 1) + ' of ' + QUESTIONS.length + ' · ' + score + ' correct';
    } else { btn.textContent = 'Restart Quiz'; btn.disabled = false; lab.textContent = score + ' of ' + QUESTIONS.length + ' correct'; }
    showPanel();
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
    const n = [Object.assign({ label: HUB.label, shape: 'box', x: HUB.x, y: HUB.y, margin: 12 }, nodeState('hub'))];
    const e = [];
    STORES.forEach(s => {
        n.push(Object.assign({ label: s.label, shape: 'box', x: s.x, y: s.y, margin: 9 }, nodeState(s.id)));
        e.push(Object.assign({ from: 'hub', to: s.id, smooth: false,
                               arrows: { to: { enabled: true, scaleFactor: 0.6 }, from: { enabled: true, scaleFactor: 0.6 } } }, edgeState(s.id)));
    });
    nodes = new vis.DataSet(n);
    edges = new vis.DataSet(e);
    const allowMouse = !isInIframe();
    network = new vis.Network(document.getElementById('network'), { nodes: nodes, edges: edges }, {
        layout: { improvedLayout: false },
        physics: { enabled: false },
        nodes: { fixed: { x: true, y: true }, chosen: false },
        interaction: { hover: true, hoverConnectedEdges: false, dragNodes: false, selectConnectedEdges: false,
                       zoomView: allowMouse, dragView: allowMouse,
                       navigationButtons: true, keyboard: { enabled: false } }
    });
    applyState();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        const id = p.nodes.length ? p.nodes[0] : null;
        network.unselectAll();
        if (mode === 'quiz') {
            if (picked || !id || id === 'hub') return;      // one answer per question
            picked = id;
            if (picked === QUESTIONS[qIndex].a) score++;
            applyState();
            return;
        }
        if (mode === 'done') { mode = 'explore'; }
        focus = (id && id !== 'hub') ? id : null;
        applyState();
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('quiz-btn').addEventListener('click', () => {
        if (mode === 'quiz') {
            if (qIndex === QUESTIONS.length - 1) { mode = 'done'; picked = null; focus = null; }
            else { qIndex++; picked = null; }
        } else {
            mode = 'quiz'; qIndex = 0; score = 0; picked = null; focus = null;
        }
        applyState();
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        mode = 'explore'; focus = null; picked = null; qIndex = 0; score = 0;
        applyState(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
