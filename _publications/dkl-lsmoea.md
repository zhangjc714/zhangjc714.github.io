---
title:
  en: Knowledge-driven large-scale multi-objective evolutionary learning for interval prediction of key quality indicators in blast furnace ironmaking process
authors: [Jingchuan Zhang, Yaxue Liu, "Xianpeng Wang*"]
venue:
  en: Swarm and Evolutionary Computation
year: 2026
issue: "104: 102379"
url_external: https://doi.org/10.1016/j.swevo.2026.102379
code: https://github.com/zhangjc714/large-scale-PI-modeling
selected_order: 4
cover: /assets/images/publications/dkl-lsmoea.webp
cover_alt:
  en: "Fig. 3. ELM-based prediction interval model with k-fold cross-calibration"
  zh: "图 3：基于极限学习机和 k 折交叉校准的预测区间模型"
kind: journal
summary:
  en: "DKL-LSMOEA learns which variables matter and where to search to produce narrow prediction intervals for hot metal silicon content while maintaining high coverage."
  zh: "DKL-LSMOEA 从进化数据中学习变量重要性和搜索方向，在保持高覆盖率的同时缩窄铁水硅含量的预测区间。"
abstract:
  en: >-
    Accurate prediction interval (PI) modeling of key quality indicators in the blast furnace (BF)
    ironmaking process is crucial for maintaining its stable operations. Nevertheless, existing
    approaches often face challenges in accurately capturing highly nonlinear input–output relationships
    and sample-dependent heteroscedastic uncertainty commonly observed in industrial data, while
    suffering from severely degraded efficiency when the corresponding PI modeling task involves a
    large-scale search space. To address these challenges, this paper formulates the PI modeling task as
    a large-scale multi-objective optimization problem (MOP) that simultaneously maximizes PI coverage
    probability and minimizes interval width; and then proposes a dual knowledge learning-based
    large-scale multi-objective evolutionary algorithm (DKL-LSMOEA) to enable fast and robust PI
    modeling. In DKL-LSMOEA, high-quality datasets are first constructed by collecting and labeling the
    evolutionary process data, from which two complementary types of knowledge are learned, i.e.,
    structural importance knowledge and directional distribution knowledge. Based on this knowledge, a
    knowledge-driven reproduction operator is then developed to enhance search efficiency and convergence
    performance within a more compact search space. Extensive experimental results demonstrate that
    DKL-LSMOEA outperforms state-of-the-art algorithms on both benchmark large-scale MOPs and the
    real-world PI modeling task in BF ironmaking, achieving a more favorable trade-off between interval
    coverage and interval width and thus showing strong potential for practical industrial applications.
  zh: "准确构建高炉（BF）炼铁过程关键质量指标的预测区间（PI）模型，对维持高炉稳定运行至关重要。然而，现有方法往往难以准确刻画工业数据中常见的高度非线性输入输出关系，以及随样本变化的异方差不确定性。当预测区间建模涉及大规模搜索空间时，现有方法的效率也会显著下降。为此，本文将预测区间建模任务表述为一个大规模多目标优化问题（MOP），同时最大化预测区间覆盖概率并最小化区间宽度。进而提出一种基于双重知识学习的大规模多目标进化算法（DKL-LSMOEA），实现快速、稳健的预测区间建模。DKL-LSMOEA 首先收集并标注进化过程数据，构建高质量数据集，从中学习结构重要性知识和方向分布知识这两类互补知识。随后，基于所学知识设计知识驱动的繁殖算子，在更紧凑的搜索空间内提高搜索效率和收敛性能。大量实验结果表明，DKL-LSMOEA 在大规模多目标基准问题和实际高炉炼铁预测区间建模任务上均优于现有先进算法，在区间覆盖率和区间宽度之间取得了更好的平衡，具有良好的工业应用前景。"
contributions:
  - >-
    Considering the heteroscedastic nature of real BF data and the practical requirement for fast
    modeling in industrial environments, a large-scale multi-objective optimization model is established
    for PI modeling of key quality indicators. The proposed model simultaneously maximizes the PI
    coverage probability while minimizing the PI width, thereby explicitly capturing the trade-off
    between prediction reliability and informativeness.
  - >-
    To effectively address the resulting large-scale optimization problem, a knowledge-driven
    evolutionary algorithm named DKL-LSMOEA is developed. The algorithm first collects high-quality
    evolutionary samples and assigns supervision signals based on evolutionary outcomes. On this basis,
    two complementary types of knowledge are learned from evolutionary data, namely structural importance
    knowledge and directional distribution knowledge. These two types of knowledge are exploited to
    reduce the high-dimensional decision space and to guide offspring generation toward promising search
    directions, respectively, thereby significantly improving search efficiency and convergence behavior.
  - >-
    Extensive experimental studies demonstrate that the proposed DKL-LSMOEA is a competitive algorithm,
    which consistently outperforms state-of-the-art algorithms on benchmark large-scale MOPs as well as
    on the real-world PI modeling task, achieving a more effective balance between interval coverage and
    interval width, and thus exhibiting strong potential for practical industrial applications.
contributions_zh:
  - "考虑到实际高炉数据的异方差特性及工业环境对快速建模的需求，针对关键质量指标的预测区间建模建立了大规模多目标优化模型。该模型同时最大化预测区间覆盖概率并最小化区间宽度，明确刻画了预测可靠性与区间所提供信息量之间的权衡关系。"
  - "为高效求解上述大规模优化问题，提出一种知识驱动的进化算法 DKL-LSMOEA。该算法首先收集高质量进化样本，并根据进化结果为样本赋予监督信号。在此基础上，从进化数据中学习结构重要性知识和方向分布知识两类互补知识，分别用于降低高维决策空间的维度和引导子代沿有潜力的方向生成，从而显著提高搜索效率并改善收敛性能。"
  - "大量实验研究表明，DKL-LSMOEA 具有较强的竞争力。在大规模多目标基准问题和实际预测区间建模任务中，该算法均优于现有先进算法，能够更好地平衡区间覆盖率与区间宽度，展现出良好的工业应用潜力。"
---
