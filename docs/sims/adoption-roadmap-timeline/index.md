---
title: Adoption Roadmap Timeline
description: Walk a five-phase context graph adoption roadmap, from preparation through beachhead pilot, rollout, and adjacent expansion to a center of excellence, with a go/no-go gate between phases.
image: /sims/adoption-roadmap-timeline/adoption-roadmap-timeline.png
og:image: /sims/adoption-roadmap-timeline/adoption-roadmap-timeline.png
twitter:image: /sims/adoption-roadmap-timeline/adoption-roadmap-timeline.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Apply (L3)
quality_score: 100
---

# Adoption Roadmap Timeline

<iframe src="main.html" height="642px" width="100%" scrolling="no"></iframe>

[Run the Adoption Roadmap Timeline MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

An adoption roadmap is a time-sequenced plan for organizational change, as distinct from a product roadmap of features. Chapter 20 lays out five phases: preparation (weeks 1-8), beachhead pilot (weeks 9-24), beachhead rollout (weeks 25-40), adjacent expansion (weeks 41-80), and center of excellence (month 20 onward).

This MicroSim draws the phases left to right as a timeline. Above each phase are its key activities. Between phases sit the go/no-go gates where executive sponsors review the roadmap against the success criteria defined in Phase 0. Stepping through the nine phase and gate stops, with a planning question at each phase, gives you a template you can adapt to a specific organization.

**Learning objective (Apply (L3), verb: *plan*):** Plan a phased adoption roadmap that sequences preparation, pilot, rollout, expansion, and center of excellence formation.

## How to Use

1. Press **Next** to walk the roadmap in time order: each phase, then the gate that follows it. The current stop stays in color.
2. At each phase, read what the chapter says to do and answer the orange **Plan it** question for your own organization.
3. At each gate, read the question the sponsors should ask and who makes the decision.
4. Click any phase, gate, or activity note to jump directly to it. Press **Reset View** to return to the overview.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/adoption-roadmap-timeline/main.html"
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
- Pilot program design and success criteria definition (earlier in Chapter 20)
- Beachhead workflow selection (Chapter 19)

### Activities

1. **Walk the roadmap** (4 min): Step through all nine stops. For each phase, write down its duration in weeks and the single deliverable you think matters most.
2. **Plan** (8 min): Draft a roadmap for a real or hypothetical deployment by answering each Plan it question, and write one measurable go/no-go criterion for each of the four gates.
3. **Challenge** (3 min): Your pilot reaches its gate with adoption below target. Decide whether to extend, expand, or terminate, and justify the choice from the exit criteria you wrote.

### Assessment
- Place a list of adoption activities into the correct phase of the roadmap.
- Write a measurable go/no-go criterion for the end of the pilot phase and explain why it must be defined before the pilot starts.
- Explain how an adoption roadmap differs from a product roadmap.

## References

1. [Chapter 20: Organizational Adoption and Governance](../../chapters/20-organizational-adoption/index.md) - the chapter section this MicroSim illustrates: "Building the Adoption Roadmap".
2. [Annotated References for Chapter 20](../../chapters/20-organizational-adoption/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
