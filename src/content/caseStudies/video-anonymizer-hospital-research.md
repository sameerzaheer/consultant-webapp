---
title: Video Anonymizer for Hospital Research
client: UHN
clientUrl: https://www.uhn.ca
business: University Health Network, Toronto
role: AI/ML Consultant — AutomateThis
category: consulting
techStack:
  - Generative Adversarial Networks
  - Computer Vision
  - Model training
  - Model hosting
  - Video processing
problem: >-
  UHN had recorded video needed for a study, but
  couldn't get research ethics board approval to use it — patients and
  staff were identifiable on camera, and de-identifying footage by hand
  wasn't practical at the volume required. The research was stalled, not
  because the science was hard, but because the privacy problem hadn't
  been solved.
approach: >-
  Built a video anonymization tool that separates features of a face between identity features and movement features. The former are anonymized, but the latter are modeled with optical flow and splines and preserved in the anonymized videos so the videos still convey similar clinical information. Anonymization by burring or face swapping isn't difficult; the hard part was ensuring the anonymized videos showed the *exact same* movements (all the way down to facial twitches and blinks) while not conveying any Personally Indentifiable Information (PII).
outcome: >-
  The anonymized footage cleared ethics review, unblocking research that
  had been stuck waiting on a privacy solution rather than on the
  underlying science.
---
