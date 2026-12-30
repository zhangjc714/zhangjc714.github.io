---
title:
  en: Dynamic dimensionality reduction and efficient convergence acceleration for evolutionary large-scale multiobjective optimization
authors: [Jingchuan Zhang, Yaxue Liu, "Xianpeng Wang*"]
venue:
  en: Expert Systems with Applications
year: 2027
issue: "334: 134982"
url_external: https://doi.org/10.1016/j.eswa.2026.134982
code: https://github.com/zhangjc714/LEAD
selected_order: 3
cover: /assets/images/publications/lead.webp
cover_alt:
  en: "Fig. 1. LEAD framework showing key variable analysis and evolutionary direction modeling"
  zh: "图 1：LEAD 框架中的关键变量分析与进化方向建模"
kind: journal
summary:
  en: "LEAD updates the set of key variables as the search evolves and matches each subproblem to a distribution of search directions in the reduced space."
  zh: "LEAD 随进化过程动态识别关键变量，并在降维空间中为不同子问题匹配搜索方向。"
abstract:
  en: >-
    Large-scale multiobjective optimization problems (MOPs) remain challenging due to the curse of
    dimensionality, where redundant or irrelevant decision variables mislead the search and hinder
    convergence. Existing decision space reduction methods often depend on predefined transformations or
    low-dimensional spaces learned from the current population, which makes it difficult to update
    variable selection across evolutionary stages while providing subproblem-specific convergence
    guidance within the reduced space. To address these limitations, this paper proposes a
    decomposition-based evolutionary algorithm termed LEAD (Learning from Evolutionary directions for
    convergence Acceleration and Dimensionality reduction). LEAD alternates evolution between the
    original and reduced spaces to form a closed loop of data collection, dynamic dimensionality
    reduction, and direction-guided search. Its key variable analysis (KVA) module uses random forest
    feature importance learned from samples pairing evolutionary directions with relative aggregation
    function variation to dynamically identify key variables. Its evolutionary direction modeling (EDM)
    module learns and matches direction distributions to different decomposition subproblems using a
    Gaussian mixture model, thereby guiding offspring generation in the reduced space. Across 54 LSMOP
    problems, LEAD obtains the best IGD and HV on 46 problems; it also achieves the highest mean HV on
    all five TREE problems. Ablation and variable analyses further support the effectiveness of KVA and
    EDM. These results indicate that LEAD provides effective dynamic decision space reduction and
    subproblem-specific convergence guidance for large-scale MOPs.
  zh: "受维数灾难的影响，大规模多目标优化问题（MOP）仍然难以求解，冗余或无关的决策变量会误导搜索并阻碍收敛。现有决策空间降维方法通常依赖预先设定的变换或从当前种群中学习到的低维空间，因而难以在不同进化阶段动态更新所选变量，同时在降维空间中为各子问题提供有针对性的收敛引导。为此，本文提出一种基于分解的进化算法 LEAD，通过学习进化方向加速收敛并实现降维。LEAD 在原始空间与降维空间之间交替进化，将数据采集、动态降维和方向引导搜索组成闭环。其关键变量分析（KVA）模块将进化方向与聚合函数相对变化量配对构成样本，利用随机森林从样本中学习特征重要性，动态识别关键变量。进化方向建模（EDM）模块利用高斯混合模型学习方向分布，并将其与分解得到的不同子问题相匹配，指导降维空间中的子代生成。在 54 个 LSMOP 测试问题中，LEAD 在 46 个问题上取得了最优的反向世代距离（IGD）和超体积（HV），并在全部 5 个 TREE 问题上取得了最高的平均 HV。消融实验和变量分析进一步验证了 KVA 和 EDM 的有效性。结果表明，LEAD 能够对大规模多目标优化问题的决策空间进行有效的动态降维，并针对不同子问题提供收敛引导。"
contributions:
  - >-
    A decomposition-based framework is proposed for large-scale MOPs. Unlike conventional reduction
    methods that treat the reduced space as relatively independent of the ongoing search, LEAD
    continuously adapts the reduced space using evolutionary data and alternates search between the
    original and reduced spaces, enabling dynamic coordination between global exploration and local
    exploitation.
  - >-
    A key variable analysis (KVA) module is designed. LEAD constructs labeled samples from direction
    vectors and the proposed relative aggregation function variation (RAFV) metric, and employs random
    forest (RF)-based feature importance to dynamically identify evolutionarily important variables.
  - >-
    An evolutionary direction modeling (EDM) module is developed. EDM models evolutionary direction (ED)
    vectors using a Gaussian mixture model (GMM) and associates its components with weight vectors
    through bipartite matching, thereby generating subproblem-aware convergence guidance in the reduced
    space.
  - >-
    Extensive experiments on benchmark and real-world large-scale MOPs demonstrate the competitiveness of
    LEAD against several state-of-the-art (SOTA) algorithms. Ablation and insight analyses further
    confirm that KVA enables meaningful dynamic variable selection, while EDM improves convergence
    efficiency.
contributions_zh:
  - "针对大规模多目标优化问题，提出一种基于分解的框架。传统降维方法通常将降维空间视为与当前搜索过程相对独立的空间。LEAD 利用进化数据持续调整降维空间，在原始空间和降维空间之间交替搜索，实现全局探索与局部开发的动态协调。"
  - "设计了关键变量分析（KVA）模块。LEAD 利用方向向量和所提出的聚合函数相对变化量（RAFV）指标构建带标签样本，并根据随机森林（RF）评估的特征重要性，动态识别对进化过程具有重要作用的变量。"
  - "设计了进化方向建模（EDM）模块。该模块采用高斯混合模型（GMM）对进化方向（ED）向量进行建模，通过二分图匹配将混合模型的各个分量与权重向量关联起来，从而在降维空间中为不同子问题提供针对性的收敛引导。"
  - "在大规模多目标基准问题和实际问题上开展了大量实验，结果表明 LEAD 与多种先进算法相比具有较强的竞争力。消融实验和深入分析进一步证实，KVA 能够有效地动态选择变量，EDM 则能够提高收敛效率。"
---
