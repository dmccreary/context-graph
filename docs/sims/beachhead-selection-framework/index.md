---
title: Beachhead Selection Framework
description: Score a candidate workflow from 1 to 3 on the exception-heavy, high-headcount, and glue-function signals and see whether it is a strong beachhead, a viable one, or a place to stop looking.
image: /sims/beachhead-selection-framework/beachhead-selection-framework.png
og:image: /sims/beachhead-selection-framework/beachhead-selection-framework.png
twitter:image: /sims/beachhead-selection-framework/beachhead-selection-framework.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Evaluate (L5)
quality_score: 100
---

# Beachhead Selection Framework

<iframe src="main.html" height="602px" width="100%" scrolling="no"></iframe>

[Run the Beachhead Selection Framework MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

A beachhead is a specific, bounded, repeating workflow that serves as a startup's first deployment. Chapter 19 gives three signals for judging a candidate: whether it is **exception-heavy**, whether it is **high-headcount**, and whether a person is acting as a manual **glue function** between systems.

This MicroSim turns those signals into a scoring exercise. Each signal is scored 1 (low) to 3 (high). The three scores flow into a total, and the total lights up one of three verdicts: 7 or more is a strong beachhead, 5 or 6 is viable, and below 5 means look elsewhere. Three example workflows from the chapter are included with illustrative scores so you can compare your own judgment against them.

**Learning objective (Evaluate (L5), verb: *evaluate*):** Evaluate candidate workflows on the exception-heavy, high-headcount, and glue-function dimensions to select an optimal beachhead.

## How to Use

1. Move the three sliders to score your own candidate workflow. The arrows into **Total** thicken with the score and the matching verdict lights up.
2. Pick an **Example workflow** to load an illustrative scoring of a workflow discussed in the chapter. Moving any slider switches back to your own candidate.
3. Click a signal node, the total, or a verdict in the diagram to read what it means and how the chapter suggests judging it.
4. Click **Reset View** to return every score to 2 and re-center the diagram.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/beachhead-selection-framework/main.html"
        height="602px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, AI and data practitioners, and technical product managers or founders (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Decision traces and precedent retrieval (Chapter 11)
- The three startup strategies from earlier in Chapter 19

### Activities

1. **Predict** (3 min): Before loading it, guess the verdict for "Standard invoice approval" and for "Revenue exception review". Then load each example and compare.
2. **Evaluate** (7 min): Choose two real workflows from an organization you know. Score each on the three signals, record the totals, and note which signals you were least sure about and what evidence would settle the score.
3. **Defend** (5 min): Find a combination that totals 7 with only one high signal. Argue whether it should still count as a strong beachhead, using the checklist rule that a strong beachhead scores high on at least two signals.

### Assessment
- Score an unfamiliar workflow description and justify each of the three scores with evidence from the description.
- Explain why an exception-heavy workflow gives a context graph a structural advantage over an incumbent system.
- Identify the organizational risk that comes with targeting a glue function and state the mitigation.

## References

1. [Chapter 19: Market Strategy and Startup Approaches](../../chapters/19-market-strategy/index.md) - the chapter section this MicroSim illustrates: "Identifying the Right Beachhead".
2. [Annotated References for Chapter 19](../../chapters/19-market-strategy/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
