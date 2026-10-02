---
title: Change Data Feed Pipeline
description: Construct a change data feed pipeline by placing seven components between a source system and the context graph database, then trace a valid write and an event that fails validation.
image: /sims/change-data-feed-pipeline/change-data-feed-pipeline.png
og:image: /sims/change-data-feed-pipeline/change-data-feed-pipeline.png
twitter:image: /sims/change-data-feed-pipeline/change-data-feed-pipeline.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Apply (L3)
quality_score: 100
---

# Change Data Feed Pipeline

<iframe src="main.html" height="642px" width="100%" scrolling="no"></iframe>

[Run the Change Data Feed Pipeline MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

A change data feed is the integration pattern Chapter 21 singles out as most important for context graph freshness. Instead of asking a source application to publish events, the pipeline reads the database's own transaction log and turns every write into an event for the graph. That gives it three properties: **completeness** (the log captures every write), **low source system impact** (reading the log is read-only and non-blocking), and **order preservation** (events arrive in commit order).

The MicroSim opens on the finished pipeline: source system, transaction log, CDC connector, event stream, schema validation, graph ingestion, and the context graph database, with a dead letter queue for events that fail validation and observability alerts fed by stream metrics. You can read it, click each component, and trace two events through it.

**Build It Yourself** then blanks the seven middle components. You are given one component at a time, by name and role and not in pipeline order, and you click the slot where it belongs. A wrong click tells you what the slot you chose does, so each mistake still teaches part of the structure.

**Learning objective (Apply (L3), verb: *construct*):** Construct a change data feed pipeline that connects source system transaction logs to context graph ingestion in real time.

## How to Use

1. Click any component to read its role. Press **Trace Valid Write** and **Trace Invalid Event** to highlight the path each kind of event takes; press the active trace button again to clear it.
2. Press **Build It Yourself**. The panel names a component and describes its job. Click the empty slot (marked "?") where it belongs.
3. If the slot is wrong, read the hint about what that slot does and try again. If it is right, the component appears and the next one is offered.
4. When all seven are placed, use the two trace buttons to test the pipeline you built. **Show Solution** reveals the full pipeline at any time, and **Reset View** returns to the starting state.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/change-data-feed-pipeline/main.html"
        height="642px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Data engineers, enterprise architects, and AI and data practitioners (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Graph ETL pipelines (Chapter 4)
- Ingestion pipeline architecture: real-time and batch paths (Chapter 15)
- Data contracts and event streaming platforms (earlier in Chapter 21)

### Activities

1. **Read the pipeline** (3 min): Click each component and run both traces. Note which component gives the feed each of its three properties.
2. **Construct** (6 min): Press Build It Yourself and place all seven components. Aim for seven clicks. For any wrong click, write down what the hint told you about that slot.
3. **Apply** (5 min): Pick a source system in your own organization that overwrites state instead of emitting events. Sketch its change data feed and decide what the schema validation step should check before a record may reach the graph.

### Assessment
- Place all seven components correctly and explain the role of each in one sentence.
- Explain why reading the transaction log is more complete than polling a table and has less impact on the source system than querying it.
- Describe what happens to an event that fails schema validation and why that is better than loading it.

## References

1. [Chapter 21: Data Engineering and Infrastructure](../../chapters/21-data-engineering/index.md) - the chapter section this MicroSim illustrates: "Change Data Feed".
2. [Annotated References for Chapter 21](../../chapters/21-data-engineering/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
