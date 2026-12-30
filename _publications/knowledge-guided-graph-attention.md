---
title:
  en: Knowledge-guided heterogeneous graph attention network for yield strength prediction of cold-rolled strip steel in continuous annealing production lines
authors: ["Weizhi Zhang†", "Yiteng Li†", Jianfei Pan, Xuexin Sun, "Xinran Wang*", "Jingchuan Zhang*", Xianpeng Wang]
venue:
  en: steel research international
year: 2026
online_first: true
url_external: https://doi.org/10.1002/srin.70863
code: https://github.com/WeizhiZhang051029/GAD-Net
cover: /assets/images/publications/knowledge-guided-graph-attention.webp
cover_alt:
  en: "Fig. 7. Overall framework of GAD-Net"
  zh: "图 7：GAD-Net 整体框架"
kind: journal
summary:
  en: "GAD-Net combines metallurgical knowledge with graph attention to predict strip yield strength, giving extra weight to scarce samples near the edges of the strength range."
  zh: "GAD-Net 将冶金机理融入异构图注意力网络，重点学习屈服强度分布两端的稀缺样本，预测冷轧带钢屈服强度。"
abstract:
  en: >-
    In continuous annealing production lines (CAPL), yield strength is a key indicator for assessing the
    final mechanical property of cold-rolled strip steel. However, traditional yield strength prediction
    methods often struggle to capture complex nonlinear coupling relationships among process variables,
    while data scarcity and nonuniform target-space coverage further restrict model reliability in CAPL.
    To address these issues, this paper proposes GAD-Net, a knowledge-guided heterogeneous graph
    attention (HGA) network for yield strength prediction, in which mechanistic priors are embedded into
    adaptive graph learning (GL) and heterogeneous relation modeling, while a dynamic sample weighting
    (DSW) mechanism is introduced to enhance learning from difficult and sparsely represented
    boundary-region samples. By organizing process variables as heterogeneous nodes within a unified
    graph framework, the proposed method explicitly models relation-specific interactions and hidden
    cross-domain dependencies among multiple variable types. This design enables more effective
    aggregation of complementary information, thereby strengthening feature representation and improving
    yield strength prediction under complex conditions. Experimental results indicate that GAD-Net
    effectively captures nonlinear coupling relationships among variables and improves yield strength
    prediction performance than baseline methods. Data-efficiency experiments further demonstrate the
    effectiveness of the proposed method under data scarcity.
  zh: "在连续退火生产线（CAPL）中，屈服强度是评价冷轧带钢最终力学性能的关键指标。然而，传统的屈服强度预测方法往往难以捕捉过程变量之间复杂的非线性耦合关系。数据稀缺以及样本对目标空间的覆盖不均，进一步限制了模型在连续退火生产线上的可靠性。为此，本文提出一种用于屈服强度预测的知识引导异构图注意力（HGA）网络 GAD-Net。该网络将机理先验融入自适应图学习（GL）和异构关系建模，并引入动态样本加权（DSW）机制，加强对难以预测且分布稀疏的边界区域样本的学习。所提方法在统一的图框架下将过程变量组织为异构节点，显式刻画不同关系类型下的交互作用，以及多类变量之间隐含的跨域依赖关系。该设计能够更有效地聚合互补信息，增强特征表示能力，改善复杂工况下的屈服强度预测效果。实验结果表明，GAD-Net 能够有效捕捉变量间的非线性耦合关系，屈服强度预测性能优于基准方法。数据利用效率实验进一步验证了该方法在数据稀缺条件下的有效性。"
contributions:
  - >-
    A knowledge-guided heterogeneous graph representation is developed for CAPL yield strength
    prediction. Operating, procedure, conditional, and composition variables are organized as
    heterogeneous nodes to characterize complex cross-domain dependencies among process variables.
  - >-
    A prior-constrained adaptive GL strategy is proposed to learn relation-aware variable
    topology. It integrates data-driven affinities, metallurgical prior edges, and heterogeneous relation
    channels, enabling topology refinement while maintaining consistency with mechanistic constraints.
  - >-
    A DSW mechanism is introduced to improve learning under data scarcity and
    nonuniform target-space coverage. It increases the contribution of boundary-region samples and
    adaptively emphasizes those with larger prediction errors.
contributions_zh:
  - "针对连续退火生产线的屈服强度预测，提出一种知识引导的异构图表示方法。将操作变量、工序变量、工况变量和成分变量组织为异构节点，刻画过程变量之间复杂的跨域依赖关系。"
  - "提出一种先验约束下的自适应图学习（GL）策略，学习能够区分不同关系类型的变量拓扑结构。该策略融合从数据中学习的亲和度、基于冶金先验构建的边和异构关系通道，在满足机理约束的同时优化拓扑结构。"
  - "引入动态样本加权（DSW）机制，改善数据稀缺、目标空间覆盖不均时的学习效果。该机制提高边界区域样本对模型学习的贡献，并自适应地增加其中预测误差较大样本的权重。"
---
