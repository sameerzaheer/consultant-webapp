---
title: Geospatial Wind-Siting ML System
client: TransAlta
clientUrl: https://transalta.com/newsroom/transalta-announces-the-acquisition-of-two-fully-contracted-gas-assets-in-colorado-and-concurrent-350-million-bought-deal-offering-of-common-shares
role: Forward Deployed Engineer — Palantir
category: foundry
platform: Palantir Foundry
techStack:
  - PySpark
  - Random Forest
  - Spatial cross-validation
  - NREL & meteorological data
  - LLM rationale generation
problem: >-
  Screening candidate sites for wind energy projects meant pulling
  together meteorological, grid, and terrain data by hand and running it
  through manual analysis — roughly a month of analyst time per round of
  site selection, with the reasoning behind each recommendation living in
  someone's head or a slide deck rather than the system itself.
approach: >-
  Built PySpark pipelines over NREL, meteorological, and grid data to
  screen and rank candidate sites automatically, validated with spatial
  cross-validation to avoid the geographic leakage that makes standard
  cross-validation misleading for siting problems. Random Forest was
  chosen deliberately over a deep learning approach — the client needed to
  be able to interrogate why a site scored the way it did, not just trust
  a number, and a Random Forest's feature importances support that in a
  way a black-box model doesn't. An LLM-generated rationale layer then
  turns the model's output into a readable explanation for each
  recommendation.
outcome: >-
  Site screening fell from roughly a month to about an hour. Engineers could see which factors drove each site’s ranking.
---

The work led to [US patent 12,625,901](https://patents.google.com/patent/US12625901B2/en) (published as US 20240394296).
