---
title:
  en: Matrix-driven adaptive dual-space evolutionary algorithm for many-task optimization
authors: [Yaxue Liu, Jingchuan Zhang, "Xianpeng Wang*"]
venue:
  en: IEEE Congress on Evolutionary Computation (CEC)
year: 2025
issue: pp. 1–8
url_external: https://doi.org/10.1109/CEC65147.2025.11042958
cover: /assets/images/publications/matrix-driven-dual-space.webp
cover_alt:
  en: "Fig. 1. MaKAM framework for target and assisting tasks"
  zh: "图 1：MaKAM 中目标任务与辅助任务的协同优化框架"
kind: conference
summary:
  en: "MaKAM uses similarities in both objective and decision spaces to choose which tasks can help one another during evolutionary optimization."
  zh: "MaKAM 综合目标空间与决策空间中的任务相似性，为每个目标任务选择合适的辅助任务，减少负迁移。"
abstract:
  en: >-
    Evolutionary multi-task optimization is an emerging research topic in the field of evolutionary
    computation. It aims to achieve simultaneous optimization of different tasks by dynamically
    leveraging the synergies that exist between them. As the number of tasks being optimized
    simultaneously increases, the differences between the tasks can vary significantly, and their
    iterative trends may also diverge. These factors contribute to a higher likelihood of negative
    transfer during the knowledge transfer process. To address these challenges, this paper proposes a
    matrix-driven adaptive dual-space evolutionary optimization algorithm, referred to as MaKAM. The
    MaKAM algorithm aims to compute the similarity between tasks using dual measurement criteria from
    both the objective space and decision space, effectively avoiding negative transfer between tasks.
    For many-task single-objective optimization problems, comparative algorithms are evaluated using the
    CEC19MaTSO and WCCI20MaTSO test suites. For many-task multi-objective optimization problems,
    comparisons are made using the CEC19MaTMO and WCCI20MaTMO test suites. The results indicate that the
    overall performance of the proposed MaKAM algorithm significantly surpasses that of the compared
    algorithms in the literature.
  zh: "进化多任务优化是进化计算领域的新兴研究方向，旨在动态利用不同任务之间的协同作用，实现多个任务的同步优化。随着同时优化的任务数量增加，任务之间的差异程度可能有很大变化，各任务的迭代趋势也可能出现分化。这些因素增加了知识迁移过程中发生负迁移的可能性。为此，本文提出一种矩阵驱动的自适应双空间进化优化算法 MaKAM。该算法采用来自目标空间和决策空间的双重度量准则计算任务间的相似性，从而有效避免任务间的负迁移。针对大规模多任务单目标优化问题，采用 CEC19MaTSO 和 WCCI20MaTSO 测试集对各算法进行评价。针对大规模多任务多目标优化问题，采用 CEC19MaTMO 和 WCCI20MaTMO 测试集进行比较。结果表明，MaKAM 的整体性能显著优于文献中的对比算法。"
excerpt_from: introduction
contributions:
  - >-
    To address these issues, this paper proposes a matrix-driven adaptive dual-space evolutionary
    optimization algorithm aimed at optimizing the selection of auxiliary tasks in many-task
    environments. The algorithm utilizes Kullback-Leibler divergence (KLD) to compute the similarity
    between tasks in the objective space, while an adjustment matrix is calculated in the decision space,
    denoted as MaKAM.
  - >-
    First, the algorithm computes similarity scores between tasks in the objective space, which are used
    to assess the probability that source tasks can be selected as auxiliary tasks for the target task.
    Next, the algorithm adjusts these probabilities in the decision space to identify the best auxiliary
    task for the target task, thereby effectively mitigating negative transfer between tasks.
contributions_zh:
  - "针对上述问题，提出一种矩阵驱动的自适应双空间进化优化算法 MaKAM，旨在优化大规模多任务环境下辅助任务的选择。该算法在目标空间中利用 Kullback–Leibler 散度（KLD）计算任务之间的相似性，同时在决策空间中计算调整矩阵。"
  - "算法首先在目标空间中计算任务之间的相似度得分，据此评估各源任务被选为目标任务的辅助任务的概率。随后，在决策空间中调整这些概率，为目标任务确定最合适的辅助任务，从而有效缓解任务间的负迁移。"
---
