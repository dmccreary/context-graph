---
title: Context Graph Startup Characteristics
description: Explore, then rebuild from memory, the network of reinforcing links among the five defining characteristics of a context graph startup and the defensible market position they produce.
image: /sims/context-graph-startup-characteristics/context-graph-startup-characteristics.png
og:image: /sims/context-graph-startup-characteristics/context-graph-startup-characteristics.png
twitter:image: /sims/context-graph-startup-characteristics/context-graph-startup-characteristics.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Create (L6)
quality_score: 100
---

# Context Graph Startup Characteristics

<iframe src="main.html" height="572px" width="100%" scrolling="no"></iframe>

[Run the Context Graph Startup Characteristics MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

Chapter 19 closes with an archetype: the context graph startup, defined by decision-first data modeling, write-path obsession, accumulation as strategy, compliance as a feature, and domain depth as a moat. Read as a list, these are five separate traits. This MicroSim shows them as a system in which each characteristic makes another one possible and every path ends at a defensible market position.

The MicroSim has two modes. In the default view every link is visible and can be clicked for an explanation. **Build It Yourself** hides the links and asks you to reconstruct the model one link at a time, which is the real test of whether you hold the system-level logic and not just the list.

**Learning objective (Create (L6), verb: *construct*):** Construct a mental model of how the five defining characteristics of a context graph startup interact and reinforce each other.

## How to Use

1. Click any node to read the characteristic as the chapter defines it.
2. Click any labeled link (enables, feeds, supports, deepens, creates, reinforces) to read why one characteristic strengthens another.
3. Press **Build It Yourself**. The links disappear, one node gets an orange border, and the panel asks which node a given link points to. Click your answer; a wrong guess gives a hint and a right guess draws the link.
4. Press **Show Full Model** to leave the challenge at any time, or **Reset View** to restore the full diagram and re-center it.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/context-graph-startup-characteristics/main.html"
        height="572px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, AI and data practitioners, and technical product managers or founders (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Decision traces and the write path (Chapters 11 and 15)
- The competitive analysis earlier in Chapter 19

### Activities

1. **Explore** (4 min): Click all six nodes and all seven links. Identify the node with the most outgoing influence on the outcome.
2. **Build** (6 min): Run Build It Yourself and try for a perfect run of seven guesses. Repeat until you can do it without hints.
3. **Extend** (5 min): Propose one additional link that the diagram does not show (for example from compliance to accumulation) and write one sentence defending it or rejecting it.

### Assessment
- Redraw the six-node model on paper with all seven labeled links without looking at the MicroSim.
- Explain why accumulation appears on two different paths to a defensible position.
- Given a description of an AI startup, decide which of the five characteristics it lacks and predict which link breaks as a result.

## References

1. [Chapter 19: Market Strategy and Startup Approaches](../../chapters/19-market-strategy/index.md) - the chapter section this MicroSim illustrates: "The Context Graph Startup Archetype".
2. [Annotated References for Chapter 19](../../chapters/19-market-strategy/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
