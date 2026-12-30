---
title:
  en: Multi-objective transient optimization for intelligent quality fluctuation control in continuous annealing production line
authors: [Yaxue Liu, Jingchuan Zhang, "Xianpeng Wang*", "Erchao Li*"]
venue:
  en: Expert Systems with Applications
year: 2026
issue: "323: 132465"
url_external: https://doi.org/10.1016/j.eswa.2026.132465
cover: /assets/images/publications/continuous-annealing-transient-optimization.webp
cover_alt:
  en: "Fig. 2. Transient optimization of strip hardness in the continuous annealing production line"
  zh: "图 2：连续退火产线带钢硬度的暂态优化框架"
kind: journal
summary:
  en: "CMOTO plans how to adjust multiple annealing parameters over time to restore strip hardness while balancing recovery speed, smoothness and cost."
  zh: "CMOTO 联合规划多个退火参数的调整轨迹，兼顾带钢硬度恢复速度、调整平稳性和操作成本。"
abstract:
  en: >-
    Continuous annealing production line (CAPL) is a key process for producing high-quality steel strip
    in the iron and steel industry. When dealing with product quality fluctuations caused by
    disturbances, achieving rapid and stable quality recovery poses a core challenge. Traditional
    operational optimization methods can only provide static target setpoints, lacking the capability to
    provide the dynamic adjustment trajectories of process parameters. To address this issue, a transient
    optimization model is firstly constructed to simultaneously minimize recovery time, trajectory
    smoothness for parameter adjustment, and operating costs. Next, to achieve synchronized optimization
    of collaborative operations among multiple variables, matrix encoding is employed to represent the
    complete adjustment strategy as a solution, enabling the search for the optimal path from the current
    state to the target state within the solution space. Finally, a constrained multi-objective transient
    optimization (CMOTO) algorithm is proposed to directly optimize the complete transient adjustment
    process. The algorithm first designs a population clustering method based on Riemannian manifolds to
    accurately identify the structural differences between different optimization path patterns.
    Subsequently, based on this clustering structure, two co-evolution strategies are developed for the
    exploration and exploitation of different adjustment patterns. Experimental results demonstrate that
    the proposed CMOTO can generate a diverse range of dynamic adjustment strategies. Under the identical
    disturbances, the generated strategies can restore the steel strip quality to the target range more
    quickly and smoothly with fewer adjustment steps and lower operating fluctuations, significantly
    reducing quality losses. This provides a directly executable optimization decision-making framework
    for dynamic industrial processes.
  zh: "连续退火生产线（CAPL）是钢铁工业生产高品质带钢的关键环节。扰动引起产品质量波动时，如何使产品质量快速、平稳地恢复是一个核心难题。传统操作优化方法只能给出静态目标设定值，难以提供工艺参数的动态调整轨迹。针对这一问题，本文首先构建暂态优化模型，同时最小化恢复时间、参数调整轨迹的平滑性指标和操作成本。随后，为同步优化多个变量的协同操作，采用矩阵编码将完整的调整策略表示为一个解，从而在解空间中搜索从当前状态到目标状态的最优路径。最后，提出一种约束多目标暂态优化（CMOTO）算法，直接优化整个暂态调整过程。该算法首先设计了基于黎曼流形的种群聚类方法，以准确识别不同优化路径模式之间的结构差异。随后，基于聚类结构设计两种协同进化策略，用于探索和开发不同的调整模式。实验结果表明，CMOTO 能够生成多样化的动态调整策略。在相同扰动下，这些策略能以更少的调整步数和更小的操作波动，使带钢质量更快、更平稳地恢复到目标范围，显著减少质量损失。该研究为动态工业过程提供了一种可直接执行的优化决策框架。"
contributions:
  - >-
    To address the core control challenge of rapid and stable recovery in CAPL after environmental
    disturbances, a multi-objective optimization model for transient optimization has been established.
    This model simultaneously minimizes recovery time, trajectory smoothness, and total operational
    costs, depicting the inherent conflicts among multiple key indicators in actual production.
  - >-
    To efficiently characterize the multivariable control sequence for the entire transient processes, a
    novel matrix encoding and representation method has been proposed that aligns with the
    spatio-temporal characteristics of industrial processes. In this method, the rows of the matrix
    correspond to the time series trajectories of individual control variables, while the columns
    represent the collaborative adjustment amounts of multiple variables at the same moment.
  - >-
    The CMOTO algorithm has been designed. The key aspect of this algorithm is the introduction of a
    matrix clustering method based on Riemannian manifolds, which can achieve more precise and stable
    clustering by leveraging the geometric relationships of solution matrices in the manifold space. This
    explicitly identifies different potential optimization path patterns. Based on this, two crossover
    operators are designed to achieve fine exploration within clusters and integration of advantages
    between clusters, effectively balancing global exploitation and local exploration.
contributions_zh:
  - "针对连续退火生产线受到环境扰动后如何快速、平稳恢复这一核心控制难题，建立了多目标暂态优化模型。该模型同时最小化恢复时间、轨迹平滑性指标和总操作成本，刻画了实际生产中多项关键指标之间的内在冲突。"
  - "为高效表征整个暂态过程中的多变量控制序列，提出一种符合工业过程时空特性的新型矩阵编码与表示方法。矩阵的每一行对应一个控制变量随时间变化的轨迹，每一列表示同一时刻多个变量的协同调整量。"
  - "设计了 CMOTO 算法。其关键在于引入基于黎曼流形的矩阵聚类方法，利用解矩阵在流形空间中的几何关系，提高聚类的准确性与稳定性，从而明确识别不同的潜在优化路径模式。在此基础上，设计了两种交叉算子，用于在簇内进行精细探索并整合不同簇的优势，有效平衡了全局开发与局部探索。"
---
