---
title:
  en: A two-stage multiobjective evolutionary ensemble learning for silicon prediction in blast furnace
authors: ["Qiang Li†", "Jingchuan Zhang†", Wenhao Wang, "Xianpeng Wang*"]
venue:
  en: Complex & Intelligent Systems
year: 2024
issue: "10: 1639–1660"
url_external: https://doi.org/10.1007/s40747-023-01199-w
cover: /assets/images/publications/two-stage-ensemble-learning.webp
cover_alt:
  en: "Fig. 4. Schematic of the CDE-Stacking ensemble method"
  zh: "图 4：CDE-Stacking 集成方法示意图"
kind: journal
summary:
  en: "The two-stage method first learns accurate, compact support vector regressors and then combines a diverse subset to predict silicon content in molten iron."
  zh: "该方法先训练兼顾精度与复杂度的支持向量回归模型，再筛选并集成具有差异性的基学习器，预测铁水硅含量。"
abstract:
  en: >-
    Silicon content of molten iron is an important indicator in the blast furnace ironmaking process.
    Accurate prediction of silicon content is very important for monitoring the operating condition of
    the blast furnace and the quality of the molten iron. However, accurate and effective online
    prediction of silicon content is a challenging task due to the complex and high-dimensional nonlinear
    relationship between silicon content and process variables. Therefore, a two-stage multiobjective
    evolutionary ensemble learning algorithm is proposed to achieve a high-accuracy and low-complexity
    prediction model using support vector machine (SVR) as the base learner. In the first stage, a
    non-dominated sorting differential evolution algorithm with dynamic resource allocation (DRA-NSDE) is
    proposed to generate a set of non-dominated solutions (SVRs) with the objectives of accuracy and
    complexity. In the second stage, a stacking method based on clustering and differential evolution
    (CDE-Stacking) is proposed to select base learners with better diversity and construct the ensemble
    model. The effectiveness of the proposed DRA-NSDE and CDE-Stacking strategies is verified through a
    series of numerical experiments. The experimental results show that the proposed algorithm
    outperforms the rival methods on both the UCI benchmark data set and the actual blast furnace data
    set. In addition, the analysis of model complexity shows that the proposed model can achieve higher
    prediction accuracy with relatively low model complexity, which indicates that the algorithm is very
    suitable for the online prediction of silicon content in actual blast furnace ironmaking process.
  zh: "铁水硅含量是高炉炼铁过程中的一项重要指标。准确预测硅含量对于监测高炉运行状况和铁水质量十分重要。然而，硅含量与过程变量之间存在复杂的高维非线性关系，实现准确、有效的硅含量在线预测仍面临挑战。为此，本文提出一种两阶段多目标进化集成学习算法，以支持向量回归（SVR）为基学习器，构建高精度、低复杂度的预测模型。第一阶段提出带有动态资源分配机制的非支配排序差分进化算法（DRA-NSDE），以预测精度和模型复杂度为优化目标，生成一组非支配解（SVR 模型）。第二阶段提出一种基于聚类与差分进化的堆叠集成方法（CDE-Stacking），选择多样性更好的基学习器并构建集成模型。通过一系列数值实验验证了 DRA-NSDE 和 CDE-Stacking 策略的有效性。实验结果表明，所提算法在 UCI 基准数据集和实际高炉数据集上均优于对比方法。此外，模型复杂度分析表明，所提模型能够以较低的复杂度取得较高的预测精度，说明该算法非常适合实际高炉炼铁过程中的硅含量在线预测。"
contributions:
  - >-
    Unlike traditional methods that only take the prediction accuracy of SVR as the optimization
    objective, the proposed method optimizes the accuracy and complexity of SVR at the same time, and a
    prediction model with high accuracy and low model complexity can be obtained.
  - >-
    In the first stage, a non-dominated sorting differential evolution with dynamic resource allocation
    (DRA-NSDE) is proposed to achieve the balance between local and global search through dynamic
    resource allocation, which results in a series of base learners with high accuracy and diversity.
  - >-
    In the second stage, a stacking ensemble method based on clustering and differential evolution
    (CDE-Stacking) is proposed to select and ensemble the base learners, in which the K-Means clustering
    is utilized to ensure the diversity of base learners, and the single-objective DE is used to optimize
    the ensemble weights of selected base learners.
contributions_zh:
  - "传统方法仅以 SVR 的预测精度为优化目标。所提方法同时优化 SVR 的预测精度与复杂度，能够获得高精度、低复杂度的预测模型。"
  - "第一阶段提出带有动态资源分配机制的非支配排序差分进化算法（DRA-NSDE），通过动态分配资源平衡局部搜索与全局搜索，从而得到一组精度高、多样性好的基学习器。"
  - "第二阶段提出一种基于聚类与差分进化的堆叠集成方法（CDE-Stacking），用于选择和集成基学习器。其中，采用 K 均值聚类保证基学习器的多样性，并利用单目标差分进化算法优化所选基学习器的集成权重。"
---
