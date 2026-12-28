---
layout: industry
section: industry
project: pangang
lang: en
intro: >-
  A change in the raw materials entering a blast furnace can take hours to show up in the molten iron. At Pangang, I built a monitoring system that accounts for these delays and gives operators a single score for furnace stability.
case_title: A drop in productivity at Xichang
case_text: |
  In March 2023, productivity fell sharply at Xichang’s No. 2 blast furnace. The stability score fell with it. Both recovered in April, although the score began to recover sooner.

  To evaluate the system, we compared its daily ratings with the plant’s classification based on iron output per unit of furnace volume. The two agreed on **258 of 271 days (95.2%)**.
caption: Weekly averages at Xichang No. 2, January–September 2023.
---

## How the three models contributed

I aligned the measurements by process delay so that the models could relate operating conditions to their later effects. Each model then estimated stability from a different view of the same production data.

| Model | How it assessed stability |
|:---|:---|
| Operating ranges | Scored individual measurements against ranges associated with four grades of furnace operation, giving more weight to informative variables. |
| Process groups | Used principal component analysis to summarize related measurements, such as temperatures across the furnace, before combining the group scores. |
| Direct prediction | Used gradient-boosted trees to learn the relationship between the full set of measurements and furnace stability. |

I used differential evolution to fit the three weights in the final score. This let the system combine the operating ranges familiar to plant staff with relationships learned from production records.

## Deployment at Pangang

The project covered Panzhihua No. 1 and Xichang No. 2. I designed the operator interface, deployed and maintained the monitoring software, and wrote the operating and maintenance manuals.
