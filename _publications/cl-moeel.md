---
title:
  en: Silicon content prediction in blast furnace ironmaking process based on closed-loop multiobjective evolutionary ensemble learning
authors: [Jingchuan Zhang, Guodong Zhao, "Xianpeng Wang*"]
venue:
  en: IEEE Transactions on Instrumentation and Measurement
year: 2025
issue: "74: 2516715"
url_external: https://doi.org/10.1109/TIM.2025.3551036
code: https://github.com/zhangjc714/CL-MOEEL
selected_order: 2
cover: /assets/images/publications/cl-moeel.webp
cover_alt:
  en: "Fig. 3. Closed-loop multiobjective evolutionary ensemble learning for silicon prediction"
  zh: "图 3：用于硅含量预测的闭环多目标进化集成学习框架"
kind: journal
summary:
  en: "CL-MOEEL feeds ensemble predictions back into training to jointly optimize the individual models and how they combine to predict silicon content in molten iron."
  zh: "CL-MOEEL 将集成结果反馈给基学习器，在预测高炉铁水硅含量时同步优化基学习器参数和集成结构。"
abstract:
  en: >-
    Silicon content prediction of hot metal is crucial for the stable and efficient operation of blast
    furnace (BF) ironmaking. As an emerging and promising data-driven modeling method, multiobjective
    evolutionary ensemble learning (MOEEL) has been successfully applied to silicon content prediction
    task. However, most existing MOEEL algorithms use an open-loop framework with two independent stages,
    that is, base learner training and ensemble, which lacks information exchange between the two stages
    and limits their prediction performance. To address this issue, this article proposes a closed-loop
    MOEEL (CL-MOEEL) algorithm. In CL-MOEEL, multikernel support vector regression (MKSVR) is used as the
    base learner, and the ensemble model (EM) is directly encoded as a solution in the population based
    on a variable-length encoding scheme. In this way, CL-MOEEL can simultaneously optimize EM structure
    and base learner parameters, and utilize the ensemble results as feedback information to guide the
    training process of the base learners. In addition, a knowledge-guided selection (KGS) method and two
    novel variable-length crossover operators are proposed to generate promising offspring solutions.
    Experimental results on both benchmark and practical industrial datasets show that the proposed
    method outperforms other powerful prediction methods. In the task of silicon content prediction,
    CL-MOEEL achieves a root mean square error (RMSE) of 0.083, an R² of 0.74, and a hit rate (HR) of
    80.71%. Furthermore, the analysis of its complexity and feasibility highlights its strong potential
    for application in practical industrial processes.
  zh: "准确预测铁水硅含量对高炉（BF）炼铁过程的稳定、高效运行至关重要。多目标进化集成学习（MOEEL）是一种具有应用前景的新兴数据驱动建模方法，已成功应用于硅含量预测。然而，现有 MOEEL 算法大多采用开环框架，将基学习器的训练与集成分为两个相互独立的阶段。两个阶段之间缺少信息交互，限制了模型的预测性能。为此，本文提出一种闭环多目标进化集成学习（CL-MOEEL）算法。该算法以多核支持向量回归（MKSVR）为基学习器，采用变长编码方案，将集成模型（EM）直接编码为种群中的一个解。由此，CL-MOEEL 能够同时优化集成模型结构与基学习器参数，并将集成结果作为反馈信息，指导基学习器的训练。此外，本文提出一种知识引导的选择（KGS）方法和两种新的变长交叉算子，用于生成有潜力的子代解。在基准数据集和实际工业数据集上的实验结果表明，所提方法优于其他高性能预测方法。在硅含量预测任务中，CL-MOEEL 的均方根误差（RMSE）为 0.083，决定系数 R² 为 0.74，命中率（HR）为 80.71%。进一步的复杂度和可行性分析表明，该算法在实际工业过程中具有良好的应用前景。"
contributions:
  - >-
    A novel CL-MOEEL framework is proposed to realize the information exchange between the training and
    ensemble of base learners. Specifically, an EM is directly encoded as a solution in the population,
    so that the ensemble results can be utilized as feedback information to guide the training process of
    the base learners.
  - >-
    A well-designed variable-length encoding scheme is proposed to achieve simultaneous optimization of
    both EM structure and base learner parameters. In addition, a novel diversity metric is introduced to
    offer independent, accurate, and efficient evaluation of the EM.
  - >-
    A knowledge-guided selection (KGS) method is proposed, which uses K-means clustering and an average
    rank-based approach to extract knowledge and then utilizes this knowledge to select promising
    parents. Based on the parents selected by KGS, two novel crossover operators, namely inside-cluster
    crossover and outside-cluster crossover, are applied to generate promising offspring solutions.
  - >-
    Both benchmark and practical industrial datasets are used to validate the effectiveness and
    superiority of the proposed CL-MOEEL algorithm in constructing the prediction model. Additionally,
    the complexity and feasibility of applying CL-MOEEL in practical industrial applications are
    discussed in detail.
contributions_zh:
  - "提出一种新的 CL-MOEEL 框架，实现基学习器训练与集成两个阶段之间的信息交互。具体而言，将集成模型直接编码为种群中的一个解，使集成结果能够作为反馈信息指导基学习器的训练。"
  - "设计了一种变长编码方案，实现集成模型结构与基学习器参数的同步优化。此外，引入一种新的多样性度量指标，用于独立、准确且高效地评价集成模型。"
  - "提出一种知识引导的选择（KGS）方法，利用 K 均值聚类和基于平均排名的方法提取知识，进而利用这些知识选择有潜力的父代个体。在 KGS 选出的父代个体基础上，采用簇内交叉和簇外交叉两种新算子生成有潜力的子代解。"
  - "利用基准数据集和实际工业数据集，验证了 CL-MOEEL 算法在构建预测模型方面的有效性与优越性，并详细讨论了该算法在实际工业应用中的复杂度与可行性。"
---
