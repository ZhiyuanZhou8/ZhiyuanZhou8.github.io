/**
 * Academic Homepage Data — Zhiyuan Zhou (周致远)
 * --------------------------------------------------------------
 * Edit this file to update links, publications, news, or honors.
 */

window.SITE_DATA = {
  profile: {
    name: {
      en: "Zhiyuan Zhou",
      zh: "周致远",
    },
    nameSecondary: {
      en: "周致远",
      zh: "Zhiyuan Zhou",
    },
    role: {
      en: "Ph.D. Student · Fudan University",
      zh: "博士研究生 · 复旦大学",
    },
    location: {
      en: "Shanghai, China",
      zh: "中国 · 上海",
    },
    email: "zhouzy25@m.fudan.edu.cn",
    avatar: "assets/img/avatar.jpg",
    links: [
      {
        id: "email",
        label: { en: "Email", zh: "邮箱" },
        url: "mailto:zhouzy25@m.fudan.edu.cn",
        copyText: "zhouzy25@m.fudan.edu.cn",
      },
      {
        id: "scholar",
        label: { en: "Google Scholar", zh: "Google Scholar" },
        url: "https://scholar.google.com/citations?user=IXdh2NEAAAAJ&hl=zh-CN",
      },
      {
        id: "github",
        label: { en: "GitHub", zh: "GitHub" },
        url: "https://github.com/ZhiyuanZhou8",
      },
      // Uncomment and fill in your CV path whenever ready:
      // { id: "cv", label: { en: "CV", zh: "个人简历" }, url: "assets/cv.pdf" },
    ],
    bio: {
      en: [
        "I am a Ph.D. student at <strong>Fudan University</strong>, advised by <a href='https://istbi.fudan.edu.cn/info/1774/4615.htm' target='_blank' rel='noopener'>Prof. Jian Pu</a> (joined the group as a senior undergraduate in 2024). Previously, I received my B.S. in Mathematics and Applied Mathematics from <strong>East China University of Science and Technology (ECUST)</strong>. My research centers on <strong>collaborative intelligent systems</strong> (including large language models), <strong>embodied AI</strong>, and <strong>AI for Science</strong>.",
        "My work has been published at <strong>ICLR 2027</strong>, <strong>CVPR 2026 (Highlight)</strong>, <strong>NeurIPS 2025 &amp; 2026</strong>, <strong>IEEE ICME 2026</strong>, and <strong>WAIC Academic 2026 (Oral)</strong>. I also serve as a reviewer for CVPR, NeurIPS, ICASSP, and ICME. I welcome research discussions and collaborations across collaborative foundation models, embodied intelligence, and scientific discovery.",
      ],
      zh: [
        "我是<strong>复旦大学</strong>博士研究生（2025级直博生，2024年本科阶段加入课题组），师从<a href='https://istbi.fudan.edu.cn/info/1774/4615.htm' target='_blank' rel='noopener'>浦剑教授</a>，本科毕业于<strong>华东理工大学</strong>数学与应用数学专业。我的研究聚焦于<strong>智能系统协同</strong>（包括大语言模型）、<strong>具身智能</strong>以及 <strong>AI for Science</strong>。",
        "相关成果发表于 <strong>ICLR 2027</strong>、<strong>CVPR 2026 (Highlight)</strong>、<strong>NeurIPS 2025 &amp; 2026</strong>、<strong>IEEE ICME 2026</strong> 与 <strong>WAIC Academic 2026 (Oral)</strong>，并担任 CVPR、NeurIPS、ICASSP、ICME 等国际会议审稿人。欢迎对模型协同、具身智能与科学智能感兴趣的学者与同学交流合作。",
      ],
    },
    lastUpdated: {
      en: "December 2026",
      zh: "2026 年 12 月",
    },
  },

  researchAgenda: {
    heading: {
      en: "Research",
      zh: "研究方向",
    },
    tagline: {
      en: "Collaborative Intelligent Systems, Embodied AI, and AI for Science",
      zh: "智能系统协同 · 具身智能 · AI for Science",
    },
    intro: {
      en: "My research centers on collaborative intelligent systems, embodied AI, and AI for Science, organized along three main directions:",
      zh: "我的研究围绕智能系统协同、具身智能与 AI for Science 展开，主要聚焦于以下三个方向：",
    },
    pillars: [
      {
        num: "01",
        title: {
          en: "Collaborative Intelligent Systems",
          zh: "智能系统协同",
        },
        desc: {
          en: "Designing asynchronous collaboration across heterogeneous models—including large language models and fast–slow perception systems—to achieve favorable accuracy–efficiency trade-offs beyond single-model ceilings.",
          zh: "探索异构智能系统间的异步协同机制（包括大语言模型与快慢感知系统），在不中断实时推理的前提下突破单一模型的能力与效率瓶颈。",
        },
        works: ["GRACE", "EvoOcc"],
      },
      {
        num: "02",
        title: {
          en: "Embodied AI",
          zh: "具身智能",
        },
        desc: {
          en: "Advancing reliable perception, spatial reasoning, and planning for autonomous driving and robotic manipulation through causal intervention, spatial graph modeling, reflection-constrained 3D reconstruction, and open-world continual learning.",
          zh: "面向自动驾驶与机器人操作等具身场景，通过因果干预、空间图建模、观测约束三维重建与开放世界持续学习提升系统的感知、推理与规划可靠性。",
        },
        works: ["CausalVAD", "OrderMind", "ReFlex", "EMCift", "OWE"],
      },
      {
        num: "03",
        title: {
          en: "AI for Science",
          zh: "AI for Science",
        },
        desc: {
          en: "Incorporating domain and mechanistic priors into data-efficient representation learning for scientific discovery, including cross-reaction transfer learning in homogeneous catalysis and materials screening.",
          zh: "将领域机理先验融入数据高效表征学习以加速科学发现，涵盖均相催化跨反应迁移学习与功能材料筛选等方向。",
        },
        works: ["MechAlign"],
      },
    ],
  },

  news: [
    {
      date: "2026.12",
      en: "<em>GRACE</em> (asynchronous graded SLM–LLM collaboration) accepted to <strong>ICLR 2027</strong>.",
      zh: "大小语言模型异步协同工作 <em>GRACE</em> 被 <strong>ICLR 2027</strong> 录用。",
    },
    {
      date: "2026.11",
      en: "<strong>Three papers</strong> (<em>EvoOcc</em>, <em>ReFlex</em>, <em>EMCift</em>) accepted to <strong>NeurIPS 2026</strong>.",
      zh: "三篇论文（<em>EvoOcc</em>、<em>ReFlex</em>、<em>EMCift</em>）被 <strong>NeurIPS 2026</strong> 录用。",
    },
    {
      date: "2026.09",
      en: "Awarded the <strong>BYD Scholarship</strong> at Fudan University.",
      zh: "荣获复旦大学<strong>比亚迪奖学金</strong>。",
    },
    {
      date: "2026.07",
      en: "Delivered an <span class='inline-highlight'>Oral Presentation</span> for <em>MechAlign</em> at the inaugural <strong>WAIC Academic 2026</strong> (Shanghai) and presented <em>OWE</em> at <strong>IEEE ICME 2026</strong>.",
      zh: "受邀在首届世界人工智能大会·学术（<strong>WAICA 2026</strong>）就 <em>MechAlign</em> 作<span class='inline-highlight'>口头报告（Oral）</span>，并在 <strong>IEEE ICME 2026</strong> 线下展示 <em>OWE</em>。",
    },
    {
      date: "2026.02",
      en: "<em>CausalVAD</em> accepted to <strong>CVPR 2026</strong> as a <span class='inline-highlight'>Highlight</span> paper.",
      zh: "端到端自动驾驶因果去混杂工作 <em>CausalVAD</em> 被 <strong>CVPR 2026</strong> 录用为 <span class='inline-highlight'>Highlight</span> 论文。",
    },
    {
      date: "2025.12",
      en: "Awarded <strong>Top-10 Project &amp; Excellence Award</strong> at the 12th <em>Fudan Star</em> Entrepreneurship Competition.",
      zh: "获第十二届<strong>“复旦之星”创业大赛十佳项目及优胜奖</strong>。",
    },
    {
      date: "2025.09",
      en: "<em>OrderMind</em> accepted to <strong>NeurIPS 2025</strong>; began Ph.D. studies at <strong>Fudan University</strong>.",
      zh: "<em>OrderMind</em> 被 <strong>NeurIPS 2025</strong> 录用；正式入学<strong>复旦大学</strong>攻读博士学位。",
    },
  ],

  publications: [
    {
      id: "grace-2027",
      year: 2027,
      firstAuthor: true,
      categories: ["collaboration"],
      title: "GRACE: Graded Representation Augmentation for Cost-Effective SLM–LLM Collaboration",
      shortName: "GRACE",
      authors: [
        { name: "Zhiyuan Zhou", self: true },
        { name: "Jiacheng Tang" },
        { name: "Yikai Pan" },
        { name: "Runhe Yang" },
        { name: "Wenjun Cao" },
        { name: "Junpeng Ma" },
        { name: "Xuetong Yang" },
        { name: "Yuxiang Yan" },
        { name: "Zhuolin He" },
        { name: "Jian Pu" },
      ],
      venue: "ICLR 2027 (CCF-A)",
      venueFull: "International Conference on Learning Representations (ICLR 2027)",
      badge: "",
      impact: {
        en: "Enables frozen SLMs and LLMs to collaborate asynchronously in latent space via graded representation augmentation, boosting SLM reasoning and instruction-following without stalling autoregressive decoding.",
        zh: "在不修改预训练权重的前提下，通过分级隐空间表征增强建立 SLM 与 LLM 的异步双向协同，在不中断小模型自回归解码的情况下显著提升复杂推理与指令遵循能力。",
      },
      teaser: "assets/img/teaser_grace.png",
      links: {
        arxiv: "",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "Large language models (LLMs) offer strong generation capabilities at high inference cost, whereas small language models (SLMs) provide efficient decoding with reduced accuracy on complex tasks. We propose GRACE, a Graded Representation Augmentation framework for Cost-Effective SLM–LLM collaboration that establishes asynchronous bidirectional latent interaction between frozen SLMs and LLMs without interrupting autoregressive decoding. A context aligner incrementally compresses evolving SLM states into compact latent tokens for LLM synchronization, while representation augmentation blocks extract task-relevant latent guidance from asynchronously available LLM representations across depth-aligned computation grades. Experiments on instruction-following and mathematical reasoning benchmarks demonstrate consistent quality gains with favorable performance–efficiency trade-offs across model scales and families.",
      bibtex: `@inproceedings{zhou2027grace,
  title     = {GRACE: Graded Representation Augmentation for Cost-Effective SLM--LLM Collaboration},
  author    = {Zhou, Zhiyuan and Tang, Jiacheng and Pan, Yikai and Yang, Runhe and Cao, Wenjun and Ma, Junpeng and Yang, Xuetong and Yan, Yuxiang and He, Zhuolin and Pu, Jian},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`,
    },
    {
      id: "evoocc-2026",
      year: 2026,
      firstAuthor: true,
      categories: ["collaboration", "driving"],
      title: "Fast-Slow Evolutionary Occupancy Prediction via Controlled Dynamics",
      shortName: "EvoOcc",
      authors: [
        { name: "Runhe Yang", equal: true },
        { name: "Zhiyuan Zhou", equal: true, self: true },
        { name: "Yuxiang Yan" },
        { name: "Xuetong Yang" },
        { name: "Yikai Pan" },
        { name: "Jiacheng Tang" },
        { name: "Zhuolin He" },
        { name: "Jianhua Han" },
        { name: "Hang Xu" },
        { name: "Jian Pu", corresponding: true },
      ],
      venue: "NeurIPS 2026 (CCF-A)",
      venueFull: "40th Conference on Neural Information Processing Systems (NeurIPS 2026)",
      badge: "",
      impact: {
        en: "Formulates fast–slow 3D occupancy prediction as a continuous-time controlled dynamical system, decoupling ego-motion transport from genuine scene evolution to unify slow-model accuracy with fast-model responsiveness.",
        zh: "将快慢 3D 语义占用预测建模为连续时间受控动力系统，解耦自车运动变换与真实场景演化，在不改动上游结构的前提下兼顾慢模型精度与快模型实时性。",
      },
      teaser: "assets/img/teaser_evoocc.png",
      links: {
        arxiv: "https://arxiv.org/abs/2611.02499",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "3D semantic occupancy prediction provides dense geometric and semantic scene representations for autonomous driving, where both high accuracy and low response latency are crucial for safe downstream forecasting and planning. Existing methods exhibit complementary accuracy-latency characteristics: performance-oriented models offer stronger geometric and semantic predictions, whereas deployment-friendly models offer faster responses. We introduce EvoOcc, a fast-slow evolutionary occupancy prediction framework that models state evolution as a continuous-time controlled dynamical system, adapting seamlessly to variable slow system delays and irregular fast arrivals. EvoOcc decouples evolution into ego state evolution (compensating deterministic coordinate shifts) and scene state evolution (modeling genuine geometric and semantic changes), consistently outperforming fast baselines while maintaining substantially lower latency than slow models.",
      bibtex: `@inproceedings{yang2026evoocc,
  title     = {Fast-Slow Evolutionary Occupancy Prediction via Controlled Dynamics},
  author    = {Yang, Runhe and Zhou, Zhiyuan and Yan, Yuxiang and Yang, Xuetong and Pan, Yikai and Tang, Jiacheng and He, Zhuolin and Han, Jianhua and Xu, Hang and Pu, Jian},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  eprint    = {2611.02499},
  archivePrefix = {arXiv}
}`,
    },
    {
      id: "causalvad-2026",
      year: 2026,
      firstAuthor: true,
      categories: ["driving"],
      title: "CausalVAD: De-confounding End-to-End Autonomous Driving via Causal Intervention",
      shortName: "CausalVAD",
      authors: [
        { name: "Jiacheng Tang", equal: true },
        { name: "Zhiyuan Zhou", equal: true, self: true },
        { name: "Zhuolin He" },
        { name: "Jia Zhang" },
        { name: "Kai Zhang" },
        { name: "Jian Pu", corresponding: true },
      ],
      venue: "CVPR 2026 (CCF-A)",
      venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2026)",
      badge: "Highlight",
      impact: {
        en: "Identifies and severs spurious confounding shortcuts in end-to-end autonomous driving via a plug-and-play backdoor-adjustment module on sparse vectorized queries, improving planning safety under bias and distribution shift.",
        zh: "针对端到端自动驾驶中的伪相关与因果混淆问题，提出即插即用的稀疏因果干预模块在隐空间实现后门调整，显著提升复杂与偏置场景下的规划安全性与鲁棒性。",
      },
      teaser: "assets/img/teaser_causalvad.png",
      links: {
        arxiv: "",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "Planning-oriented end-to-end driving models show great promise, yet they fundamentally learn statistical correlations instead of true causal relationships. This vulnerability leads to causal confusion, where models exploit dataset biases as shortcuts, critically harming reliability and safety in complex scenarios. We introduce CausalVAD, a de-confounding training framework grounded in causal intervention. At its core is the Sparse Causal Intervention Scheme (SCIS), a lightweight, plug-and-play module that instantiates backdoor adjustment theory in neural networks via a prototype dictionary of latent driving contexts to intervene on sparse vectorized queries. Extensive experiments on nuScenes, NAVSIM, and Bench2Drive demonstrate state-of-the-art planning accuracy, safety, and robustness under causal-confusion perturbations.",
      bibtex: `@inproceedings{tang2026causalvad,
  title     = {CausalVAD: De-confounding End-to-End Autonomous Driving via Causal Intervention},
  author    = {Tang, Jiacheng and Zhou, Zhiyuan and He, Zhuolin and Zhang, Jia and Zhang, Kai and Pu, Jian},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2026}
}`,
    },
    {
      id: "reflex-2026",
      year: 2026,
      firstAuthor: false,
      categories: ["vision"],
      title: "ReFlex: Faithful Panorama Reconstruction from a Single Image with Reflections",
      shortName: "ReFlex",
      authors: [
        { name: "Yikai Pan" },
        { name: "Zhiyuan Zhou", self: true },
        { name: "Yuxiang Yan" },
        { name: "Xuetong Yang" },
        { name: "Runhe Yang" },
        { name: "Jian Pu", corresponding: true },
      ],
      venue: "NeurIPS 2026 (CCF-A)",
      venueFull: "40th Conference on Neural Information Processing Systems (NeurIPS 2026)",
      badge: "",
      impact: {
        en: "Recovers faithful 360° panoramas beyond the camera frustum from a single reflective RGB image without geometric priors, pairing observation-consistent token routing with reliability-guided diffusion refinement on the new 110K-pair ReFlex-Bench.",
        zh: "将单张反射图像的视场外全景重建建模为观测约束逆问题，无需特权几何先验即可通过观测一致估计与可靠性引导扩散实现高保真重建，并构建 11 万级 ReFlex-Bench 基准。",
      },
      teaser: "assets/img/teaser_reflex.png",
      links: {
        arxiv: "",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "Reflections reveal scene content beyond the camera's direct field of view, yet recovering this hidden information faithfully is difficult because reflective cues are heterogeneous, incomplete, and physically modulated. We propose ReFlex, an observation-constrained framework casting faithful panorama reconstruction as a controlled inverse problem via an Observation-Consistent Estimator (hierarchical token prediction with signed routing) and a Reliability-Guided Refiner that steers a frozen diffusion model only on uncertain regions. We further introduce ReFlex-Bench with 110,760 paired reflective RGB inputs and aligned target panoramas, achieving superior fidelity without privileged geometry priors and leading performance on eight of nine downstream full-view perception protocols.",
      bibtex: `@inproceedings{pan2026reflex,
  title     = {ReFlex: Faithful Panorama Reconstruction from a Single Image with Reflections},
  author    = {Pan, Yikai and Zhou, Zhiyuan and Yan, Yuxiang and Yang, Xuetong and Yang, Runhe and Pu, Jian},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026}
}`,
    },
    {
      id: "emcift-2026",
      year: 2026,
      firstAuthor: false,
      categories: ["vision"],
      title: "Class-Domain Incremental Learning with Extensible Multi-Center Modeling",
      shortName: "EMCift",
      authors: [
        { name: "Xuetong Yang" },
        { name: "Yuxiang Yan" },
        { name: "Zhiyuan Zhou", self: true },
        { name: "Xin Gao" },
        { name: "Guanghao Li" },
        { name: "Jian Pu" },
      ],
      venue: "NeurIPS 2026 (CCF-A)",
      venueFull: "40th Conference on Neural Information Processing Systems (NeurIPS 2026)",
      badge: "",
      impact: {
        en: "Addresses fragmented class-domain incremental learning with an extensible multi-center prototype tree and dual-path drift harmonization, mitigating catastrophic forgetting when novel classes and domains arrive concurrently.",
        zh: "面向类别与域同时碎片化涌现的持续学习场景，提出可扩展多中心原型树与双路径漂移协调机制，在不强制单中心对齐的条件下有效缓解表征漂移与灾难性遗忘。",
      },
      teaser: "assets/img/teaser_emcift.png",
      links: {
        arxiv: "",
        pdf: "",
        code: "https://github.com/YanngXT/EMCift",
        project: "",
      },
      abstract:
        "Incremental learning enables models to adapt continuously without catastrophic forgetting, yet existing methods struggle when class and domain spaces expand concurrently as fragmented observations. We propose EMCift (Extensible Multi-Center Modeling with Dual-Path Drift Harmonization), which organizes multi-center prototypes in a dynamic tree hierarchy so global class representations grow organically across domains from partial observations. A dual-path drift harmonization strategy decouples passive prototype realignment from active conditional-adversarial domain initialization, achieving +11.52%, +5.54%, and +5.05% accuracy gains on iDigits, DomainNet, and CORe50.",
      bibtex: `@inproceedings{yang2026emcift,
  title     = {Class-Domain Incremental Learning with Extensible Multi-Center Modeling},
  author    = {Yang, Xuetong and Yan, Yuxiang and Zhou, Zhiyuan and Gao, Xin and Li, Guanghao and Pu, Jian},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026}
}`,
    },
    {
      id: "mechalign-2026",
      year: 2026,
      firstAuthor: true,
      categories: ["ai4science"],
      title: "Cross-Reaction Transfer Learning: From Simple Hydrogenation to Complex Hydroformylation via Mechanistic Subspace Alignment",
      shortName: "MechAlign",
      authors: [
        { name: "Zhiyuan Zhou", self: true },
        { name: "Runhe Yang" },
        { name: "Yiran Wang" },
        { name: "Guoqiang Yang" },
        { name: "Zheng Ling" },
        { name: "Jian Pu", corresponding: true },
      ],
      venue: "WAICA 2026",
      venueFull: "Inaugural World Artificial Intelligence Conference Academic Track (WAIC Academic 2026)",
      badge: "Oral",
      impact: {
        en: "Exploits shared early catalytic mechanisms between hydrogenation and data-scarce hydroformylation through orthogonal subspace decomposition and hurdle multi-task decoding for out-of-distribution catalyst screening.",
        zh: "利用加氢与氢甲酰化反应共享早期催化机理的先验，通过正交子空间分解与跨反应对齐实现选择性知识迁移，助力数据稀缺条件下的均相催化剂筛选。",
      },
      teaser: "assets/img/teaser_mechalign.png",
      links: {
        arxiv: "",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "Data scarcity severely limits predictive modeling in complex homogeneous catalysis such as enantioselective hydroformylation, where records are sparse and heavily zero-inflated compared to related olefin hydrogenation. Leveraging the partial mechanistic overlap in early organometallic steps prior to CO insertion, we introduce MechAlign, a cross-reaction transfer learning framework combining orthogonal subspace decomposition, restricted MMD alignment, and a hurdle multi-task decoder separating reaction viability from outcome regression. Pretraining on 26,169 hydrogenation records and fine-tuning on 5,614 hydroformylation reactions under scaffold out-of-distribution splits yields consistent gains in regioselectivity ranking and activity classification.",
      bibtex: `@inproceedings{zhou2026mechalign,
  title     = {Cross-Reaction Transfer Learning: From Simple Hydrogenation to Complex Hydroformylation via Mechanistic Subspace Alignment},
  author    = {Zhou, Zhiyuan and Yang, Runhe and Wang, Yiran and Yang, Guoqiang and Ling, Zheng and Pu, Jian},
  booktitle = {World Artificial Intelligence Conference Academic Track (WAICA)},
  year      = {2026}
}`,
    },
    {
      id: "owe-2026",
      year: 2026,
      firstAuthor: true,
      categories: ["vision"],
      title: "Beyond the Unknown: Extrapolating Semantic from Seed Classes to Open World",
      shortName: "OWE",
      authors: [
        { name: "Zhiyuan Zhou", self: true },
        { name: "Yuxiang Yan" },
        { name: "Jiacheng Tang" },
        { name: "Sisi Tang" },
        { name: "Kailang Hao" },
        { name: "Yanli Yang" },
        { name: "Ming Gao" },
        { name: "Jian Pu", corresponding: true },
      ],
      venue: "IEEE ICME 2026 (CCF-B)",
      venueFull: "2026 IEEE International Conference on Multimedia and Expo (ICME 2026)",
      badge: "",
      impact: {
        en: "Replaces coarse unknown rejection in open-world object detection with semantic extrapolation, combining normalizing-flow feature synthesis and prompt learning to generalize from seed classes to broader super-class boundaries.",
        zh: "突破传统开放世界检测将未知实例笼统拒识的局限，结合归一化流特征合成与提示学习从种子类外推超类语义边界，实现更精细的开放世界新类识别。",
      },
      teaser: "assets/img/teaser_owe.png",
      links: {
        doi: "https://doi.org/10.1109/ICME66108.2026.11791572",
        arxiv: "",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "Existing open-world object detection approaches treat all novel instances unseen during training as an undifferentiated unknown class, neglecting their semantic affinities with known classes and leading to overly conservative behavior. We propose Open-World Extrapolator (OWE), which replaces coarse rejection with open-world semantic extrapolation. Using a normalizing flow with a mixed conditional Gaussian distribution, OWE performs likelihood-guided visual feature synthesis and integrates synthetic representations with prompt learning to establish extrapolated semantic anchors for super classes. Experiments on CODA show substantial gains in fine-grained novel instance recognition.",
      bibtex: `@inproceedings{zhou2026owe,
  title     = {Beyond the Unknown: Extrapolating Semantic from Seed Classes to Open World},
  author    = {Zhou, Zhiyuan and Yan, Yuxiang and Tang, Jiacheng and Tang, Sisi and Hao, Kailang and Yang, Yanli and Gao, Ming and Pu, Jian},
  booktitle = {2026 IEEE International Conference on Multimedia and Expo (ICME)},
  year      = {2026},
  doi       = {10.1109/ICME66108.2026.11791572}
}`,
    },
    {
      id: "ordermind-2025",
      year: 2025,
      firstAuthor: true,
      categories: ["driving"],
      title: "Learning Spatial-Aware Manipulation Ordering",
      shortName: "OrderMind",
      authors: [
        { name: "Yuxiang Yan", equal: true },
        { name: "Zhiyuan Zhou", equal: true, self: true },
        { name: "Xin Gao" },
        { name: "Guanghao Li" },
        { name: "Shenglin Li" },
        { name: "Jiaqi Chen" },
        { name: "Qunyan Pu" },
        { name: "Jian Pu", corresponding: true },
      ],
      venue: "NeurIPS 2025 (CCF-A)",
      venueFull: "39th Conference on Neural Information Processing Systems (NeurIPS 2025)",
      badge: "",
      impact: {
        en: "Directly learns real-time object manipulation ordering in cluttered scenes via a spatial-graph context encoder and VLM-distilled spatial priors, jointly modeling object–object and object–manipulator constraints on a 163K-sample benchmark.",
        zh: "通过空间图上下文编码器与 VLM 空间先验蒸馏，端到端联合建模物体间及物体-机械臂空间约束，实现复杂堆叠场景下的实时操作优先级与抓取顺序预测。",
      },
      teaser: "assets/img/teaser_ordermind.png",
      links: {
        arxiv: "",
        pdf: "",
        code: "",
        project: "",
      },
      abstract:
        "Manipulation in cluttered environments is challenging due to geometric and physical dependencies among objects, where improper manipulation order leads to collisions or structural collapse. We propose OrderMind, a unified spatial-aware manipulation ordering framework combining a k-NN spatial graph encoder (capturing object-object and object-manipulator interactions) with a temporal priority structuring module. To train without manual annotations, we introduce a spatial-prior labeling scheme distilling plausible manipulation orders from vision-language models, and construct a 163,222-sample Manipulation Ordering Benchmark. OrderMind achieves real-time 21.3 FPS inference and superior reliability across both simulation and real-world robotic deployments.",
      bibtex: `@inproceedings{yan2025ordermind,
  title     = {Learning Spatial-Aware Manipulation Ordering},
  author    = {Yan, Yuxiang and Zhou, Zhiyuan and Gao, Xin and Li, Guanghao and Li, Shenglin and Chen, Jiaqi and Pu, Qunyan and Pu, Jian},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2025}
}`,
    },
  ],

  education: [
    {
      period: "2025 – Present",
      title: { en: "Ph.D. Student", zh: "直博生" },
      org: { en: "Institute of Science and Technology for Brain-inspired Intelligence (ISTBI), Fudan University", zh: "复旦大学 · 类脑智能科学与技术研究院 (ISTBI)" },
      detail: { en: "Advisor: Prof. Jian Pu", zh: "导师：浦剑 教授" },
    },
    {
      period: "2024 – 2025",
      title: { en: "Undergraduate Research Assistant", zh: "本科科研实习" },
      org: { en: "Prof. Jian Pu's Group, ISTBI, Fudan University", zh: "复旦大学类脑智能科学与技术研究院 浦剑课题组" },
      detail: { en: "Embodied manipulation ordering & open-world perception", zh: "从事机器人空间操作排序与开放世界感知研究" },
    },
    {
      period: "2024 – 2025",
      title: { en: "Head of AI Department", zh: "AI 部门负责人" },
      org: { en: "Shanghai YinCheng Intelligent Co., Ltd.", zh: "寅成智能" },
      detail: { en: "", zh: "" },
    },
    {
      period: "2021 – 2025",
      title: { en: "B.S. in Mathematics and Applied Mathematics", zh: "理学学士 · 数学与应用数学" },
      org: { en: "East China University of Science and Technology (ECUST)", zh: "华东理工大学" },
      detail: { en: "Baosteel Outstanding Student Grand Prize · National Scholarship (×2)", zh: "获宝钢优秀学生特等奖、国家奖学金（2次）等荣誉" },
    },
  ],

  honorsGroups: [
    {
      label: { en: "Graduate & Research", zh: "研究生阶段与科研荣誉" },
      items: [
        {
          year: "2026",
          title: { en: "BYD Scholarship", zh: "比亚迪奖学金" },
          detail: { en: "Fudan University", zh: "复旦大学" },
        },
        {
          year: "2026",
          title: { en: "CVPR 2026 Highlight Paper", zh: "CVPR 2026 Highlight 论文" },
          detail: { en: "CausalVAD (Co-first author)", zh: "CausalVAD（共同第一作者）" },
        },
        {
          year: "2026",
          title: { en: "WAIC Academic 2026 Oral Presentation", zh: "首届 WAIC Academic 2026 口头报告（Oral）" },
          detail: { en: "MechAlign — Inaugural World AI Conference Academic Track", zh: "MechAlign（第一作者，上海）" },
        },
        {
          year: "2025",
          title: { en: "12th \"Fudan Star\" Entrepreneurship Competition — Top-10 Project & Excellence Award", zh: "第十二届“复旦之星”创业大赛十佳项目 & 优胜奖" },
          detail: { en: "Fudan University", zh: "复旦大学" },
        },
      ],
    },
    {
      label: { en: "Undergraduate (ECUST)", zh: "本科阶段（华东理工大学）" },
      items: [
        {
          year: "B.S.",
          title: { en: "Baosteel Outstanding Student Grand Prize", zh: "宝钢优秀学生特等奖" },
          detail: { en: "Top 15 undergraduates nationwide", zh: "全国仅 15 位本科生获此殊荣" },
        },
        {
          year: "B.S.",
          title: { en: "Cheng Siwei Honorary President Scholarship (First Prize)", zh: "成思危名誉校长奖学金一等奖" },
          detail: { en: "Top 2 undergraduates university-wide", zh: "全校仅 2 位本科生" },
        },
        {
          year: "B.S.",
          title: { en: "National Scholarship (×2)", zh: "国家奖学金（2 次）" },
          detail: { en: "Ministry of Education of China", zh: "教育部颁发" },
        },
        {
          year: "2023",
          title: { en: "China International College Students' Innovation Competition — National Gold Award", zh: "中国国际大学生创新大赛（2023）全国金奖" },
          detail: { en: "National Finalist Gold Medal", zh: "国家级金奖" },
        },
        {
          year: "B.S.",
          title: { en: "University Student of the Year & \"Power of Role Models\" Ambassador", zh: "大学生年度人物 · 榜样力量代言人" },
          detail: { en: "Top 10 students university-wide at ECUST", zh: "全校 10 位" },
        },
      ],
    },
  ],

  service: [
    {
      role: { en: "Conference Reviewer", zh: "国际会议审稿人" },
      detail: {
        en: "CVPR 2027, NeurIPS 2026, IEEE ICASSP 2027, IEEE ICME 2026 & 2027",
        zh: "CVPR 2027、NeurIPS 2026、IEEE ICASSP 2027、IEEE ICME 2026 & 2027",
      },
    },
    {
      role: { en: "Conference Talks & Attendance", zh: "学术会议交流" },
      detail: {
        en: "WAIC Academic 2026 (Oral), IEEE ICME 2026 (Poster), IROS 2025",
        zh: "WAICA 2026（口头报告）、IEEE ICME 2026（海报展示）、IROS 2025",
      },
    },
    {
      role: { en: "MOE Educational Evaluation", zh: "教育部教学评估" },
      detail: {
        en: "Student Observer, Ministry of Education Undergraduate Education & Teaching Review — participated throughout the 2024 Donghua University review",
        zh: "教育部本科教育教学审核评估学生观察员，全程参与 2024 年东华大学本科教育教学审核评估",
      },
    },
    {
      role: { en: "Lab & Academic Community", zh: "实验室与公共服务" },
      detail: {
        en: "Safety Officer, Autonomous Driving Lab (ISTBI); Science Outreach Presenter, Fudan ISTBI",
        zh: "复旦类脑自动驾驶实验室安全员；类脑大楼科普讲解与开放接待",
      },
    },
  ],
};
