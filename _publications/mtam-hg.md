---
title:
  en: "MTAM-HG: A mixture-of-experts heterogeneous graph network with agent-regulated diffusion augmentation for strip yield strength prediction"
authors: ["Weizhi Zhang†", "Yiteng Li†", Yuhan Xie, "Jingchuan Zhang*", Jianfei Pan, Xinran Wang, Xianpeng Wang]
venue:
  en: Expert Systems with Applications
year: 2027
issue: "334: 134785"
url_external: https://doi.org/10.1016/j.eswa.2026.134785
code: https://github.com/WeizhiZhang051029/MTAM-HG
selected_order: 5
cover: /assets/images/publications/mtam-hg.webp
cover_alt:
  en: "Fig. 2. Overall framework of MTAM-HG"
  zh: "图 2：MTAM-HG 整体框架"
kind: journal
summary:
  en: "MTAM-HG selects synthetic samples using prediction feedback and routes each strip to specialized graph experts for its annealing conditions."
  zh: "MTAM-HG 利用预测反馈筛选扩散模型生成的样本，并根据退火工况选择图网络专家，预测带钢屈服强度。"
abstract:
  en: >-
    Yield strength is a critical quality indicator in the continuous annealing production line (CAPL),
    where timely and accurate prediction supports stable quality control. However, its prediction is
    hindered by data scarcity, uneven operating-condition coverage and strong nonlinear coupling among
    CAPL variables. Moreover, existing data-driven methods seldom embed process-mechanism constraints or
    capture cross-condition differences. To address these issues, this paper proposes MTAM-HG, which
    unifies data augmentation and heterogeneous graph (HG) mixture-of-experts (MoE) prediction. Within
    MTAM-HG, Mechanism-prior TabDiff embeds furnace temperature paths, production windows, and empirical
    yield strength constraints into tabular diffusion to produce process-consistent CAPL samples. A
    Condition-Balanced Training-Guidance Agent (CBTG-Agent) then regulates synthetic samples using
    prediction feedback across five operating-condition clusters. Based on each sample’s state and
    cluster, CBTG-Agent dynamically retains and reweights synthetic samples, guided by prediction
    performance, its variation across successive feedback evaluations, and cross-cluster performance
    balance. An MoE Implicit Process-Order HG Network with a Hard Sparse Gate further organizes variables
    into a process-order graph and captures their cross-condition coupling through sample-adaptive sparse
    expert routing. Experiments on real CAPL data show that MTAM-HG outperforms competitive baselines in
    overall prediction accuracy and remains effective under data scarcity. Additional evaluations
    demonstrate stable performance under noise and across the operating-condition clusters represented in
    the available CAPL data.
  zh: "屈服强度是连续退火生产线（CAPL）的关键质量指标，及时、准确地预测屈服强度有助于稳定控制产品质量。然而，数据稀缺、工况覆盖不均以及连续退火过程变量之间强烈的非线性耦合给预测带来了困难。此外，现有数据驱动方法很少引入工艺机理约束，也较少刻画不同工况之间的差异。为此，本文提出 MTAM-HG，将数据增强与基于异构图（HG）的混合专家（MoE）预测相结合。在 MTAM-HG 中，融入机理先验的 TabDiff 将炉温路径、生产窗口和屈服强度经验约束引入表格数据扩散过程，生成符合工艺规律的连续退火样本。随后，工况均衡训练引导智能体（CBTG-Agent）利用五个工况簇的预测反馈调控合成样本。CBTG-Agent 根据每个样本的状态和所属工况簇，综合考虑预测性能、相邻两次反馈评估之间的性能变化以及各簇之间的性能均衡程度，动态选择保留的合成样本并调整其权重。带有硬稀疏门控的混合专家隐式工序顺序异构图网络进一步按工序顺序将变量组织成图，并通过随样本自适应调整的稀疏专家路由，捕捉不同工况下变量的耦合关系。实际连续退火生产数据上的实验表明，MTAM-HG 的整体预测精度优于具有竞争力的基准方法，且在数据稀缺条件下仍然有效。进一步的评估表明，该方法在噪声干扰下以及现有连续退火数据所覆盖的不同工况簇上均表现稳定。"
contributions:
  - >-
    A unified framework MTAM-HG is developed to couple MoE HG prediction with agent-regulated diffusion
    augmentation, where sparse expert routing adapts to different operating conditions. This coupling
    jointly improves the accuracy and robustness of CAPL yield strength prediction under data scarcity
    and uneven operating-condition coverage.
  - >-
    A mechanism-prior (MP) diffusion augmentation strategy with the Condition-Balanced Training-Guidance
    Agent (CBTG-Agent) is proposed to address the scarcity of CAPL samples. MP-TabDiff generates
    process-consistent candidate samples, while CBTG-Agent reads each sample’s condition, evaluates its
    dynamic feedback, and accordingly selects and reweights it for yield strength prediction.
  - >-
    An MoE-implicit process-order HGN (IPOHGN) is proposed to characterize process-order coupling among
    CAPL variables and condition-dependent interaction patterns. It combines process-order HG modeling
    with a Hard Sparse Gate (HSG), enabling different operating conditions to activate specialized
    experts and variable-interaction patterns.
  - >-
    Experiments on real CAPL production data show that MTAM-HG demonstrates the effectiveness for yield
    strength prediction under data scarcity and uneven operating-condition coverage. Compared with
    competitive baselines, MTAM-HG achieves stronger overall accuracy, stability across diverse operating
    conditions, and improved effectiveness under data scarcity.
contributions_zh:
  - "构建统一框架 MTAM-HG，将基于异构图的混合专家预测与智能体调控的扩散数据增强相结合，利用稀疏专家路由适应不同工况。两者的协同作用提高了数据稀缺、工况覆盖不均条件下连续退火带钢屈服强度预测的准确性和鲁棒性。"
  - "针对连续退火生产样本稀缺问题，提出一种结合工况均衡训练引导智能体（CBTG-Agent）的机理先验（MP）扩散数据增强策略。MP-TabDiff 生成符合工艺规律的候选样本，CBTG-Agent 读取各样本的工况信息，评估其动态反馈，据此筛选样本并调整权重，用于屈服强度预测。"
  - "提出一种基于混合专家的隐式工序顺序异构图网络（IPOHGN），用于刻画连续退火过程变量间由工序顺序形成的耦合关系及随工况变化的交互模式。该网络将基于工序顺序的异构图建模与硬稀疏门控（HSG）相结合，使不同工况能够激活相应的专家和变量交互模式。"
  - "实际连续退火生产数据上的实验验证了 MTAM-HG 在数据稀缺和工况覆盖不均条件下预测屈服强度的有效性。与具有竞争力的基准方法相比，MTAM-HG 的整体预测精度更高，在不同工况下的表现更稳定，在数据稀缺时的预测效果也更好。"
---
