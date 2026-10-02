---
title: Organizational Memory Architecture
description: Compare how an organization holds its knowledge before and after a context graph, then remove an expert from both worlds and analyze what each side loses.
image: /sims/organizational-memory-architecture/organizational-memory-architecture.png
og:image: /sims/organizational-memory-architecture/organizational-memory-architecture.png
twitter:image: /sims/organizational-memory-architecture/organizational-memory-architecture.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Analyze (L4)
quality_score: 100
---

# Organizational Memory Architecture

<iframe src="main.html" height="642px" width="100%" scrolling="no"></iframe>

[Run the Organizational Memory Architecture MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

Organizational memory is the institutional knowledge an organization keeps across personnel changes, restructurings, and system transitions. By default it lives in individual heads and informal documents. Chapter 20 argues that a context graph is a structural way to turn that memory into a structured, queryable, auditable record.

This MicroSim puts the two states side by side. The left zone shows three experts whose knowledge is scattered across email, chat, a shared drive, and tribal knowledge, all pointing at the standing risk of knowledge loss. The right zone shows the same people capturing decisions in a context graph that holds decision traces, policy links, and precedent chains. The **Expert Departs** button removes Alice from both worlds at once, which is the moment the difference becomes visible.

**Learning objective (Analyze (L4), verb: *analyze*):** Analyze how context graphs convert distributed organizational memory into structured institutional knowledge accessible across personnel changes.

## How to Use

1. Read the two zones, then make the prediction the panel asks for: if Alice leaves, which nodes on each side stop being useful?
2. Press **Expert Departs**. On the left, Alice's tribal knowledge is lost and her email is orphaned. On the right, the graph is unchanged and her replacement queries it.
3. Click nodes in both zones to compare. Several nodes show a different explanation once Alice has left.
4. Press **Bring Alice Back** to toggle the scenario, or **Reset View** to restore the starting state and re-center the diagram.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/organizational-memory-architecture/main.html"
        height="642px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, AI and data practitioners, and technical product managers or founders (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Decision traces and precedent chains (Chapter 11)
- Agent and organizational memory concepts (Chapter 16)

### Activities

1. **Predict** (3 min): Before pressing the button, list which left-zone and right-zone nodes you expect to be affected when Alice leaves.
2. **Analyze** (7 min): Press Expert Departs and check your prediction node by node. For each left-zone store, classify the knowledge as lost, orphaned, or still usable, and explain why the right zone has no equivalent failure.
3. **Transfer** (5 min): Pick a person in your own organization whose departure would hurt. Name one piece of their tribal knowledge and decide which of the three practices (capture at decision time, structured exit interview, regular trace audits) would have preserved it.

### Assessment
- Explain the difference between knowledge transfer and knowledge reconstruction using the two zones of the diagram.
- Identify which kind of knowledge is least likely to be documented and why exit interviews should focus on it.
- Describe what a regular trace audit does to a trace whose policy has been superseded.

## References

1. [Chapter 20: Organizational Adoption and Governance](../../chapters/20-organizational-adoption/index.md) - the chapter section this MicroSim illustrates: "Organizational Memory".
2. [Annotated References for Chapter 20](../../chapters/20-organizational-adoption/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
