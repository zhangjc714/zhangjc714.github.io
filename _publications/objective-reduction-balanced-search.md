---
title:
  en: Enhancing many-objective optimization via objective reduction and balanced search
authors: [Yaxue Liu, Shengnan Zhao, "Xianpeng Wang*", Jingchuan Zhang, Erchao Li]
venue:
  en: IEEE Transactions on Emerging Topics in Computational Intelligence
year: 2026
issue: "10(4): 3193–3206"
url_external: https://doi.org/10.1109/TETCI.2026.3683710
cover: /assets/images/publications/objective-reduction-balanced-search.webp
cover_alt:
  en: "Fig. 2. LKC-CS/PPCA framework for objective reduction and balanced search"
  zh: "图 2：用于目标降维与平衡搜索的 LKC-CS/PPCA 框架"
kind: journal
summary:
  en: "LKC-CS/PPCA groups objectives with similar structure and reuses that information to focus local search on the most sensitive variables while maintaining population diversity."
  zh: "LKC-CS/PPCA 按结构相似性聚合目标，复用结构信息识别敏感变量，在集中搜索关键变量的同时保持种群多样性。"
abstract:
  en: >-
    Although numerous algorithms have been introduced for solving many-objective optimization problems
    (MaOPs), limited work has been done to investigate the characteristics among these objectives,
    because it is hard to find a suitable statistic to characterize and evaluate the similarity between
    these objectives. In addition, overcoming the loss of selection pressure to maintain algorithm
    convergence while preserving population diversity remains a challenge for MaOPs. To address this,
    this paper proposes a new collaborative optimization framework. Firstly, an objective reduction
    method based on the Lagrange’s Mean Value Theorem is introduced. This method quantifies the
    structural similarity between objectives, thereby transforming the original problem with a large
    number of objective functions into a simplified problem with fewer objectives for easier solving.
    Secondly, a local exploitation strategy based on comprehensive sensitivity is presented, which reuses
    the structural feature matrix to accurately identify and prioritize the optimization of sensitive
    decision variables, significantly enhancing search efficiency. Thirdly, a global exploitation
    strategy based on Probabilistic Principal Component Analysis (PPCA) is designed, generating offspring
    that are distributed similarly to the original population while maintaining diversity, thus
    addressing the issue of diversity degradation in MaOPs. Extensive experiments on various benchmark
    problems demonstrate that the proposed algorithm significantly improves performance in solving MaOPs
    and is competitive compared with several advanced many-objective evolutionary algorithms (MaOEAs).
  zh: "尽管已有大量算法用于求解高维多目标优化问题（MaOP），但由于难以找到合适的统计量来刻画和评价目标之间的相似性，针对目标间关系特征的研究仍然较少。此外，如何克服选择压力下降带来的影响，在保持种群多样性的同时维持算法的收敛性，仍是求解高维多目标优化问题面临的挑战。为此，本文提出一种新的协同优化框架。首先，引入基于拉格朗日中值定理的目标降维方法。该方法量化目标之间的结构相似性，将包含大量目标函数的原问题转化为目标数量较少、易于求解的简化问题。其次，提出基于综合灵敏度的局部开发策略。该策略复用结构特征矩阵，准确识别敏感决策变量并优先对其进行优化，从而显著提高搜索效率。最后，设计基于概率主成分分析（PPCA）的全局开发策略，在保持多样性的同时生成与原种群分布相似的子代，缓解高维多目标优化中的多样性退化问题。在多种基准问题上开展的大量实验表明，所提算法显著改善了高维多目标优化问题的求解性能，与多种先进的高维多目标进化算法（MaOEA）相比具有较强的竞争力。"
contributions:
  - >-
    A novel clustering-based objective reduction method is proposed for MaOPs based on a new similarity
    evaluation criterion. Firstly, Lagrange’s Mean Value Theorem (LMVT) is used to calculate the
    structural features of each objective, based on which the correlation between objectives can be
    quantified. Secondly, a more representative objective is formed in each cluster by the aggregation
    method, where the weight of each original objective is determined by its correlation with the
    representative objective.
  - >-
    A local exploitation strategy based on comprehensive sensitivity is designed. The core idea of this
    strategy is to reuse the structural feature matrix to shift analysis from inter-object similarity to
    variable sensitivity, analyzing the sensitivity changes of different objectives in various regions of
    the decision space, which enables precise optimization of key variables.
  - >-
    A global exploitation strategy based on PPCA model is designed, which not only retains a substantial
    portion of the original population’s information but also enhances population diversity during
    evolution.
contributions_zh:
  - "针对高维多目标优化问题，基于新的相似性评价准则，提出一种基于聚类的目标降维方法。首先，利用拉格朗日中值定理（LMVT）计算各目标的结构特征，据此量化目标之间的相关性。随后，在每个簇内通过聚合形成一个更具代表性的目标，各原始目标的权重由其与代表性目标之间的相关性确定。"
  - "设计了基于综合灵敏度的局部开发策略。该策略的核心是复用结构特征矩阵，将分析重点从目标间的相似性转向变量的灵敏度，通过分析不同目标在决策空间各区域内的灵敏度变化，实现对关键变量的精准优化。"
  - "设计了基于 PPCA 模型的全局开发策略，在保留原种群大部分信息的同时，提高进化过程中的种群多样性。"
---
