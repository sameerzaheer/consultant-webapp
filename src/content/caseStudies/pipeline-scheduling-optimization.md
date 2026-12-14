---
title: Pipeline-Scheduling Optimization
client: Pembina
business: Pembina Pipeline Corporation
role: Forward Deployed Engineer — Palantir
category: foundry
platform: Palantir Foundry
techStack:
  - Digital Twin
  - Physics simulation
  - State estimation
  - OR-Tools
  - Optimization
problem: >-
  Pembina’s operators coordinated transfers across 10+ pipelines and
  100+ tanks. Each transfer freed up space in one tank and used it in
  another. With so many possible schedules, checking tank capacity and
  comparing energy use by hand was impractical.
approach: >-
  We built a simulation of the entire pipeline network to automate
  schedule optimization. It tracked tank levels as transfers started
  and stopped, comparing schedules based on power use and commodity
  value. Operators could adjust a proposed transfer and see how the
  change affected other tanks before committing to a plan.
outcome: >-
  Operators spent roughly 67% less time on scheduling, and pipeline
  energy use fell by about 50%.
---

<figure class="pipeline-capacity">
  <video hidden loop muted playsinline preload="none" width="840" height="540" poster="/art/pipeline-original.webp" src="/art/pipeline-optimization.mp4" aria-label="Moving outflow four hours earlier reduces projected tank use from 124% to 92%. Twelve other schedules pile up, then align under Automate optimization for 10+ pipelines and 100+ tanks."></video>
  <picture>
    <source media="(max-width: 520px)" srcset="/art/pipeline-capacity-small.svg" width="326" height="340">
    <img src="/art/pipeline-capacity.svg" width="550" height="354" alt="Illustrative schedule for one tank. Inflow runs from 06:00 to 14:00. Starting outflow at 10:00 instead of 14:00 reduces the projected peak from 124% to 92% of capacity.">
  </picture>
  <div class="schedule-controls" hidden>
    <button type="button" aria-label="Play animation">▶</button>
    <span>0:00</span>
    <input type="range" min="0" max="15.5" step="0.01" value="0" aria-label="Animation time in seconds">
    <span>0:15.5</span>
  </div>
  <figcaption>In this example, starting the transfer four hours earlier brings peak storage needs from 124% to 92% of tank capacity. The system checks that the receiving tank has room, too.</figcaption>
</figure>

<script type="module" src="/pipeline-player.js"></script>
