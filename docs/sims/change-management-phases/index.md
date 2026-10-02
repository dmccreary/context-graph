---
title: Change Management Phases
description: Step through four change management phases for a context graph rollout (explain why, demonstrate, early adopters, broadcast) and plan each phase for a workflow of your own.
image: /sims/change-management-phases/change-management-phases.png
og:image: /sims/change-management-phases/change-management-phases.png
twitter:image: /sims/change-management-phases/change-management-phases.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Apply (L3)
quality_score: 100
---

# Change Management Phases

<iframe src="main.html" height="612px" width="100%" scrolling="no"></iframe>

[Run the Change Management Phases MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

Adopting a context graph asks people to trust a new source of information for decisions that matter, which is a higher bar than learning new software. Chapter 20 gives four change management principles: explain the "why" before the "how", show rather than tell, start with witnesses rather than converts, and make the old workflow slightly harder.

This MicroSim arranges the principles as four phases in sequence. Above each phase is what you do; below it is the condition that phase produces (pull, credibility, witnesses, broad adoption). Stepping through shows why the order matters: each phase creates what the next one depends on. Every phase ends with a planning question to answer for a real workflow.

**Learning objective (Apply (L3), verb: *apply*):** Apply the four change management principles to a context graph deployment plan for a specific organizational workflow.

## How to Use

1. Press **Next** to move from the overview to Phase 1 and onward. The current phase stays in color while the others fade.
2. For each phase, read the principle it applies and what it produces, then answer the orange **Plan it** question for a workflow you know.
3. Click any node in the diagram to jump straight to that phase.
4. Press **Previous** to go back, or **Reset View** to return to the overview.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/change-management-phases/main.html"
        height="612px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, AI and data practitioners, and technical product managers or founders (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- First workflow selection (earlier in Chapter 20)
- Decision traces and precedent retrieval (Chapter 11)

### Activities

1. **Walk through** (4 min): Step through the four phases and note, for each one, the condition it produces and which later phase depends on that condition.
2. **Plan** (8 min): Choose one workflow in an organization you know and answer all four Plan it questions in writing. The result is a one-page change management plan.
3. **Critique** (3 min): Suppose a team skips Phase 1 and starts with feature training. Predict what happens in Phases 3 and 4 and explain why.

### Assessment
- Write a four-phase change management plan for a given workflow that names a concrete action and an expected outcome for each phase.
- Explain the difference between creating pull and creating push.
- Explain why early adoption should target likely adopters rather than skeptics.

## References

1. [Chapter 20: Organizational Adoption and Governance](../../chapters/20-organizational-adoption/index.md) - the chapter section this MicroSim illustrates: "Change Management".
2. [Annotated References for Chapter 20](../../chapters/20-organizational-adoption/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
