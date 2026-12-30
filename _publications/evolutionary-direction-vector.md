---
title:
  en: Accelerating the decomposition-based multiobjective evolutionary algorithm via evolutionary direction vector
authors: [Jingchuan Zhang, Yaxue Liu, Zhiming Dong, "Xianpeng Wang*"]
venue:
  en: 6th International Conference on Data-driven Optimization of Complex Systems (DOCS)
year: 2024
issue: pp. 678–684
url_external: https://doi.org/10.1109/DOCS63458.2024.10704289
note: best_student_paper
cover: /assets/images/publications/evolutionary-direction-vector.webp
cover_alt:
  en: "Fig. 1. IGD convergence curves for MOEA/D and MOEA/D-EDV"
  zh: "图 1：MOEA/D 与 MOEA/D-EDV 的 IGD 收敛曲线"
kind: conference
summary:
  en: "MOEA/D-EDV tracks which changes to a solution improve its objectives and uses momentum to update the search direction across generations."
  zh: "MOEA/D-EDV 从目标值改善的解对中提取进化方向，利用动量逐代更新方向向量，加快算法收敛。"
abstract:
  en: >-
    In the process of multi-objective optimization, a large amount of data is generated, which contains
    the problem-related information. Learning knowledge from this data and applying it to the
    evolutionary process can improve the quality of the offspring solutions. Most existing knowledge
    learning methods suffer from high algorithm complexity, and there are still few methods designed
    specifically for the decomposition-based MOEAs. This paper proposes an evolutionary direction vector
    (EDV)-guided multiobjective evolutionary algorithm based on decomposition (MOEA/D-EDV). It collects
    the high-quality evolutionary process data based on the solution’s performance in the objective space
    and their movement directions in the decision space. It then extracts the problem-related knowledge
    using an efficient learning method to accelerate the evolutionary process. Experimental results on 30
    benchmark problems demonstrate that the EDV-guided evolution can significantly accelerate the
    evolutionary process, and the overall performance of the proposed MOEA/D-EDV is significantly better
    than the comparative algorithms in the literature.
  zh: "多目标优化过程中会产生大量数据，其中蕴含着与问题相关的信息。从这些数据中学习知识并将其应用于进化过程，可以提高子代解的质量。现有知识学习方法大多存在算法复杂度较高的问题，专门针对基于分解的多目标进化算法设计的方法仍较少。本文提出一种进化方向向量（EDV）引导的基于分解的多目标进化算法（MOEA/D-EDV）。该算法根据解在目标空间中的表现及其在决策空间中的移动方向，收集高质量的进化过程数据，再通过高效的学习方法提取与问题相关的知识，加快进化过程。在 30 个基准问题上的实验结果表明，进化方向向量的引导能够显著加快进化过程，MOEA/D-EDV 的整体性能显著优于文献中的对比算法。"
excerpt_from: introduction
contributions:
  - >-
    Aiming to address the above issues, this paper proposes a evolutionary direction vector-guided
    multiobjective evolutionary algorithm based on decomposition (MOEA/D-EDV) to accelerate the
    convergence speed of the algorithm.
  - >-
    In MOEA/D-EDV, the evolutionary process data are effectively utilized by considering both the
    solution performance in the objective space and the moving direction in the decision space. Then, a
    evolutionary direction vector is learned from these data and updated stably throughout the entire
    evolutionary process using a momentum mechanism.
contributions_zh:
  - "针对上述问题，提出一种进化方向向量引导的基于分解的多目标进化算法（MOEA/D-EDV），以加快算法收敛。"
  - "MOEA/D-EDV 综合考虑解在目标空间中的表现及其在决策空间中的移动方向，有效利用进化过程数据。随后，从这些数据中学习进化方向向量，并通过动量机制在整个进化过程中稳定地更新该向量。"
---
