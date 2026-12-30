---
title:
  en: Evolutionary direction learning with multivariate Gaussian probabilistic model for multiobjective optimization
authors: [Xianpeng Wang, Jingchuan Zhang, "Lixin Tang*", Yaxue Liu]
venue:
  en: IEEE Transactions on Evolutionary Computation
year: 2026
issue: "30(2): 504–518"
url_external: https://doi.org/10.1109/TEVC.2025.3557412
selected_order: 1
cover: /assets/images/publications/evolutionary-direction-learning.webp
cover_alt:
  en: "Fig. 2. Schematic of the evolutionary direction learning framework"
  zh: "图 2：进化方向学习框架示意图"
kind: journal
summary:
  en: "EDL learns a Gaussian distribution of promising search directions for each objective and selects a direction to guide each parent toward better solutions."
  zh: "EDL 为每个目标学习有利搜索方向的高斯分布，并为每个父代个体选择合适的方向来生成子代。"
abstract:
  en: >-
    In recent years, utilizing data from the evolutionary process of multiobjective evolutionary
    algorithms (MOEAs) to learn knowledge and guide evolutionary search has become a popular research
    topic. However, existing knowledge learning (KL) frameworks often suffer from the low quality of
    collected datasets and the inefficiency of model construction, which significantly limits their
    effectiveness. To address this issue, this article proposes a novel evolutionary direction learning
    (EDL) framework, which aims to learn the evolutionary direction (ED) knowledge for each objective to
    enhance the population generation of MOEAs. The proposed EDL incorporates an effective data
    collection method based on objective improvement to generate high-quality datasets, based on which a
    multivariate Gaussian probabilistic model is employed to learn ED knowledge for each objective
    through a data fusion modeling approach. Besides, a knowledge assignment method is designed to select
    the most suitable ED knowledge to guide the evolution of solutions. Experimental results on both
    synthetic and real-world problems demonstrate that the proposed EDL framework can accelerate the
    convergence of MOEAs and significantly improve their performance. A comparison of the proposed EDL
    with three state-of-the-art KL frameworks indicates that EDL is a highly competitive learning
    framework, achieving superior performance with larger datasets and impressive efficiency.
  zh: "近年来，利用多目标进化算法（MOEA）在进化过程中产生的数据学习知识并指导进化搜索，已成为研究热点。然而，现有知识学习（KL）框架往往存在采集的数据集质量不高、建模效率较低等问题，显著限制了其应用效果。为此，本文提出一种新的进化方向学习（EDL）框架，旨在分别学习各目标的进化方向（ED）知识，改进多目标进化算法的种群生成过程。EDL 采用基于目标值改善的数据采集方法构建高质量数据集，并在此基础上，采用数据融合建模方法，利用多元高斯概率模型学习各目标的进化方向知识。此外，本文设计了一种知识分配方法，选择最合适的进化方向知识来指导解的进化。在人工构造问题和实际问题上的实验结果表明，EDL 框架能够加快多目标进化算法的收敛速度，显著提高算法性能。与三种先进知识学习框架的比较结果表明，EDL 具有较强的竞争力，能够在更大规模的数据集上取得更优的性能，并保持较高的效率。"
contributions:
  - >-
    A new perspective on learning from evolutionary data is proposed to enhance the performance of
    existing MOEAs. It focuses on learning specific evolutionary direction (ED) knowledge for each
    objective, rather than training a general knowledge model to generate offspring.
  - >-
    The proposed EDL framework introduces three modules: a) The “Solution Pair Collection” module
    generates high-quality datasets based on objective improvement. b) The “ED KL” module uses a
    multivariate Gaussian probabilistic model to learn knowledge for each objective through data fusion.
    c) The “ED-guided Evolution” module applies the most suitable ED knowledge to guide the evolution of
    parent solutions, generating promising offsprings.
  - >-
    A series of experiments on both synthetic and real-world benchmark test suites were conducted to
    evaluate the proposed EDL framework. The results show that EDL not only improves the performance of
    existing MOEAs (including three traditional and three state-of-the-art algorithms) but also
    outperforms current state-of-the-art KL frameworks.
contributions_zh:
  - "提出一种从进化数据中学习知识的新思路，以提高现有多目标进化算法的性能。与训练通用知识模型生成子代的方法相比，该思路侧重于分别学习各目标特有的进化方向知识。"
  - "所提出的 EDL 框架包含三个模块。“解对收集”模块根据目标值的改善情况构建高质量数据集。“进化方向知识学习”模块利用多元高斯概率模型，通过数据融合学习各目标的知识。“进化方向引导的进化”模块利用最合适的进化方向知识指导父代解进化，生成有潜力的子代解。"
  - "在人工构造和源自实际问题的基准测试集上开展了一系列实验，评价 EDL 框架的性能。结果表明，EDL 能够提高六种现有多目标进化算法（包括三种传统算法和三种先进算法）的性能，并且优于现有先进的知识学习框架。"
---
