---
layout: industry
section: industry
project: xinyu
lang: en
intro: >-
  How much extra coke would a small gain in furnace stability require? At Xinyu Iron & Steel, I developed an optimization tool that lets operators compare the predicted effects of different furnace settings before making an adjustment.
case_title: Two settings for the same furnace
case_text: |
  In an offline test, the highest predicted stability score was **89.13**, at a coke rate of 302 kg per tonne of iron. A second setting scored **89.03** at 292 kg per tonne.

  The two orange points show the choice facing an operator. Accepting a difference of 0.10 points in the predicted score would save an estimated **10 kg of coke per tonne of iron**.
caption: Predicted outcomes for 28 operating settings, 3 September 2023.
---

## Choosing operating settings

I used LSTM networks to forecast key process indicators from time-aligned production records. I also developed an NSGA-II optimization module to search over settings such as blast temperature, oxygen flow and furnace top pressure.

The 28 settings form a Pareto front. For any point on the curve, lowering coke consumption means accepting a lower predicted stability score. At Xinyu, I designed the operator interface and deployed the model used to assess stability.

## When furnace conditions change

During a disturbance, restoring stability takes priority. In a separate test on records from Xinyu’s No. 9 furnace, we held the raw material conditions fixed and evaluated alternative settings for 8 September 2023. We also compared the recommendations with past operating records for similar materials and production targets.

| Indicator | Before | Predicted | Change |
|:---|---:|---:|---:|
| Stability score | 85.07 | 88.91 | +4.51% |
| Productivity (t/m³/day) | 2.7452 | 2.8072 | +2.26% |
