---
title: Context Graph ROI Model
description: Build an ROI model for a context graph investment from three cost dimensions and four benefit dimensions using your own numbers, then test it against a conservative estimate and a double-counting error.
image: /sims/context-graph-roi-model/context-graph-roi-model.png
og:image: /sims/context-graph-roi-model/context-graph-roi-model.png
twitter:image: /sims/context-graph-roi-model/context-graph-roi-model.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Evaluate (L5)
quality_score: 100
---

# Context Graph ROI Model

<iframe src="main.html" height="662px" width="100%" scrolling="no"></iframe>

[Run the Context Graph ROI Model MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

!!! warning "The numbers are illustrative inputs"
    The dollar figures this MicroSim opens with were made up so that the model has something to compute. They are not data, benchmarks, or findings about any real deployment. Replace them with your organization's numbers before drawing any conclusion.

## About This MicroSim

Chapter 22 describes a context graph ROI model with costs on three dimensions (**infrastructure**, **implementation**, **operations**) and benefits on four (**decision speed**, **decision quality**, **onboarding speed**, **compliance cost**). This MicroSim turns that framework into a working model. The seven dimensions roll up into total costs and total benefits, which combine into ROI over a horizon you choose.

Click any node to open its inputs. The formulas for three of the benefits are the ones the chapter gives:

- **Decision speed:** (old cycle time − new cycle time) × decisions per year × loaded hourly cost
- **Onboarding speed:** (old time-to-productivity − new time-to-productivity) × new hires per year × loaded daily cost
- **Compliance cost:** (old audit preparation hours − new audit preparation hours) × audits per year × loaded hourly cost

For **decision quality** the chapter lists proxy metrics but no formula, so the MicroSim values one proxy, rework avoided: (old rework rate − new rework rate) × decisions per year × cost per reworked decision. That formula is this MicroSim's assumption and is labeled as such on screen.

The ROI node holds three settings that turn a single-year estimate into a defensible case: the **horizon** in years, the share of a full year's benefit realized in **year 1** (ramp-up during pilot and rollout), and the share of the expected **benefit counted**. The last one stands in for the chapter's advice to present the 20th-percentile benefit instead of the mean. A checkbox reproduces the double-counting error the chapter warns about, so you can see how much it inflates the result.

ROI is computed as (total benefits − total costs) ÷ total costs, where total costs are implementation plus the two annual costs for each year of the horizon.

**Learning objective (Evaluate (L5), verb: *justify*):** Justify a context graph investment by constructing a complete ROI model that accounts for infrastructure, implementation, and operational costs against decision speed, quality, onboarding, and compliance benefits.

## How to Use

1. Click each red cost node and each green benefit node. Read the definition and formula, then replace the example inputs with numbers for a workflow you know. The node labels, totals, and ROI update as you type.
2. Click the **ROI** node. Set the horizon and the year-1 ramp-up.
3. Lower **Benefit counted** to present the case conservatively. Note the value at which ROI turns negative.
4. Tick the double-counting checkbox to see how much the error adds, then untick it.
5. **Load Example** restores the illustrative inputs, **Clear Inputs** sets every dollar input to zero, and **Reset View** re-centers the diagram without changing your numbers.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/context-graph-roi-model/main.html"
        height="662px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Enterprise architects, technical product managers, and business sponsors of AI and data programs (professional and graduate level).

### Duration
15-20 minutes

### Prerequisites
- Beachhead workflow selection (Chapter 19)
- ROI measurement and success criteria for a pilot (Chapter 20)
- The cost and benefit dimensions of the ROI model (earlier in Chapter 22)

### Activities

1. **Construct** (7 min): Choose a decision-heavy workflow you know. Press Clear Inputs and enter your own estimates for all seven dimensions. Write down where each number came from: measured, estimated, or guessed.
2. **Stress** (5 min): Lower Benefit counted until ROI reaches zero and record that percentage. Then restore it and worsen your least certain input by 30%. Decide whether the case still holds.
3. **Justify** (5 min): Write a three-sentence recommendation for an executive sponsor: the investment, the conservative ROI and break-even year, and the one metric you will measure during the pilot to confirm it.

### Assessment
- Build a complete model with all three cost dimensions and all four benefit dimensions for a named workflow.
- Explain why a conservative estimate is more persuasive to a skeptical stakeholder than the expected value.
- Identify a pair of benefits in your own model that risk double counting, and state which one you would keep and why.

## References

1. [Chapter 22: Security, Privacy, and Vector Search](../../chapters/22-security-vector-search/index.md) - the chapter section this MicroSim illustrates: "Context Graph ROI Model", including the cost dimensions, the benefit formulas, and the double-counting warning.
2. [Chapter 20: Organizational Adoption and Governance](../../chapters/20-organizational-adoption/index.md) - the "ROI Measurement" section on agreeing the measurement method before the system goes live.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
