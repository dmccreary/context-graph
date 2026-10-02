---
title: Attribute-Based Access Control in Context Graphs
description: Change the subject, resource, action, and environment attributes of a graph query one at a time and analyze which checks turn the decision into PERMIT, REDACT, or DENY.
image: /sims/abac-context-graph/abac-context-graph.png
og:image: /sims/abac-context-graph/abac-context-graph.png
twitter:image: /sims/abac-context-graph/abac-context-graph.png
social:
   cards: false
status: implemented
library: vis-network
bloom_level: Analyze (L4)
quality_score: 100
---

# Attribute-Based Access Control in Context Graphs

<iframe src="main.html" height="672px" width="100%" scrolling="no"></iframe>

[Run the Attribute-Based Access Control in Context Graphs MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

## About This MicroSim

Role-based access control answers one question: what role does this user have? Attribute-based access control (ABAC) evaluates four groups of attributes at query time: the **subject** making the request, the **resource** being requested, the **action** being performed, and the **environment** the request comes from. Chapter 22 explains why a context graph needs this: decision data is more sensitive than fact data, and a single traversal can cross from one department's nodes into another's.

In this MicroSim a graph query request fans out into the four attribute groups, which feed a policy engine. The engine returns one of three outcomes (**PERMIT**, **REDACT**, or **DENY**) and always writes an audit record. Five scenarios set up typical cases, and you can change any attribute to see which check flips the decision. Each attribute box turns red when a check that depends on it fails, and the panel lists every check with the reason it passed or failed.

The policy evaluated here is a small illustrative one written for this MicroSim. Its department, clearance, contractor-window, and AI-agent rules are the three example rules given in the chapter. A write rule and a trusted-network rule were added so that the action and environment attributes also take part in the decision. A failed check gives REDACT when the trace's existence is not sensitive and DENY when it is, which is the combination the chapter describes as typical for enterprise deployments.

**Learning objective (Analyze (L4), verb: *analyze*):** Analyze how ABAC evaluates subject, resource, action, and environment attributes to make fine-grained access control decisions in a context graph.

## How to Use

1. Start with scenario 1, a routine read that is permitted. Read the list of checks in the panel.
2. Work through scenarios 2 to 5 from the **Scenario** list. For each one, find the check that failed and answer the orange question at the bottom of the panel.
3. Change a single attribute with the **Subject**, **Resource**, **Action**, or **Environment** list and watch the attribute boxes, the outcome, and the checks update. The scenario list switches to "Your own combination".
4. Click any node (an attribute group, the policy engine, an outcome, or the audit log) for an explanation. Click empty space to return to the decision.
5. Press **Reset View** to return to scenario 1 and re-center the diagram.

## Iframe Embed Code

You can add this MicroSim to any web page by adding this to your HTML:

```html
<iframe src="https://dmccreary.github.io/context-graph/sims/abac-context-graph/main.html"
        height="672px"
        width="100%"
        scrolling="no"></iframe>
```

## Lesson Plan

### Audience
Security architects, enterprise architects, and AI and data practitioners (professional and graduate level).

### Duration
10-15 minutes

### Prerequisites
- Decision traces and why they are sensitive (Chapter 11)
- The graph security model and row-level security in graphs (earlier in Chapter 22)

### Activities

1. **Trace the decision** (4 min): Run the five scenarios. For each, name the attribute group or groups responsible for the outcome.
2. **Isolate one attribute** (6 min): From scenario 1, change one attribute at a time and record the outcome in a table. Identify which changes give REDACT, which give DENY, and why the two differ.
3. **Write a rule** (5 min): State one access rule for your own organization that role membership alone cannot express, and list the subject, resource, action, and environment attributes it would need.

### Assessment
- Given a scenario, identify the failed check and the attributes it compares.
- Explain when a policy should return a redacted placeholder and when it should return no result.
- Explain why an AI agent's access is bounded by the user who launched it, and why it may be narrower still.

## References

1. [Chapter 22: Security, Privacy, and Vector Search](../../chapters/22-security-vector-search/index.md) - the chapter sections this MicroSim illustrates: "Row-Level Security in Graphs", "Attribute-Based Access Control", and "Zero-Trust Graph Architecture".
2. [Annotated References for Chapter 22](../../chapters/22-security-vector-search/references.md) - the chapter's curated reading list.
3. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - the JavaScript library used to draw this diagram.
