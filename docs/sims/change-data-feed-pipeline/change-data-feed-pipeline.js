// Change Data Feed Pipeline — vis-network
// CANVAS_HEIGHT: 640
// The path from a source database write to a context graph update. The sim
// opens on the finished pipeline so it can be read and explored. "Build It
// Yourself" blanks seven components and asks the learner to place each one in
// the right slot; the two trace buttons highlight the path taken by a valid
// write and by an event that fails validation. Content follows Chapter 21.

const C = {
    source: { background: '#eceff1', border: '#78909c' },
    log:    { background: '#fff3c4', border: '#c79a00' },
    step:   { background: '#c5cae9', border: '#3949ab' },
    stream: { background: '#e1bee7', border: '#8e24aa' },
    dlq:    { background: '#ffcdd2', border: '#c62828' },
    obs:    { background: '#ffe0b2', border: '#ef6c00' },
    graph:  { background: '#c8e6c9', border: '#2e7d32' },
    slot:   { background: '#ffffff', border: '#90a4ae' },
    miss:   { background: '#ffffff', border: '#c62828' }
};
const DIM = { background: '#f1f3f6', border: '#d5d9e0', font: '#aab0bb', edge: '#e1e4ea' };
const COL = 114, ROW_MAIN = -48, ROW_SIDE = 74;

const NODES = [
    { id: 'src', kind: 'source', x: -3 * COL, y: ROW_MAIN, label: 'Source\nSystem', name: 'Source system', anchor: true,
      desc: '<strong>Source system.</strong> A CRM, ERP, or other operational database where decisions are recorded. It does not have to publish events itself or know the context graph exists: a change data feed needs nothing from the application beyond its normal writes.' },
    { id: 'log', kind: 'log', x: -2 * COL, y: ROW_MAIN, label: 'Transaction\nLog', name: 'Transaction Log',
      role: 'the database\'s own internal record of every insert, update, and delete, in the order they were committed.',
      hint: 'That slot sits directly behind the source database. Whatever goes there is produced by the database itself on every write.',
      desc: '<strong>Transaction log.</strong> The internal record a database keeps of every write operation. Because every insert, update, and delete appears here, reading it gives <strong>complete</strong> coverage: unlike polling, it cannot miss a change that is overwritten between two polls. It also preserves the exact <strong>order</strong> in which changes occurred.' },
    { id: 'cdc', kind: 'step', x: -1 * COL, y: ROW_MAIN, label: 'CDC\nConnector', name: 'CDC Connector',
      role: 'the change data capture consumer that reads log entries and converts each one into a change event.',
      hint: 'That slot sits between the database\'s record of writes and the shared event bus. Whatever goes there must read one and publish to the other.',
      desc: '<strong>CDC connector.</strong> The change data feed consumer. It reads log events and converts them into the format the ingestion layer expects. Reading the log is read-only and non-blocking, so it has <strong>low impact on the source system</strong>, unlike SELECT queries against production tables.' },
    { id: 'stream', kind: 'stream', x: 0, y: ROW_MAIN, label: 'Event\nStream', name: 'Event Stream',
      role: 'the ordered, replayable bus that change events are published to and that several independent consumers can read.',
      hint: 'That slot is the hub: it has one input and feeds both the main path and the monitoring branch.',
      desc: '<strong>Event stream.</strong> The event streaming platform. It retains events so a recovered pipeline can replay from the last processed event, lets independent consumers read at their own pace, and partitions by key (entity or workflow ID) so events for the same entity stay in order.' },
    { id: 'val', kind: 'step', x: 1 * COL, y: ROW_MAIN, label: 'Schema\nValidation', name: 'Schema Validation',
      role: 'the check that compares each event with the data contract before it is allowed any closer to the graph.',
      hint: 'That slot is the fork: whatever goes there decides whether an event continues toward the graph or is set aside.',
      desc: '<strong>Schema validation.</strong> The data contract enforced as code. Each event is checked against the registered schema and quality assertions before ingestion. Valid events continue; invalid ones are routed aside instead of being loaded.' },
    { id: 'ing', kind: 'step', x: 2 * COL, y: ROW_MAIN, label: 'Graph\nIngestion', name: 'Graph Ingestion',
      role: 'the step that turns each valid event into node and edge insertions or updates.',
      hint: 'That slot is the last step before the graph database. Whatever goes there writes nodes and edges.',
      desc: '<strong>Graph ingestion.</strong> Converts each valid event into graph node and edge insertions or updates (an upsert). Because events arrive in the order the source committed them, the decision history is reconstructed correctly: original decision, amendment, appeal, override.' },
    { id: 'db', kind: 'graph', x: 3 * COL, y: ROW_MAIN, label: 'Context\nGraph DB', name: 'Context graph database', anchor: true,
      desc: '<strong>Context graph database.</strong> The destination. With a change data feed the graph stays synchronized in real time or near-real time, without waiting for the next batch window and without the source system implementing explicit event publishing.' },
    { id: 'obs', kind: 'obs', x: 0, y: ROW_SIDE, label: 'Observability\nAlerts', name: 'Observability Alerts',
      role: 'the monitor that watches the stream\'s volume, freshness, and schema, and alerts when an SLA is at risk.',
      hint: 'That slot hangs off the event bus and is not on the path to the graph. Whatever goes there watches; it does not transform.',
      desc: '<strong>Observability alerts.</strong> Monitors fed by pipeline metrics: freshness (lag since the last event per source), volume (a sudden drop often means a broken pipeline or parser), and schema (unannounced changes in incoming records). It alerts before a violation reaches end users.' },
    { id: 'dlq', kind: 'dlq', x: 1 * COL, y: ROW_SIDE, label: 'Dead Letter\nQueue', name: 'Dead Letter Queue',
      role: 'the holding area for events that failed validation, kept so they can be inspected and replayed instead of being dropped or loaded.',
      hint: 'That slot is a side branch off the fork. It only receives events that were turned away.',
      desc: '<strong>Dead letter queue.</strong> Where events that fail validation wait. Nothing malformed reaches the graph and nothing is silently lost: once the cause is fixed, the held events can be reprocessed.' }
];

