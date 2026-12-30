---
title:
  zh: 基于迹距离划分决策树的高炉故障诊断方法
  en: Blast furnace fault diagnosis method based on trace distance partitioning decision tree
authors: [刘亚雪, 张敬川, "王显鹏*"]
authors_en: [Yaxue Liu, Jingchuan Zhang, "Xianpeng Wang*"]
venue:
  zh: 控制与决策
  en: Control and Decision
year: 2025
issue: "40(5): 1533–1540"
url_external: https://doi.org/10.13195/j.kzyjc.2024.0843
cover: /assets/images/publications/trace-distance-decision-tree.webp
cover_alt:
  en: "Fig. 1. Blast furnace fault diagnosis with a trace distance partitioning decision tree"
  zh: "图 1：基于迹距离划分决策树的高炉故障诊断示意图"
kind: journal
summary:
  en: "TraceTree uses trace distance to select decision tree splits and identify the process variables that best distinguish blast furnace faults."
  zh: "TraceTree 用迹距离选择决策树的分裂节点，找出最能区分高炉正常与故障状态的过程参数。"
abstract:
  en: >-
    With the development of industrial automation and intelligence, the decision tree model has been
    widely applied in the field of blast furnace (BF) fault diagnosis. However, for the ironmaking
    process there are high dimension, nonlinear and Strong Coupling, the construction of the traditional
    decision tree model is easy to fall into the local optimal solution, with low efficiency and high
    complexity. To tackle the above issues, this paper firstly introduces the trace distance function and
    proves that any local optimal solution is also a global optimal solution in the trace distance
    function. It then proposes a decision tree model based on trace distance partitioning for the node
    splitting process in decision trees, referred to as TraceTree. On the one hand, this model evaluates
    the division effect of a node more quickly and reduces the complexity of the decision tree model
    effectively. On the other hand, it can identify the features that contribute the most to fault
    diagnosis and obtain higher diagnosis accuracy. Finally, the comparison with other improved models
    shows that the model can achieve optimal diagnosis of BF faults with less training time, and monitor
    and diagnose the BF conditions in a timely manner.
  zh: "随着工业自动化和智能化的发展，决策树模型在高炉故障诊断领域得到了广泛应用，但对于炼铁过程中存在高维度、非线性和强耦合的特点，传统决策树模型的构建容易陷入局部最优解，效率较低且复杂度较高。针对这些问题，首先引入迹距离函数，并证明在迹距离函数中任何局部最优解也是全局最优解的性质；接着针对决策树的节点分裂过程，提出一种基于迹距离划分的决策树模型，记作TraceTree。此模型一方面更快速地评价一个节点的划分效果，有效降低决策树模型的复杂度；另一方面能识别出对故障诊断最有贡献的特征参数并获得更高的诊断精度。最后，与其他改进模型的对比实验结果表明，该模型在更短的训练时间内能取得最优的高炉故障诊断效果，及时地对高炉炉况进行监测与诊断。"
excerpt_from: introduction
contributions_lang: zh-CN
contributions:
  - "针对以上这些特性，本文首先引入迹距离函数，并证明了在迹距离函数中任何局部最优解也是全局最优解的性质，接着针对决策树的节点分裂过程，提出了一种基于迹距离划分的决策树模型TraceTree，并应用于高炉诊断模型中。"
---
