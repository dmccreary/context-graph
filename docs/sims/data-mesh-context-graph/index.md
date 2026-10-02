---
title: Data Mesh for Context Graphs
description: Analyze who owns what in a data mesh for context graphs (domain teams, the central platform team, and federated governance), then break one data contract and see who detects it, who fixes it, and what keeps flowing.
image: /sims/data-mesh-context-graph/data-mesh-context-graph.png
og:image: /sims/data-mesh-context-graph/data-mesh-context-graph.png
twitter:image: /sims/data-mesh-context-graph/data-mesh-context-graph.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Analyze (L4)
quality_score: 100
---

# Data Mesh for Context Graphs

<iframe src="main.html" height="642px" width="100%" scrolling="no"></iframe>

[Run the Data Mesh for Context Graphs MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

A data mesh decentralizes data ownership without giving up standards. Chapter 21 describes three layers for a context graph deployment: **domain data products** owned by the teams that understand the data, a **central graph platform** that operates the shared infrastructure and defines the ingestion standards, and **federated governance** that owns the cross-domain rules.

This MicroSim draws those layers as one flow. Finance, Sales, and Engineering each own a data product; each product must pass its data contract before the Context Graph Platform accepts it; the platform then serves AI agents and decision users. Federated governance is drawn as a zone around the products and contracts instead of as a step in the flow, because it owns the rules and not the data.

Three ownership lenses show what each party is and is not responsible for. The **Break Sales Contract** scenario then tests the model: a source system renames a field without notice, and you can see where the failure is caught, who owns the repair, and which data keeps flowing.

**Learning objective (Analyze (L4), verb: *analyze*):** Analyze how a data mesh architecture distributes ownership of context graph data sources while maintaining central platform governance.

## How to Use

1. Read the flow from left to right, then press **Domain Teams**, **Platform Team**, and **Governance** in turn. Each lens keeps one party's responsibilities in color, fades the rest, and lists what that party owns and does not own. Press the active lens again to clear it.
2. Make the prediction the panel asks for: if the Sales source system renames a field without notice, who detects it, who fixes it, and what happens to Finance and Engineering data?
3. Press **Break Sales Contract** and check your prediction. Click the red-bordered nodes, the platform, and the governance node to read each party's part in the incident.
4. Press **Repair Sales Contract** to toggle the scenario, or **Reset View** to restore the starting state and re-center the diagram.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/data-mesh-context-graph/main.html"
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
- Graph ETL pipelines (Chapter 4)
- The Center of Excellence and governance roles (Chapter 20)

### Activities

1. **Map ownership** (4 min): Use the three lenses to fill in a two-column table (owns / does not own) for domain teams, the platform team, and federated governance.
2. **Predict and test** (5 min): Write down your prediction for the broken Sales contract, press the button, and compare. Explain why the failure stops at the contract instead of reaching the graph.
3. **Transfer** (5 min): Name one decision-data source in your own organization. Decide which team should own its data product and draft the four parts of its data contract: schema, freshness SLA, completeness guarantee, and quality assertions.

### Assessment
- Distinguish what the central platform team standardizes from what federated governance standardizes.
- Explain why a data contract failure in one domain does not interrupt ingestion from the other domains.
- Describe when a centralized data team with strong domain partnerships is more practical than a full data mesh.

## References

1. [Chapter 21: Data Engineering and Infrastructure](../../chapters/21-data-engineering/index.md) - the chapter sections this MicroSim illustrates: "Data Mesh Architecture" and "Data Products and Data Contracts".
2. [Annotated References for Chapter 21](../../chapters/21-data-engineering/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