const EDGES = [
    { id: 'e1', from: 'src', to: 'log', label: 'writes' },
    { id: 'e2', from: 'log', to: 'cdc', label: 'reads log' },
    { id: 'e3', from: 'cdc', to: 'stream', label: 'publishes' },
    { id: 'e4', from: 'stream', to: 'val', label: 'consumes' },
    { id: 'e5', from: 'val', to: 'ing', label: 'valid' },
    { id: 'e6', from: 'ing', to: 'db', label: 'upsert' },
    { id: 'e7', from: 'val', to: 'dlq', label: 'invalid', side: true, warn: true },
    { id: 'e8', from: 'stream', to: 'obs', label: 'metrics', side: true, dashed: true }
];

// Placement order is deliberately not the pipeline order.
const BUILD_ORDER = ['stream', 'log', 'dlq', 'cdc', 'ing', 'obs', 'val'];

const TRACES = {
    valid: { title: 'Trace: a valid write',
        path: ['src', 'log', 'cdc', 'stream', 'val', 'ing', 'db', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6'],
        html: '<ol><li>An approver records a discount exception, and the source system writes it to its database.</li><li>The database appends the write to its <strong>transaction log</strong>, as it does for every write.</li><li>The <strong>CDC connector</strong> reads the new log entry (read-only, non-blocking) and converts it into a change event.</li><li>The event is published to the <strong>event stream</strong> in commit order.</li><li><strong>Schema validation</strong> passes, and <strong>graph ingestion</strong> upserts the decision node and its edges.</li></ol><p>The decision is queryable in the graph without waiting for a batch window, and the source application never had to publish anything.</p>' },
    invalid: { title: 'Trace: an event that fails validation',
        path: ['src', 'log', 'cdc', 'stream', 'val', 'dlq', 'obs', 'e1', 'e2', 'e3', 'e4', 'e7', 'e8'],
        html: '<ol><li>The source team renames a column without notice. The next write still lands in the <strong>transaction log</strong>.</li><li>The <strong>CDC connector</strong> faithfully publishes it, in its new shape, to the <strong>event stream</strong>.</li><li><strong>Schema validation</strong> finds that the event no longer matches the data contract and routes it to the <strong>dead letter queue</strong>.</li><li><strong>Observability</strong> alerts on the schema change and on the growing freshness lag.</li></ol><p>The graph holds no malformed data, so this is a visible failure instead of a silent one. Once the mapping is fixed, the held events are reprocessed and the graph catches up.</p>' }
};

const INTRO = { title: 'How a write becomes a graph update',
    html: '<p>A <strong>change data feed</strong> watches the transaction log of a source database and turns every write into an event for the context graph. Three properties make it the key pattern for freshness: <strong>completeness</strong> (the log captures every write), <strong>low source impact</strong> (reading the log is read-only and non-blocking), and <strong>order preservation</strong> (events arrive in commit order).</p><p>Click any component for its role, or use the trace buttons to follow one event through the pipeline.</p><p class="ask">Ready to construct it? Press Build It Yourself and place the seven missing components.</p>' };

const FIT_PAD = { top: 8, right: 12, bottom: 46, left: 12 };
let network, nodes, edges;
let mode = 'explore';        // 'explore' | 'build'
let trace = null;            // null | 'valid' | 'invalid'
let placed = {};             // node id -> true while building
let buildStep = 0, clicks = 0, built = false;
let lastMiss = null, feedback = '';

function isInIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
function solid(c) { return { background: c.background, border: c.border, highlight: { background: c.background, border: c.border }, hover: { background: c.background, border: c.border } }; }
function byId(id) { return NODES.find(n => n.id === id); }
function visible(id) { const d = byId(id); return mode !== 'build' || d.anchor || placed[id]; }

function nodeState(d) {
    let c = C[d.kind], label = d.label, bw = 2, dashes = false, fontColor = '#212121';
    if (!visible(d.id)) {
        c = d.id === lastMiss ? C.miss : C.slot; label = '?'; dashes = true; fontColor = '#607d8b';
        if (d.id === lastMiss) bw = 3;
    } else if (trace) {
        if (TRACES[trace].path.indexOf(d.id) >= 0) bw = 3; else { c = DIM; fontColor = DIM.font; }
    }
    return { id: d.id, label: label, color: solid(c), borderWidth: bw,
             shapeProperties: { borderDashes: dashes ? [5, 4] : false },
             font: { size: label === '?' ? 20 : 14, face: 'Arial', color: fontColor } };
}

function edgeState(d) {
    const shown = visible(d.from) && visible(d.to);
    let col = d.warn ? '#c62828' : (d.dashed ? '#ef6c00' : '#3949ab'), width = 2, fontColor = '#1a237e';
    let label = shown ? d.label : ' ';
    if (!shown) { col = '#b0bec5'; width = 1.5; }
    if (trace) {
        if (TRACES[trace].path.indexOf(d.id) >= 0) width = 4; else { col = DIM.edge; fontColor = DIM.font; }
    }
    return { id: d.id, label: label, width: width, dashes: d.dashed ? [5, 4] : false,
             color: { color: col, highlight: col, hover: col },
             font: { size: 13, face: 'Arial', color: fontColor, strokeWidth: 0, background: '#fafbff',
                     vadjust: d.side ? 0 : -40 } };
}

function setPanel(title, html) {
    document.getElementById('dt').textContent = title;
    document.getElementById('db').innerHTML = html;
    document.getElementById('dp').scrollTop = 0;
}

function showPanel() {
    if (trace) { setPanel(TRACES[trace].title, TRACES[trace].html); return; }
    if (mode === 'build') {
        if (built) {
            setPanel('Pipeline built',
                '<p><span class="right">All seven components placed in ' + clicks + ' clicks</span> (seven is a perfect run).</p><p>You have connected a source system\'s transaction log to context graph ingestion. Now test what you built: press <strong>Trace Valid Write</strong> and <strong>Trace Invalid Event</strong> and follow each path.</p><p class="ask">Apply: which component would you check first if the graph stopped receiving Sales decisions but the source system was still running?</p>');
            return;
        }
        const d = byId(BUILD_ORDER[buildStep]);
        setPanel('Build the pipeline: component ' + (buildStep + 1) + ' of ' + BUILD_ORDER.length,
            '<p class="place">Place the <strong>' + d.name + '</strong>: ' + d.role + '</p>' +
            '<p class="ask">Click the empty slot where it belongs.</p>' + feedback);
        return;
    }
    setPanel(INTRO.title, INTRO.html);
}

function applyState() {
    nodes.update(NODES.map(nodeState));
    edges.update(EDGES.map(edgeState));
    const building = mode === 'build' && !built;
    document.getElementById('build-btn').textContent = mode === 'build' ? (built ? 'Build Again' : 'Show Solution') : 'Build It Yourself';
    ['valid', 'invalid'].forEach(k => {
        const b = document.getElementById(k + '-btn');
        b.disabled = building;
        b.classList.toggle('active', trace === k);
    });
    showPanel();
}

function startBuild() {
    mode = 'build'; trace = null; placed = {}; buildStep = 0; clicks = 0; built = false; lastMiss = null; feedback = '';
}

function handleBuildClick(id) {
    if (!id) return;
    const d = byId(id), want = BUILD_ORDER[buildStep];
    if (visible(id)) {
        lastMiss = null;
        feedback = '<p><span class="wrong">That position is already filled</span> by the ' + d.name.toLowerCase() + '. Pick one of the slots marked "?".</p>';
        return;
    }
    clicks++;
    if (id === want) {
        placed[id] = true; lastMiss = null; buildStep++;
        feedback = '<p><span class="right">Placed.</span> ' + d.desc + '</p>';
        if (buildStep === BUILD_ORDER.length) built = true;
    } else {
        lastMiss = id;
        feedback = '<p><span class="wrong">Not there.</span> ' + d.hint + ' Try another slot.</p>';
    }
}

function fitView(animate) {
    const el = document.getElementById('network');
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    const minX = -3 * COL - 46, maxX = 3 * COL + 46, minY = ROW_MAIN - 62, maxY = ROW_SIDE + 28;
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
    nodes = new vis.DataSet(NODES.map(d => Object.assign({
        shape: 'box', x: d.x, y: d.y, margin: 7,
        widthConstraint: { minimum: 74, maximum: 100 }, heightConstraint: { minimum: 36 }
    }, nodeState(d))));
    edges = new vis.DataSet(EDGES.map(d => Object.assign({
        from: d.from, to: d.to, smooth: false,
        arrows: { to: { enabled: true, scaleFactor: 0.6 } }
    }, edgeState(d))));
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
    applyState();
    network.once('afterDrawing', () => fitView(false));
    window.addEventListener('resize', () => fitView(false));

    network.on('click', p => {
        const id = p.nodes.length ? p.nodes[0] : null;
        if (mode === 'build' && !built) { handleBuildClick(id); applyState(); return; }
        if (!id) { showPanel(); return; }
        const d = byId(id);
        setPanel(d.name, '<p>' + d.desc + '</p>');
    });
    network.on('hoverNode', () => { document.getElementById('network').style.cursor = 'pointer'; });
    network.on('blurNode', () => { document.getElementById('network').style.cursor = 'default'; });

    document.getElementById('build-btn').addEventListener('click', () => {
        if (mode === 'build' && !built) { mode = 'explore'; trace = null; }   // Show Solution
        else startBuild();
        applyState();
    });
    ['valid', 'invalid'].forEach(k => {
        document.getElementById(k + '-btn').addEventListener('click', () => {
            trace = (trace === k) ? null : k;
            applyState();
        });
    });
    document.getElementById('reset-btn').addEventListener('click', () => {
        mode = 'explore'; trace = null; built = false; placed = {}; lastMiss = null; feedback = '';
        applyState(); fitView(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
