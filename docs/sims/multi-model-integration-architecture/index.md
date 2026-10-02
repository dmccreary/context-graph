---
title: Multi-Model Integration Architecture
description: Differentiate the jobs of the graph database, document store, time-series database, and vector index in a context graph stack, then route eight questions to the store that should answer each one.
image: /sims/multi-model-integration-architecture/multi-model-integration-architecture.png
og:image: /sims/multi-model-integration-architecture/multi-model-integration-architecture.png
twitter:image: /sims/multi-model-integration-architecture/multi-model-integration-architecture.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Analyze (L4)
quality_score: 100
---

# Multi-Model Integration Architecture

<iframe src="main.html" height="642px" width="100%" scrolling="no"></iframe>

[Run the Multi-Model Integration Architecture MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

A context graph deployment is not a single database. Chapter 21 describes how the graph is extended with a **document store** for the full content of referenced documents and a **time-series database** for metric history, and Chapter 22 adds the **vector index** that makes semantic similarity search possible. Each store is built for one query pattern, and the query layer sends each question to the store that fits it.

This MicroSim puts the query layer in the middle and the four stores around it. In explore mode, clicking a store shows what it holds, the query pattern it is optimized for, how it links back to the graph (a shared document ID, a decision timestamp, a trace's embedding), and what it is not built to do. In quiz mode you route eight questions to the right store and get an explanation for every answer, including why the store you picked was the wrong tool.

**Learning objective (Analyze (L4), verb: *differentiate*):** Differentiate the roles of graph, document, time-series, and vector storage in a complete context graph infrastructure stack.

## How to Use

1. Click each of the four stores and read the four lines in the panel: **Holds**, **Optimized for**, **Link to the graph**, and **Not its job**. Click the query layer or empty space to return to the overview.
2. Press **Start Quiz**. A question appears in the panel. Click the store that should answer it.
3. Read the feedback. The correct store turns green; if you picked a different one it turns red and the panel explains why that store is the wrong tool. Press **Next Question** to continue.
4. After the eighth question, read the summary, then press **Restart Quiz** to try again or **Reset View** to return to explore mode.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/multi-model-integration-architecture/main.html"
        height="642px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, data engineers, and AI and data practitioners (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Labeled property graphs and traversal queries (Chapter 1)
- Decision traces (Chapter 11)
- Hybrid retrieval: graph traversal plus vector similarity (Chapter 14)

### Activities

1. **Explore** (4 min): Click each store and write one sentence for each that begins "Only this store can efficiently answer...".
2. **Classify** (6 min): Take the quiz. For every question you miss, note which word in the question should have pointed you to the right store.
3. **Compose** (5 min): Write one realistic business question that needs all four stores, and list the order in which the query layer would call them and the identifier that connects each call to the graph.

### Assessment
- Explain why full document content is kept outside the graph database, giving both reasons from the chapter.
- Given a new question, name the store that answers it and the identifier that links the result back to a decision trace.
- Explain why a vector index complements a graph database instead of replacing it.

## References

1. [Chapter 21: Data Engineering and Infrastructure](../../chapters/21-data-engineering/index.md) - the chapter section this MicroSim illustrates: "Multi-Model Database Integration".
2. [Chapter 22: Security, Privacy, and Vector Search](../../chapters/22-security-vector-search/index.md) - the "Vector Databases" section explains why vector and graph storage are complementary.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
