---
title: Vector Search Architecture for Context Graphs
description: Apply the two-stage retrieval pattern (approximate candidate retrieval, then full-precision re-ranking) to a context graph query pipeline, and see how collection size and candidate count change the index choice, memory, and re-ranking work.
image: /sims/vector-search-architecture/vector-search-architecture.png
og:image: /sims/vector-search-architecture/vector-search-architecture.png
twitter:image: /sims/vector-search-architecture/vector-search-architecture.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Apply (L3)
quality_score: 100
---

# Vector Search Architecture for Context Graphs

<iframe src="main.html" height="662px" width="100%" scrolling="no"></iframe>

[Run the Vector Search Architecture for Context Graphs MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

Chapter 22 describes the standard production pattern for vector search at scale. **Stage 1** uses an approximate nearest neighbor (ANN) index, often over product-quantized codes, to fetch more candidates than are needed at low cost. **Stage 2** re-ranks only those candidates using their original full-precision embeddings, and uses graph traversal results to filter or re-rank them. The few traces that survive go into the LLM's context window.

The diagram shows that pipeline end to end: the query is embedded, the ANN index returns candidates, graph traversal runs in parallel from the entities and policies named in the query, and the re-ranker combines both into the final results. Two sliders let you apply the pattern to a deployment of your own size:

- **Collection size** selects the row of the chapter's algorithm table (HNSW, HNSW or IVF-HNSW, IVF-PQ) with its recall and latency targets, and recomputes the memory needed for full-precision vectors and for product-quantized codes.
- **Candidates fetched in stage 1** shows how small a share of the collection is ever read at full precision.

Every number in the panel is either taken from the chapter (768-dimension float32 embeddings are 3,072 bytes; 96 one-byte subvector codes are 96 bytes; the algorithm table) or is arithmetic on the two slider values. The MicroSim does not simulate latency or recall.

**Learning objective (Apply (L3), verb: *apply*):** Apply the two-stage retrieval pattern (ANN candidate retrieval + full-precision re-ranking) to a context graph query pipeline.

## How to Use

1. Follow the pipeline from left to right and click each node to read what it does. The two shaded zones mark stage 1 and stage 2.
2. Move **Collection size** from 100 thousand to 1 billion vectors. Watch the ANN index node, the index choice, and the two memory figures change.
3. Move **Candidates fetched in stage 1** and read how many vectors stage 2 reads at full precision, as a count and as a share of the collection.
4. Press **Reset View** to return to 10 million vectors and 100 candidates and re-center the diagram.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/vector-search-architecture/main.html"
        height="662px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
AI and data practitioners, search and retrieval engineers, and enterprise architects (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Knowledge graph embeddings and similarity (Chapter 5)
- Hybrid retrieval and reranking (Chapter 14)
- HNSW, product quantization, and approximate nearest neighbor search (earlier in Chapter 22)

### Activities

1. **Trace** (3 min): Click through the nodes in order and state in one sentence what stage 1 gives up and what stage 2 restores.
2. **Apply** (7 min): Your organization has 50 million decision traces. Set the slider and record the recommended index, the recall and latency targets, and both memory figures. Then decide how many candidates you would fetch and justify the number.
3. **Extend** (5 min): The collection is expected to reach 200 million traces. Use the slider to find what changes, and list what you would have to re-evaluate in the pipeline.

### Assessment
- For a given collection size, select the ANN algorithm family from the chapter table and state its recall and latency targets.
- Calculate the memory needed for a collection as full-precision vectors and as product-quantized codes.
- Explain why re-ranking with full-precision vectors is affordable in stage 2 when searching them directly in stage 1 is not.

## References

1. [Chapter 22: Security, Privacy, and Vector Search](../../chapters/22-security-vector-search/index.md) - the chapter sections this MicroSim illustrates: "HNSW Index", "Product Quantization", and "Approximate Nearest Neighbor Search".
2. [Chapter 14: LLM Integration](../../chapters/14-llm-integration/index.md) - hybrid retrieval and the cross-encoder reranking pass that can follow this pipeline.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
