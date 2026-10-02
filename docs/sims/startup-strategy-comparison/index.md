---
title: Three Startup Strategies Comparison
description: Compare Full System Replacement, Module Replacement, and New System Creation on sales cycle, risk, defensibility, and the market condition each one fits.
image: /sims/startup-strategy-comparison/startup-strategy-comparison.png
og:image: /sims/startup-strategy-comparison/startup-strategy-comparison.png
twitter:image: /sims/startup-strategy-comparison/startup-strategy-comparison.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Analyze (L4)
quality_score: 100
---

# Three Startup Strategies Comparison

<iframe src="main.html" height="652px" width="100%" scrolling="no"></iframe>

[Run the Three Startup Strategies Comparison MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

A context graph startup has to choose how it enters the market: replace an incumbent system outright, replace one module inside it, or build the first system for a workflow nobody has systematized. This MicroSim lays the three strategies side by side as a network. Each strategy (indigo) links to its advantages (green), its risks (red), and the market condition in which it is the right choice (gold, dashed link).

The diagram is a comparison tool rather than a picture to memorize. Click a strategy to isolate its trade-offs, click any satellite node to read the reasoning from the chapter, or use the **Compare all three on** menu to line the strategies up on a single dimension.

**Learning objective (Analyze (L4), verb: *compare*):** Compare the three startup strategies along risk, sales cycle, and defensibility dimensions.

## How to Use

1. Click a **strategy** box to dim the other two and read its summary in the panel below the diagram.
2. Click any **advantage**, **risk**, or **best condition** node to see why it applies to that strategy.
3. Choose a dimension from **Compare all three on** (sales cycle, risk profile, defensibility, best market condition) to read the three strategies side by side.
4. Click **Reset View** to clear the selection and re-center the diagram. Opened fullscreen, the diagram can also be zoomed and panned with the mouse; inside the textbook use the green navigation buttons.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/startup-strategy-comparison/main.html"
        height="652px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, AI and data practitioners, and technical product managers or founders (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- The context graph concept and decision traces (Chapters 9 and 11)
- Why incumbent systems struggle to add decision traces (Chapter 12)

### Activities

1. **Predict** (3 min): Before clicking anything, rank the three strategies from shortest to longest sales cycle and from weakest to strongest long-term defensibility. Write the two rankings down.
2. **Compare** (5 min): Use the comparison menu to check both rankings. Note where a strategy that sells fast is also hard to defend, and where the reverse is true.
3. **Apply** (5 min): Pick a real enterprise workflow you know. Decide which best condition node describes it, name the strategy that follows, and list the risk you would have to manage first.

### Assessment
- Explain why Module Replacement "creates a window, not a moat" and what a startup must do during that window.
- Given a short market description, choose a strategy and justify it using at least two of the three dimensions.
- State the one narrow condition under which Full System Replacement makes strategic sense.

## References

1. [Chapter 19: Market Strategy and Startup Approaches](../../chapters/19-market-strategy/index.md) - the chapter section this MicroSim illustrates: "Three Startup Strategies".
2. [Annotated References for Chapter 19](../../chapters/19-market-strategy/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
