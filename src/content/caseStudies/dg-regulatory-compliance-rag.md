---
title: Dangerous Goods Checklist Automation & Compliance RAG
client: Nidral
clientUrl: https://nidral.com
business: Nidral, a dangerous-goods regulatory compliance company
role: AI/ML Consultant — AutomateThis
category: consulting
techStack:
  - RAG
  - LLM-as-judge
  - Retrieval
  - LLM hallucination
problem: >-
  Shipping dangerous goods means checking each package and its paperwork
  against IATA’s Dangerous Goods Checklist, a workflow that takes 30
  minutes or more. Regulatory questions are also spread across dense,
  jurisdiction-specific policy documents, and getting an answer wrong is a
  compliance failure.
approach: >-
  AutomateThis made this software for Nidral. You point Nidral’s app at
  your package and your documentation, and it automatically goes through
  IATA’s Dangerous Goods Checklist for a non-radioactive shipment and
  flags any issues.
outcome: >-
  A workflow that took 30 minutes or more now takes just minutes. For
  compliance questions, every answer is checked against its source material
  before a user sees it.
---

<figure class="video">
  <iframe src="https://www.youtube-nocookie.com/embed/BRpnGmolIrA" title="Nidral IATA checklist app" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
  <figcaption>Nidral’s IATA checklist app, made by AutomateThis.</figcaption>
</figure>

## Answering compliance questions

We also built Nidral a RAG framework that retrieves the specific regulations
and policy documents relevant to a compliance question, then generates an
answer grounded in that retrieved text. Every generated answer passes through
an LLM-as-judge layer that checks it against the source documents before it’s
returned. It’s the same verifiable-over-flashy approach as the
confidence-threshold routing in the document extraction case study, applied to
a domain where a confident-sounding wrong answer carries real regulatory risk.
