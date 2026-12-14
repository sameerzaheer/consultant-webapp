---
title: Wake-up phrase detection for in-car voice assistants
client: PSA, Mercedes-Benz, Hyundai and Kia
role: Software Developer — SoundHound
category: soundhound
techStack:
  - Keyword spotting
  - PyTorch
  - Python
  - C++
  - Docker
  - Kubernetes
problem: >-
  An in-car voice assistant needs to recognise its wake-up phrase without
  responding to ordinary conversation. The detector runs continuously,
  so it has to use very little processing power and memory. SoundHound
  needed a faster way to train and deploy a model for each new phrase.
approach: >-
  Sameer built a pipeline that prepared audio, trained neural networks and
  deployed the resulting models. Synthetic and augmented audio expanded
  the training data. Automated tests compared model settings, and Sameer
  optimised the C++ code that ran each detector on the device.
outcome: >-
  The pipeline delivered 120+ wake-up phrase models. Automating training
  and generating audio cut development time by two months. Tuning the
  models reduced error rates by 30%, and the C++ improvements cut CPU
  and memory use by 40%.
closer: >-
  Ever said “Hey Mercedes” to your car? Sameer and Alexander built the
  model that was listening.
---
