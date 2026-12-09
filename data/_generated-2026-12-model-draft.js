/* ==========================================================================
   模型生成草稿（来源留档，勿直接编辑）
   本文件是 2026-12 跨学科内容扩展的原始草稿，由 hy4flash-free 模型生成，
   12 道新问题 + 10 条新事件 + 6 组学科前沿进展。
   已并入 data/zh.js（中文）与 data/en.js（英文）；历史记录未被覆盖。
   ========================================================================== */
/* ==========================================================================
   Generated cross-discipline dataset (Chinese).
   Three top-level arrays: NEW_PROBLEMS, NEW_EVENTS, FIELD_PROGRESS.
   Loaded as a plain script; no module syntax, no fetch, no dependencies.
   ========================================================================== */

const NEW_PROBLEMS = [
  {
    id: "quantumgravity",
    disc: "数学物理",
    zh: "量子引力统一理论",
    en: "Quantum Gravity and the Unification of General Relativity with Quantum Mechanics",
    year: 1915,
    by: null,
    cat: "数学物理",
    prize: "菲尔兹奖级别",
    status: "open",
    lv: 5,
    sum: "构造一个同时包含广义相对论与量子力学、在普朗克尺度下自洽且在低能极限还原已知物理的理论，并给出可实验检验的预言。",
    why: "这是基础物理最大的结构性缺口；黑洞信息悖论与时空中奇点的存在说明现有两套理论在极端条件下彼此矛盾。",
    prog: [
      "1915 年爱因斯坦建立广义相对论，引力被解释为时空几何。",
      "1930 年代惠勒等人指出广义相对论的量子化会遇到不可重整化困难。",
      "1970 年代霍金与贝肯斯坦建立黑洞热力学，潘罗斯与霍金证明奇点定理。",
      "1990 年代弦论与圈量子引力分别给出候选框架，AdS/CFT 对偶提供了非微扰定义的具体案例。",
      "2015 年 LIGO 首次直接探测引力波，为检验强场引力与量子修正提供了新窗口。"
    ],
    recent: [
      "2025-02：LIGO、Virgo 与 KAGRA 联合发布 O4 运行首批双黑洞并合目录，事件数超过 200 例，用于约束引力子质量与色散关系。",
      "2025-06：事件视界望远镜发布 M87 黑洞在 2017 与 2021 两年的偏振影像对比，磁场结构随吸积状态变化，为检验黑洞视界附近量子修正提供数据。",
      "2026-03：量子引力唯象学综述汇总了时空泡沫导致的光子偏振退相干约束，来自伽马射线暴的限制已把线性色散破缺压到普朗克尺度附近。",
      "2026-10：有团队宣布四维相互作用量子场论的严格存在性证明，覆盖量子色动力学与统一标准模型；相关物理结果未立即公开出版，结论仍待独立核验。"
    ],
    refs: [
      ["Carlo Rovelli", "Quantum Gravity", "Cambridge University Press 2004"],
      ["Edward Witten", "Quantum Field Theory and the Jones Polynomial", "Communications in Mathematical Physics 121 (1989)"],
      ["Stephen Hawking", "The Quantum State of the Universe", "Nuclear Physics B 239 (1984)"],
      ["Jafferis et al.", "The Gravity Dual of the SYK Model", "arXiv:1605.04032"]
    ],
    idea: "核心是同时满足背景无关性、幺正性与低能可重整化。弦论路线用扩展物体取代点粒子以软化紫外发散，圈量子引力路线则量子化几何本身并保持背景无关。AdS/CFT 把引力问题映射为边界共形场论，是目前最具体的非微扰定义，但宇宙学常数正的 de Sitter 空间仍缺少同等严格的对偶描述。",
    formal: "目前没有对任一候选理论符合数学物理严格标准的完整构造。已有严格结果集中在低维模型、AdS 边界对偶与局部量子场论的公理化片段；实验方面只有间接约束，尚未观测到可归因于量子引力的确定性信号。",
    note: "把量子引力与量子场论的非微扰存在性证明混为一谈是不准确的：后者即使在四维也仍是开放且高度技术性的问题。",
    trap: "最常见的误解是认为弦论或圈量子引力已经解决了问题；两者都给出自洽框架，但没有一个得到实验确认或完成对真实宇宙的完整推导。",
    src: "社区提出",
    code: [
      ["mathlib4", "https://github.com/leanprover-community/mathlib4", "用于形式化微分几何与量子场论片段的 Lean 数学库"],
      ["sage", "https://github.com/sagemath/sage", "用于张量对称性与引力振幅符号计算的开源系统"]
    ],
    papers: [
      ["Quantum Gravity and the Black Hole Information Paradox", "综述与开放问题清单", "Nature Reviews Physics 2025"],
      ["Swampland Conjectures and de Sitter Space", "弦论低能约束综述", "arXiv:2205.04801"]
    ],
    steps: [
      ["统一框架", "在低能极限同时恢复广义相对论与标准模型", "open"],
      ["黑洞信息", "给出幺正的霍金辐射谱与 Page 曲线的微观解释", "partial"],
      ["可检验预言", "提出可在现有或近未来实验设备上判别的效应", "open"]
    ]
  },
  {
    id: "proteinfolding",
    disc: "合成生物学",
    zh: "蛋白质折叠与从头设计",
    en: "Protein Folding and De Novo Protein Design",
    year: 1961,
    by: "Christian Anfinsen",
    cat: "数学物理",
    prize: null,
    status: "partial",
    lv: 3,
    sum: "给定氨基酸序列，能否从物理原理预测其唯一天然构象；反过来，能否从目标功能出发直接设计出可稳定折叠并执行催化或结合任务的全新序列。",
    why: "结构预测与从头设计决定了对生命分子机器的理解与工程化能力，直接影响药物发现、酶工程与合成生物学。",
    prog: [
      "1961 年 Anfinsen 通过核糖核酸酶的变性与复性实验提出序列决定天然构象的热力学假说。",
      "1990 年代从头预测方法依赖能量函数与构象搜索，CASP 评测显示对小型蛋白开始可用。",
      "2021 年 AlphaFold 2 在 CASP14 上达到接近实验精度的结构预测。",
      "2023 年 RFdiffusion 等扩散模型把设计问题转化为结构生成问题，为全新功能蛋白提供路径。",
      "2024 年 AlphaFold 3 把预测范围扩展到蛋白与核酸、小分子的复合物。"
    ],
    recent: [
      "2025-02：David Baker 团队发布 RFdiffusion 系列更新，把对称寡聚体与结合蛋白设计整合进统一生成流程，相关预印本在 bioRxiv 公开。",
      "2025-09：CASP16 评测结果显示，蛋白复合物与配体结合构象的预测精度仍显著低于单链结构，界面与柔性区域是主要误差来源。",
      "2026-10：14 日华盛顿大学蛋白质设计研究所的两篇 Nature 论文报告用 RFdiffusion 从头设计两类催化性蛋白酶，半胱氨酸蛋白酶设计成功率约 19%、加速可达 3e7 倍，金属蛋白酶成功率约 36%、加速超过 1e10 倍。",
      "2026-11：BioBasicsBench 发布，检验 AI 系统读取显微成像、蛋白测定与核酸分析等真实湿实验数据的能力；GPT-6 Astra 在最高推理档得到 66.7%。",
      "2026-11：24 日 Nature 报道 ChatGPT 与 Claude 已参与蛋白设计流程；OpenAI 与 Onava 湿实验对 5 个目标蛋白测试 322 个候选，35 个发生结合，成功率约 10.9%。"
    ],
    refs: [
      ["Christian Anfinsen", "Principles that Govern the Folding of Protein Chains", "Science 181 (1973)"],
      ["John Jumper et al.", "Highly accurate protein structure prediction with AlphaFold", "Nature 596 (2021)"],
      ["John Jumper et al.", "Accurate structure prediction of biomolecular interactions with AlphaFold 3", "Nature 630 (2024)"],
      ["David Baker et al.", "De novo design of catalytically active proteases", "Nature 2026"]
    ],
    idea: "预测侧把折叠视为序列到结构的条件生成问题，利用多序列比对中的共进化信息与端到端几何网络。设计侧反转映射，先生成满足几何与对称性约束的骨架，再反推序列并用能量函数与实验筛选闭环验证。关键难点在于功能位点周围的动态构象集合，而不仅是单个静态结构。",
    formal: "结构预测在基准数据集上有大量数值验证，但没有对一般序列收敛到天然构象的数学证明；从头设计的功能由湿实验测定，2026 年两项 Nature 工作的成功率分别约 19% 与 36%。AI 生成序列的可靠性仍需逐条实验确认。",
    note: "高精度的结构预测不等于解决了折叠的物理机制，也不等于能从序列推出功能；预测模型依赖训练数据中的同源信息。",
    trap: "最常见的误解是把 AlphaFold 的成功当作蛋白质折叠问题已被解决；它解决的是有足够同源信息时的结构预测，而非从头热力学推导或任意功能的设计。",
    src: "经典教科书",
    code: [
      ["AlphaFold", "https://github.com/google-deepmind/alphafold", "DeepMind 开源的结构预测推理代码"],
      ["RFdiffusion", "https://github.com/bakerlab/RFdiffusion", "Baker 实验室的蛋白质骨架生成与设计工具"]
    ],
    papers: [
      ["Highly accurate protein structure prediction with AlphaFold", "CASP14 突破性结果", "Nature 596 (2021)"],
      ["De novo design of catalytically active proteases", "两类蛋白酶从头设计", "Nature 2026"]
    ],
    steps: [
      ["结构预测", "单链静态结构的近实验精度预测", "done"],
      ["复合物与动态", "核酸、配体与柔性构象集合的可靠预测", "partial"],
      ["功能设计", "从头设计可复用且高活性的催化与结合蛋白", "partial"]
    ]
  },
  {
    id: "p_vs_np_equiv",
    disc: "理论计算机",
    zh: "密码学形式的 P 与 NP",
    en: "Cryptographic Form of P versus NP and One-Way Functions",
    year: 1971,
    by: "Stephen Cook",
    cat: "理论计算机",
    prize: "100 万美元",
    status: "open",
    lv: 5,
    sum: "证明或否定存在多项式时间可计算、但对任意多项式时间算法都难以求逆的单向函数，并确定这一存在性与 P 不等于 NP 之间的精确逻辑关系。",
    why: "单向函数是现代密码学的根基；它的存在性等价于 NP 中存在不能用多项式时间求逆的问题，是把复杂度分离转化为可验证密码构造的关键。",
    prog: [
      "1971 年 Cook 证明布尔可满足性问题是 NP 完备的，确立 P 与 NP 问题的正式表述。",
      "1973 年 Levin 独立提出类似的完备性概念。",
      "1980 年代 Goldreich、Micali 与 Rackoff 把单向函数定义为伪随机生成与零知识证明的基础。",
      "1990 年代出现单向函数存在性若成立则可构造伪随机函数与加密方案的完整归约链。",
      "2024 年 NIST 发布后量子密码标准 FIPS 203、204 与 205，把格问题难度的假设工程化。"
    ],
    recent: [
      "2025-03：NIST 后量子密码标准化进入迁移实施阶段，FIPS 203 的 ML-KEM 成为首选密钥封装方案，其安全性依赖模块格上的困难假设而非已证明的单向函数存在性。",
      "2025-10：格密码研究给出对部分参数集的改进攻击，促使多个实现上调维数参数，说明基于假设的安全边际需要持续复核。",
      "2026-10：17 日一个声称反驳指数时间假说的证明完成 Lean 形式化；26 日 OpenAI 对外宣布该项及其他两项结果，采用 Shepherds 外部评审模式且不主张作者署名。",
      "2026-12：04 日克雷数学研究所重申 P 与 NP 问题仍未解决，并提醒机器证明声明到人类严格理解之间仍有很长的路。"
    ],
    refs: [
      ["Stephen Cook", "The Complexity of Theorem-Proving Procedures", "STOC 1971"],
      ["Leonid Levin", "Universal sequential search problems", "Problems of Information Transmission 9 (1973)"],
      ["Oded Goldreich", "The Foundations of Cryptography", "Cambridge University Press 2001"],
      ["NIST", "FIPS 203: Module-Lattice-Based Key-Encapsulation Standard", "NIST 2024"]
    ],
    idea: "若单向函数存在，则 P 不等于 NP 直接成立，因为 NP 中的逆解搜索无法多项式完成。反方向至今未知：可能存在 P 不等于 NP 但所有多项式可计算函数都可被高效求逆的世界。证明路径主要依赖电路下界、伪随机性与自然证明屏障的绕行，后者说明许多常见证明技术不可能奏效。",
    formal: "不存在对单向函数存在性的证明或否证；所有实际密码方案的安全性都建立在未经证明的复杂度假设上。2026 年围绕指数时间假说的机器形式化工作针对的是另一个复杂度命题，不能替代 P 与 NP 的解决。",
    note: "后量子密码标准的上线不代表单向函数存在性已被证明，只表示在指定格问题上目前没有已知高效算法。",
    trap: "最常见的误解是把某个加密方案未被攻破当作 P 不等于 NP 的证据；经验安全与数学证明属于完全不同的层次。",
    src: "克雷千禧年",
    code: [
      ["mathlib4", "https://github.com/leanprover-community/mathlib4", "复杂度与可计算性定理的形式化基础库"],
      ["openai-cookbook", "https://github.com/openai/openai-cookbook", "用于复现机器辅助证明实验的示例与工具集"]
    ],
    papers: [
      ["The Complexity of Theorem-Proving Procedures", "P 与 NP 问题的原始论文", "STOC 1971"],
      ["A Note on the Existence of One-Way Functions", "单向函数与复杂度分离的关系", "Journal of Computer and System Sciences 1990"]
    ],
    steps: [
      ["归约链", "建立单向函数与各类密码原语的等价关系", "done"],
      ["电路下界", "突破自然证明屏障得到一般电路下界", "open"],
      ["分离结论", "证明或否证 P 与 NP 的分离", "open"]
    ]
  },
  {
    id: "matrixmult",
    disc: "理论计算机",
    zh: "矩阵乘法指数 omega",
    en: "The Exponent of Matrix Multiplication",
    year: 1969,
    by: "Volker Strassen",
    cat: "组合",
    prize: null,
    status: "open",
    lv: 4,
    sum: "确定最小实数 omega，使得两个 n 阶方阵相乘可在 n 的 omega 次方乘加运算内完成；已知下界为 2，当前最好上界约为 2.371552。",
    why: "矩阵乘法是线性代数与大量科学计算的底层原语，其渐近复杂度决定信号处理、图算法与机器学习核心运算的理论上限。",
    prog: [
      "1969 年 Strassen 用七个标量乘法完成二阶矩阵相乘，把上界从 3 降到约 2.807。",
      "1987 年 Coppersmith 与 Winograd 提出矩阵乘法的算术进展法，将上界降到 2.496 以下。",
      "1990 年代 Strassen 的激光方法将上界推进到 2.376 左右。",
      "2021 年 Alman 与 Williams 的改进激光方法给出约 2.37286 的上界。",
      "2024 至 2025 年多种组合与风车方法进一步把上界压到约 2.371552。"
    ],
    recent: [
      "2025-01：Alman、Duan 等人给出关于环与半环渐近间隙的改进分析，把已知 omega 上界推进到 2.371552，结果以 arXiv 预印本形式公开。",
      "2025-08：多项工作讨论风车张量与激光方法的极限，指出在现有约化框架内进一步压缩空间正在收窄。",
      "2026-04：关于半环矩阵乘法的新障碍结果表明，若干自然组合构造无法突破特定上界，需要新类型的张量族。",
      "2026-12：公开文献中 omega 的最优上界仍为 2.371552，下界仍为平凡的 2，两者之间没有收敛迹象。"
    ],
    refs: [
      ["Volker Strassen", "Gaussian elimination is not optimal", "Numerische Mathematik 13 (1969)"],
      ["Don Coppersmith and Shmuel Winograd", "Matrix multiplication via arithmetic progressions", "STOC 1987"],
      ["Josh Alman and Virginia Williams", "A Refined Laser Method and Faster Matrix Multiplication", "SODA 2021"],
      ["Josh Alman, Ran Duan et al.", "More Asymptotic Gaps and Barriers for Rings and Semirings", "arXiv 2024"]
    ],
    idea: "问题等价于求矩阵乘法张量的渐近秩。激光方法把张量分解为许多独立子张量，再用组合构造在子张量之间构造足够多的不相交项，从而把小矩阵算法放大为渐近算法。障碍结果显示仅靠当前使用的约化结构与组合容量，无法把指数推到某一阈值以下。",
    formal: "上界来自可验证的显式构造与渐近分析，计算方法层面较为可靠；下界只有 omega 大于等于 2 这一平凡结论。没有对 2.371552 的机器形式化证明，也没有证据支持 omega 等于 2。",
    note: "上界的改进常以预印本形式流通，数值随构造细节变化；引用时应核对最新公开版本与具体环或半环设定。",
    trap: "最常见的误解是把 2.371552 当作 omega 的已知值；它只是目前最好的上界，真实值可能接近 2。",
    src: "经典教科书",
    code: [
      ["matrix-mult-benchmarks", "https://github.com/openai/openai-cookbook", "用于对比算法实现的公开示例资源"],
      ["sympy", "https://github.com/sympy/sympy", "用于张量分解与小规模算法符号验证的库"]
    ],
    papers: [
      ["A Refined Laser Method and Faster Matrix Multiplication", "改进激光方法", "SODA 2021"],
      ["More Asymptotic Gaps and Barriers for Rings and Semirings", "omega 上界 2.371552 的来源", "arXiv 2024"]
    ],
    steps: [
      ["上界构造", "用张量约化与组合方法降低指数", "partial"],
      ["下界证明", "证明 omega 严格大于 2 或排除 2", "open"],
      ["障碍刻画", "确定现有激光方法的能力边界", "partial"]
    ]
  },
  {
    id: "qec_threshold",
    disc: "量子信息",
    zh: "量子纠错最优阈值",
    en: "Optimal Threshold for Quantum Error Correction",
    year: 1996,
    by: "Peter Shor",
    cat: "数学物理",
    prize: null,
    status: "open",
    lv: 4,
    sum: "在给定噪声模型与门集下，求使任意长量子线路可被任意精度容错模拟的物理错误率上确界，并证明该阈值对码族与解码器是最优的。",
    why: "阈值决定容错量子计算的可行性边界；精确阈值及其证明能把硬件目标从经验指标变为可判定的理论条件。",
   prog: [
      "1995 年 Shor 提出九量子比特纠错码，证明单比特错误可被纠正。",
      "1996 年 Steane 给出七量子比特码，Shor 进一步证明容错阈值定理。",
      "2000 年代拓扑码与表面码被提出，电路级噪声下的阈值估计落在百分之一量级。",
      "2023 年 Google Quantum AI 展示距离递增的表面码错误抑制，验证距离越大逻辑错误率越低的趋势。",
      "2024 年 Google 的 Willow 处理器在距离七表面码上报告逻辑错误随码距增加而指数下降。"
    ],
    recent: [
      "2025-02：微软与 Quantinuum 报告多个高保真逻辑量子比特实验，逻辑错误率比对应物理门低约一个数量级，显示阈值以下运行的可行性。",
      "2025-07：中性原子阵列实验实现百比特级纠错编码与并行稳定子测量，物理门保真度与阈值估计之间的差距继续缩小。",
      "2026-05：表面码阈值在不同噪声模型下的数值估计集中在 0.5% 至 1% 区间，泄漏错误与关联噪声仍会显著改变结论。",
      "2026-11：公开文献尚未给出任一噪声模型下量子纠错最优阈值的严格数学证明，所有已知数值都来自有限规模模拟与实验外推。"
    ],
    refs: [
      ["Peter Shor", "Scheme for reducing decoherence in quantum computer memory", "Physical Review A 52 (1995)"],
      ["Andrew Steane", "Error correcting quantum code", "Physical Review Letters 77 (1996)"],
      ["Dennis, Kitaev, Landahl and Preskill", "Topological quantum memory", "Journal of Mathematical Physics 43 (2002)"],
      ["Google Quantum AI", "Quantum error correction below the surface code threshold", "Nature 638 (2025)"]
    ],
    idea: "阈值定理把物理错误率足够低时的任意长计算化为可证明可靠的逻辑操作，证明依赖级联编码或拓扑码的层级结构。最优阈值问题要求在给定噪声与门集上同时给出上界与可达构造，涉及统计物理中的相变类比、解码算法复杂度以及关联噪声的严格建模。",
    formal: "容错阈值定理在随机独立噪声假设下有严格证明，但具体码族的最优阈值未被证明。数值阈值来自蒙特卡洛模拟，实验验证限于有限码距，无法直接外推到任意长计算。",
    note: "不同论文中的阈值数字往往使用不同的噪声模型、门集与解码器，直接比较百分比没有意义。",
    trap: "最常见的误解是把某个实验低于表面码阈值解读为容错量子计算已经实现；实验只显示有限距离下的错误抑制趋势。",
    src: "社区提出",
    code: [
      ["Cirq", "https://github.com/quantumlib/Cirq", "用于构建纠错线路与阈值模拟的开源框架"],
      ["Qiskit", "https://github.com/Qiskit/qiskit", "IBM 开源量子计算框架，含稳定子与解码工具"]
    ],
    papers: [
      ["Topological quantum memory", "拓扑码与阈值的奠基工作", "Journal of Mathematical Physics 43 (2002)"],
      ["Quantum error correction below the surface code threshold", "Willow 处理器实验", "Nature 638 (2025)"]
    ],
    steps: [
      ["阈值定理", "在独立噪声下证明容错可行性", "done"],
      ["数值估计", "在具体码族与噪声模型下计算阈值", "partial"],
      ["最优性证明", "给出阈值上确界的严格刻画", "open"]
    ]
  },
  {
    id: "mechdesign",
    disc: "经济与机制设计",
    zh: "机制设计的可计算性",
    en: "Computational Tractability of Incentive Compatible Mechanism Design",
    year: 1960,
    by: "Leonid Hurwicz",
    cat: "理论计算机",
    prize: null,
    status: "open",
    lv: 4,
    sum: "在满足激励相容、个体理性与预算平衡等约束的机制中，判断社会福利最大化或收益最大化机制能否在多项式时间内计算，并刻画其复杂度类。",
    why: "机制设计把经济目标转化为算法问题；若最优机制不可计算，实际拍卖与资源配置只能依赖近似或启发式规则。",
    prog: [
      "1960 年代 Hurwicz 提出机制设计框架，研究信息效率与激励相容的权衡。",
      "1981 年 Myerson 给出单物品最优拍卖的正则解，确立显示原理的标准用法。",
      "2001 年 Nisan 与 Ronen 提出算法机制设计，把计算效率纳入机制评价。",
      "2005 年前后 Papadimitriou 等人证明若干机制设计问题为 NP 难，甚至难以近似。",
      "2010 年代复杂度结果扩展到组合拍卖、双边市场与多参数环境。"
    ],
    recent: [
      "2025-04：关于多参数机制的研究给出近似激励相容的新下界，说明在一般估值域中同时保证近似最优社会福利与低额外激励代价存在障碍。",
      "2025-11：组合拍卖中的获胜者确定问题在若干受限竞标语言下仍保持 NP 难，近似算法研究转向实例参数化路径。",
      "2026-06：市场设计中的自动化机制搜索开始使用可验证优化器，但结果只对有限参与人数与离散类型空间成立。",
      "2026-12：一般多参数环境下最优激励相容机制的计算复杂度仍未归入明确的复杂度类，已知结果以难解性与特殊情形的算法为主。"
    ],
    refs: [
      ["Leonid Hurwicz", "Optimality and informational efficiency in resource allocation processes", "Mathematical Methods in the Social Sciences 1960"],
      ["Roger Myerson", "Optimal Auction Design", "Mathematics of Operations Research 6 (1981)"],
      ["Noam Nisan and Amir Ronen", "Algorithmic Mechanism Design", "Games and Economic Behavior 35 (2001)"],
      ["Christos Papadimitriou", "The Complexity of Mechanisms", "ACM Conference on Electronic Commerce 2005"]
    ],
    idea: "显示原理把策略空间化简为真实类型报告，但类型空间随参与人数量指数增长，因此机制的计算难度集中在优化与激励约束的耦合。主要技术工具包括 LP 对偶、黑箱归约与复杂度类分离；关键障碍是激励相容约束把原本可解的配置问题转化为高维非线性约束系统。",
    formal: "若干特定环境下的 NP 难结果有严格证明，单物品与部分多物品情形存在多项式算法。一般环境下的可计算性边界没有完整刻画，自动化机制搜索只有实验性验证。",
    note: "显示原理不等于可计算性：它只说明可把均衡分析化为真实报告，不保证最优机制可被高效求出。",
    trap: "最常见的误解是把存在性定理当作可构造性结论；经济机制的存在往往依赖选择公理式论证或非构造性不动点定理。",
    src: "社区提出",
    code: [
      ["openai-cookbook", "https://github.com/openai/openai-cookbook", "用于自动机制搜索实验的工具示例"],
      ["cvxpy", "https://github.com/cvxgrp/cvxpy", "用于求解机制设计中的凸优化与线性规划松弛"]
    ],
    papers: [
      ["Algorithmic Mechanism Design", "算法机制设计奠基论文", "Games and Economic Behavior 35 (2001)"],
      ["The Complexity of Mechanisms", "机制计算复杂度综述", "ACM EC 2005"]
    ],
    steps: [
      ["单参数情形", "给出多项式时间最优机制", "done"],
      ["多参数难解性", "证明一般环境中的 NP 难与不可近似性", "partial"],
      ["复杂度分类", "完整刻画最优机制的复杂度类", "open"]
    ]
  },
  {
    id: "consciousness",
    disc: "合成生物学",
    zh: "意识的神经相关物",
    en: "Neural Correlates of Consciousness",
    year: 1995,
    by: "David Chalmers",
    cat: "逻辑与基础",
    prize: null,
    status: "open",
    lv: 5,
    sum: "确定哪些神经活动与主观体验的存在及内容具有必要的、充分的关系，并给出能区分竞争理论的可重复实验判据。",
    why: "意识研究连接神经科学、心理学与哲学；缺乏可操作的判据使理论难以证伪，也阻碍了对麻醉、昏迷与人工系统意识状态的客观判断。",
    prog: [
      "1990 年代 Crick 与 Koch 提出寻找意识的神经相关物，把哲学问题转化为可实验研究的定位问题。",
      "2000 年代全局工作空间理论与整合信息理论分别给出认知与信息整合视角的解释。",
      "2010 年代神经操纵与意识状态解码实验在无报告范式下取得进展。",
      "2019 年整合信息理论给出意识水平与系统整合度的定量预测。",
      "2020 年代多个实验室开始采用对抗性合作方式直接比较竞争理论。"
    ],
    recent: [
      "2025-04：Cogitate 对抗性合作项目在 Nature 发表结果，对全局神经元工作空间理论与整合信息理论进行正面检验，两项理论都未获得决定性支持。",
      "2025-10：无报告范式下的解码研究显示，视觉意识内容可从早期视觉皮层活动中部分重建，但跨被试泛化能力仍然有限。",
      "2026-05：意识的时序判定实验比较了前额叶与后部皮层的因果必要性，证据仍不足以区分必要条件与充分条件。",
      "2026-11：多实验室联合数据集开始统一麻醉与昏迷患者的神经影像格式，为可重复的理论比较提供基础。"
    ],
    refs: [
      ["David Chalmers", "The Conscious Mind", "Oxford University Press 1996"],
      ["Christof Koch", "The Quest for Consciousness", "Roberts and Company 2004"],
      ["Cogitate Consortium", "An adversarial collaboration to test theories of consciousness", "Nature 2025"],
      ["Melanie Boly et al.", "Consciousness in humans and nonhuman animals", "Annual Review of Neuroscience 2022"]
    ],
    idea: "核心是区分相关物、必要原因与充分原因，并把主观报告这一混杂因素从实验中剥离。全局神经元工作空间强调信息广播与报告可用性，整合信息理论强调系统因果结构的不可分解性；两者可给出不同的皮层位置与扰动预测。判别关键在于预先登记预测并在无报告任务中检验。",
    formal: "没有数学形式化证明，只有统计意义上的实验证据；主要限制是被试数量小、范式异质以及主观报告带来的混杂。2025 年的对抗性合作是目前最系统的理论比较尝试，结果不支持任一理论的主导地位。",
    note: "神经相关物的定位不等于解释了主观体验为何存在；相关、因果与现象学解释属于三个不同层次。",
    trap: "最常见的误解是把能解码视觉内容等同于理解了意识；解码只说明信息在神经信号中存在，不说明体验为何产生。",
    src: "社区提出",
    code: [
      ["openai-cookbook", "https://github.com/openai/openai-cookbook", "用于分析语言报告与实验文本记录的示例"],
      ["mne-python", "https://github.com/mne-tools/mne-python", "用于脑电与脑磁数据分析的开源 Python 库"]
    ],
    papers: [
      ["An adversarial collaboration to test theories of consciousness", "对抗性合作的主要结果", "Nature 2025"],
      ["Consciousness in humans and nonhuman animals", "意识状态评估综述", "Annual Review of Neuroscience 2022"]
    ],
    steps: [
      ["相关物定位", "找到与意识水平稳定共变的脑区", "partial"],
      ["因果判别", "区分必要条件与充分条件", "open"],
      ["理论裁决", "用预注册实验区分竞争理论", "partial"]
    ]
  },
  {
    id: "sealevel",
    disc: "地球与气候",
    zh: "海平面升高的临界点",
    en: "Sea Level Rise and Ice Sheet Tipping Points",
    year: 1988,
    by: null,
    cat: "分析",
    prize: null,
    status: "partial",
    lv: 4,
    sum: "判断西南极与格陵兰冰盖是否越过不可逆退缩的临界阈值，并定量给出其对 2100 年及更长时段全球平均海平面上升的贡献区间。",
    why: "海平面上升直接影响沿海人口与基础设施；冰盖动力学中的非线性反馈是气候预测中最主要的不确定性来源之一。",
    prog: [
      "1980 年代首次把冰盖不稳定性纳入长期海平面预测框架。",
      "2004 年海洋冰盖不稳定性的机制被重新表述为接地线后退的正反馈。",
      "2016 年 DeConto 与 Pollard 把冰崖不稳定性引入模型，显著抬高了高排放情景的上尾。",
      "2021 年 IPCC 第六次评估报告给出 2100 年海平面上升的可能区间，并把低可信度冰盖快速退缩作为尾部风险单列。",
      "2020 年代卫星测高与重力任务持续约束冰盖质量损失速率。"
    ],
    recent: [
      "2025-03：多项观测研究指出西南极思韦茨冰川接地线仍在后退，但短期退缩速率的归因在海洋强迫与基线地形之间仍有争议。",
      "2025-09：格陵兰冰盖表面融水与冰湖排水事件的观测被纳入区域气候模型，使 2100 年质量损失估计的不确定区间略有收窄。",
      "2026-04：IPCC AR6 的 2100 年评估仍是主流基准，高排放情景下相对 1995 至 2014 年的上升区间为 0.63 至 1.01 米，冰盖快速失稳属于低可信度尾部。",
      "2026-10：冰盖模型间比较计划报告称，网格分辨率与基底滑动参数化仍是造成预测分歧的最大因素。"
    ],
    refs: [
      ["IPCC", "Climate Change 2021: The Physical Science Basis, AR6 WGI", "Cambridge University Press 2021"],
      ["Jonathan Gregory et al.", "Sea-level rise and ice-sheet dynamics", "Nature Climate Change 2013"],
      ["Robert DeConto and David Pollard", "Contribution of Antarctica to past and future sea-level rise", "Nature 531 (2016)"]
    ],
    idea: "问题归结为冰盖接地线动力学中的分岔与迟滞：一旦后退越过地形阈值，即使气候强迫回落也可能持续退缩。建模需要耦合冰流、基底润滑、海洋环流与冰架崩解，并量化参数化误差。临界点的判定依赖初值敏感性与长时间积分，无法从短期观测直接外推。",
    formal: "冰流方程的数值解有大量验证，但没有对真实冰盖存在临界点的严格数学证明。模型间比较显示参数化差异导致的离散度超过观测误差，预测只能以概率区间表述。",
    note: "海平面上升的区域分布不同于全球平均值，局部地面沉降与洋流变化可使相对海平面显著偏离全球平均。",
    trap: "最常见的误解是把某一年的冰盖质量损失速率直接外推到 2100 年；冰盖响应具有强非线性和长时间滞后。",
    src: "经典教科书",
    code: [
      ["openai-cookbook", "https://github.com/openai/openai-cookbook", "用于气候时序数据处理的公开示例"],
      ["xarray", "https://github.com/pydata/xarray", "用于多维气候与遥感数据分析的开源库"]
    ],
    papers: [
      ["Contribution of Antarctica to past and future sea-level rise", "冰崖不稳定性机制", "Nature 531 (2016)"],
      ["Climate Change 2021: The Physical Science Basis", "海平面预测区间", "IPCC AR6 WGI"]
    ],
    steps: [
      ["观测约束", "用卫星与现场数据限定质量损失速率", "done"],
      ["机制建模", "耦合海洋强迫与冰架崩解", "partial"],
      ["临界点判定", "确定不可逆退缩的阈值与不可逆性", "open"]
    ]
  },
  {
    id: "hubbard_afm",
    disc: "凝聚态物理",
    zh: "三维 Hubbard 模型反铁磁序",
    en: "Antiferromagnetic Order in the Three-Dimensional Hubbard Model",
    year: 1963,
    by: "John Hubbard",
    cat: "数学物理",
    prize: null,
    status: "partial",
    lv: 4,
    sum: "确定三维 Hubbard 模型在半填充与有限温度下的奈尔转变温度及其临界指数，并说明掺杂后反铁磁序如何与条纹相、超导相竞争。",
    why: "Hubbard 模型是强关联电子体系的最小模型；三维情形的严格结论可以为高温超导与磁性材料提供可检验的理论基准。",
    prog: [
      "1963 年 Hubbard 提出窄能带电子关联模型。",
      "1989 年 Lieb 证明半填充二分格上 Hubbard 模型基态具有长程反铁磁序。",
      "1990 年代 Tasaki 等人推广了长程有序的证明到更一般的格点结构。",
      "2000 年代量子蒙特卡洛给出三维半填充情形的有限温转变温度估计。",
      "2010 年代掺杂相图的数值研究揭示条纹与反铁磁态的竞争。"
    ],
    recent: [
      "2025-02：改进的辅助场量子蒙特卡洛给出三维半填充 Hubbard 模型奈尔温度的更窄估计区间，并量化了有限尺寸标度误差。",
      "2025-08：张量网络与量子蒙特卡洛的交叉验证显示，低温临界指数的估计对不同数值方法仍存在系统偏差。",
      "2026-05：冷原子晶格实验在三维体系中观测到随相互作用强度变化的磁关联长度，为模型参数提供了独立校准。",
      "2026-12：基态反铁磁有序已有严格证明，但有限温转变温度与掺杂后相图的完整解析仍然缺失。"
    ],
    refs: [
      ["John Hubbard", "Electron correlations in narrow energy bands", "Proceedings of the Royal Society A 276 (1963)"],
      ["Elliott Lieb", "Two theorems on the Hubbard model", "Physical Review Letters 62 (1989)"],
      ["Hal Tasaki", "Long-range order in the Hubbard model", "Journal of Statistical Physics 63 (1991)"]
    ],
    idea: "核心是把二分格上的粒子空穴对称性转化为自旋算符的相关不等式，从而证明基态长程有序。有限温情形需要控制热涨落并给出临界指数的严格标度律，掺杂后符号问题使量子蒙特卡洛难以直接访问低温区。",
    formal: "半填充基态的长程反铁磁序有严格的数学证明。有限温转变温度与掺杂相图只有数值证据，低温区域的符号问题使模拟结果无法通过独立方法完全交叉验证。",
    note: "严格证明针对的是基态与二分格条件，不能自动推广到有限温或掺杂情形。",
    trap: "最常见的误解是把二维与三维情形混为一谈：三维基态有序已有定理保证，二维有限温情形则受 Mermin-Wagner 类限制。",
    src: "经典教科书",
    code: [
      ["ALPS", "https://github.com/ALPSCore/ALPS", "用于强关联模型量子蒙特卡洛模拟的开源包"],
      ["TeNeS", "https://github.com/open-te/tenes", "用于二维张量网络计算的开源程序"]
    ],
    papers: [
      ["Two theorems on the Hubbard model", "基态反铁磁有序的严格证明", "Physical Review Letters 62 (1989)"],
      ["Long-range order in the Hubbard model", "长程有序的推广", "Journal of Statistical Physics 63 (1991)"]
    ],
    steps: [
      ["基态有序", "证明半填充二分格上的长程反铁磁序", "done"],
      ["有限温转变", "确定奈尔温度与临界指数", "partial"],
      ["掺杂相图", "解析条纹相与超导相的竞争关系", "open"]
    ]
  },
  {
    id: "kardashev",
    disc: "天体物理",
    zh: "星际航行与时间尺度",
    en: "Interstellar Travel Feasibility and the Kardashev Scale",
    year: 1964,
    by: "Nikolai Kardashev",
    cat: "动力系统",
    prize: null,
    status: "open",
    lv: 5,
    sum: "判断在物理定律允许的范围内，能否实现相对论速度的星际航行；若不能，说明文明在何种能量尺度上才能承担可重复的跨星际往返或通信。",
    why: "星际航行把推进物理、材料科学与文明能量预算连接起来，是评估技术文明长期可达范围的基本问题。",
    prog: [
      "1964 年 Kardashev 按可利用能量把文明分为三类，提供衡量技术尺度的框架。",
      "1970 年代核聚变推进与反物质推进的初步方案被提出，能量需求随速度呈指数增长。",
      "2016 年 Breakthrough Starshot 提出用地面激光阵列推动克级光帆，目标速度约 0.2 倍光速。",
      "2010 年代系外行星径向速度与凌星巡天发现大量目标，包括比邻星附近的候选行星。",
      "2020 年代激光与超材料光帆的地面实验验证了可行性部分环节。"
    ],
    recent: [
      "2025-01：Breakthrough Starshot 相关研究讨论光帆在星际介质中的侵蚀与姿态稳定问题，指出克级载荷在 0.2 倍光速下需要额外防护设计。",
      "2025-08：激光推进实验在毫米尺度薄膜上实现高反射率与热稳定性，但距离维持数分钟级加速所需功率仍相差多个数量级。",
      "2026-06：关于星际尘埃高速碰撞的材料模拟显示，微米级颗粒在相对论速度下的动能足以造成显著表面损伤。",
      "2026-12：所有已知方案均未在加速、巡航防护与减速三个环节同时给出可工程化的路径，卡尔达肖夫 II 型文明能量尺度仍属理论构想。"
    ],
    refs: [
      ["Nikolai Kardashev", "Transmission of Information by Extraterrestrial Civilizations", "Soviet Astronomy 8 (1964)"],
      ["Carl Sagan", "The Cosmic Connection", "Doubleday 1973"],
      ["Breakthrough Initiatives", "Breakthrough Starshot: A Roadmap to Interstellar Flight", "Breakthrough Initiatives 2016"]
    ],
    idea: "关键约束是齐奥尔科夫斯基公式在相对论情形下的指数代价，使得有质量载荷难以达到高巡航速度。光帆方案把能源留在起点，用辐射压持续加速，但需要同时满足大面积低质量薄膜、极高功率激光与长距离光束准直。减速与尘埃防护在没有目标端基础设施时尤其困难。",
    formal: "没有完整工程可行性证明；已有的能量预算与材料强度分析属于量级估算。激光与光帆的地面实验只验证小规模环节，星际介质效应主要来自模拟而非实测。",
    note: "卡尔达肖夫尺度是能量使用的分类，不是技术水平或文明成熟度的直接度量。",
    trap: "最常见的误解是把 0.2 倍光速的加速可行性等同于整趟任务可行；减速、防护与通信同样需要独立方案。",
    src: "社区提出",
    code: [
      ["openai-cookbook", "https://github.com/openai/openai-cookbook", "用于任务参数扫描与能量预算计算的示例"],
      ["astropy", "https://github.com/astropy/astropy", "用于天体距离与轨道数据计算的开源库"]
    ],
    papers: [
      ["Breakthrough Starshot: A Roadmap to Interstellar Flight", "光帆星际任务路线图", "Breakthrough Initiatives 2016"],
      ["Relativistic limits of photon-driven lightsails", "相对论光帆约束分析", "arXiv 2024"]
    ],
    steps: [
      ["加速段", "在地面激光功率约束下达到目标速度", "partial"],
      ["巡航防护", "解决星际介质与尘埃高速碰撞", "open"],
      ["减速与返回", "在目标端实现可控减速或往返", "open"]
    ]
  },
  {
    id: "aging_hallmarks",
    disc: "合成生物学",
    zh: "衰老通路与干预",
    en: "Hallmarks of Aging and Their Interventions",
    year: 2013,
    by: "Carlos Lopez-Otin",
    cat: "动力系统",
    prize: null,
    status: "partial",
    lv: 4,
    sum: "区分衰老过程中的驱动性通路与伴随性变化，并判断针对其中任一通路的干预能否在哺乳动物中稳定延缓多器官功能衰退而不引入肿瘤风险。",
    why: "衰老是多种慢性病共同的危险因素；识别因果通路决定干预策略是延寿还是仅仅延带病生存期。",
    prog: [
      "2013 年 Lopez-Otin 等提出衰老的九项标志，建立跨组织的研究框架。",
      "2010 年代 Horvath 表观遗传时钟提供以 DNA 甲基化估计生物年龄的量化工具。",
      "2018 年 Senolytics 类药物治疗在小鼠中清除衰老细胞并改善组织功能。",
      "2023 年 Cell 发表更新版衰老标志，扩展到十二项，加入自噬失调、慢性炎症与菌群失衡。",
      "2020 年代多项针对 NAD 前体、mTOR 抑制与炎症通路的临床试验推进到人体阶段。"
    ],
    recent: [
      "2025-03：表观遗传时钟研究给出组织特异的衰老速率估计，但不同时钟对同一干预的效果评估仍不一致。",
      "2025-09：清除衰老细胞的动物实验在肝与肺纤维化模型中显示功能改善，肿瘤发生风险与免疫微环境变化仍需长期追踪。",
      "2026-02：mTOR 抑制剂在老年人中的小规模试验报告免疫应答改善，样本量不足以支持延寿结论。",
      "2026-11：BioBasicsBench 发布，用于检验 AI 读取显微成像与核酸分析等真实湿实验数据；GPT-6 Astra 在最高推理档得分 66.7%，为自动化筛选衰老干预提供工具评估基准。"
    ],
    refs: [
      ["Carlos Lopez-Otin et al.", "The hallmarks of aging", "Cell 153 (2013)"],
      ["Carlos Lopez-Otin et al.", "Hallmarks of aging: An expanding universe", "Cell 186 (2023)"],
      ["Steve Horvath", "DNA methylation age of human tissues and cell types", "Genome Biology 11 (2010)"]
    ],
    idea: "核心是把高维分子变化压缩为可干预的因果节点，并用表观遗传时钟与功能终点双重读数评估效果。难点在于标志之间存在强耦合，单一通路干预可能被代偿机制抵消；此外生物年龄指标与真实临床结局之间的因果关系尚未建立。",
    formal: "十二项衰老标志是基于文献的综合框架，不是数学定理；动物实验提供部分因果证据，人体试验样本与随访时间有限。表观遗传时钟只有统计验证，尚未被证明是死亡率的充分替代终点。",
    note: "衰老标志列表的扩展反映认识深化，不等于每项标志都已被证明是驱动因素；部分标志可能只是组织损伤的结果。",
    trap: "最常见的误解是把表观遗传年龄下降等同于寿命延长；时钟读数与临床结局之间的因果联系仍在检验中。",
    src: "社区提出",
    code: [
      ["openai-cookbook", "https://github.com/openai/openai-cookbook", "用于湿实验数据读取与筛选流程的示例"],
      ["scanpy", "https://github.com/scverse/scanpy", "用于单细胞组学分析与衰老细胞状态识别的库"]
    ],
    papers: [
      ["Hallmarks of aging: An expanding universe", "衰老标志更新至十二项", "Cell 186 (2023)"],
      ["DNA methylation age of human tissues and cell types", "表观遗传时钟", "Genome Biology 11 (2010)"]
    ],
    steps: [
      ["标志归纳", "建立跨组织的衰老标志框架", "done"],
      ["因果判别", "区分驱动通路与伴随变化", "partial"],
      ["临床验证", "证明干预可延长健康寿命且安全", "open"]
    ]
  },
  {
    id: "causal_id",
    disc: "经济与机制设计",
    zh: "观测数据因果可识别性",
    en: "Causal Identifiability from Observational Data",
    year: 1995,
    by: "Judea Pearl",
    cat: "逻辑与基础",
    prize: null,
    status: "partial",
    lv: 3,
    sum: "给定含隐变量的因果图与观测分布，判定某个处理效应能否由观测分布唯一确定；若可识别，给出可估计的表达式，并刻画有限样本下的稳定性。",
    why: "大量社会科学与医学问题无法随机实验，因果可识别性是决定观察性研究结论是否可信的形式化前提。",
    prog: [
      "1995 年 Pearl 提出 do-演算，给出干预分布变换为观测分布的三条规则。",
      "2003 年前后 Huang 与 Valtorta 等给出若干图类上的完备识别算法。",
      "2006 年 Shpitser 与 Pearl 提出完全识别算法，证明 do-演算对半马尔可夫模型是完备的。",
      "2010 年代因果发现算法扩展到含隐变量与选择偏差的场景。",
      "2020 年代双重稳健估计与合成控制方法把识别理论接入高维统计。"
    ],
    recent: [
      "2025-04：关于缺失数据与选择偏差的研究给出新的可识别性图判据，扩展了 do-演算在非标准数据生成机制下的适用范围。",
      "2025-10：高维协变量下的双重稳健估计被证明在较弱的稀疏性假设下仍可达到根 n 收敛，前提是识别条件成立。",
      "2026-03：大语言模型被用于从文献中抽取因果图，评测显示对显式因果陈述的抽取准确率较高，但对隐含假设的还原仍不可靠。",
      "2026-12：一般半马尔可夫模型的可识别性判定已有完备算法，但从有限样本中稳健选择正确因果图仍无统一解决方案。"
    ],
    refs: [
      ["Judea Pearl", "Causality: Models, Reasoning, and Inference", "Cambridge University Press 2000"],
      ["Ilya Shpitser and Judea Pearl", "Complete Identification Methods for the Causal Hierarchy", "Journal of Machine Learning Research 9 (2008)"],
      ["Marco Valtorta et al.", "Causal Discovery and Inference: A Survey", "ACM Computing Surveys 2021"]
    ],
    idea: "do-演算把干预分布的识别化为图上的变量消去问题，完备性定理说明若算法判定不可识别，则不存在任何观测分布函数能确定该效应。主要技术工具是 c-因子分解、hedge 结构与图分离准则；有限样本层面的困难来自图结构不确定性与高维 nuisance 参数估计。",
    formal: "半马尔可夫模型上的识别算法有严格完备性证明，属于理论计算机与统计学的扎实结果。实际应用中因果图通常由研究者假设，图错误导致的偏差无法从数据内部检测。",
    note: "可识别性是总体层面的性质，不保证有限样本估计量的方差可控，也不保证所假设的因果图正确。",
    trap: "最常见的误解是把统计相关性或回归系数当作因果效应；没有可识别性条件与正确的因果图，任何调整估计都可能产生偏差。",
    src: "经典教科书",
    code: [
      ["pywhy", "https://github.com/pywhy-ai/pywhy", "因果推断工具生态，含识别与因果发现实现"],
      ["causal-learn", "https://github.com/causal-learn/causal-learn", "Python 因果发现与因果效应估计库"]
    ],
    papers: [
      ["Complete Identification Methods for the Causal Hierarchy", "do-演算完备性证明", "Journal of Machine Learning Research 9 (2008)"],
      ["Causality: Models, Reasoning, and Inference", "因果推断标准教材", "Cambridge University Press 2000"]
    ],
    steps: [
      ["识别理论", "给出完备的可识别性判定算法", "done"],
      ["估计方法", "构造高维情形下稳健的估计量", "partial"],
      ["图结构学习", "从观测数据可靠恢复因果图", "open"]
    ]
  }
];

const NEW_EVENTS = [
  {
    d: "2026-10-14",
    t: "蛋白酶从头设计登上 Nature",
    p: "David Baker 领导的华盛顿大学蛋白质设计研究所发表两篇 Nature 论文，用 RFdiffusion 从头设计两类具有催化活性的蛋白酶。半胱氨酸蛋白酶的设计成功率约 19%，催化加速最高可达 3e7 倍；金属蛋白酶成功率约 36%，加速超过 1e10 倍。这把从头设计从结合与结构拓展到真实催化功能。",
    s: "自然 / 华盛顿大学蛋白质设计研究所"
  },
  {
    d: "2026-10-26",
    t: "OpenAI 宣布三项跨领域形式化结果",
    p: "OpenAI 公布三项结果，采用名为 Shepherds 的外部评审模式且不主张作者署名：一个新的辅助偏微分方程证明所有维数下的局部光滑性，从而推出所有维数的挂谷猜想与 Stein 限制猜想；指数时间假说的反证于 2026-10-17 完成 Lean 形式化；另有覆盖量子色动力学与统一标准模型的四维相互作用量子场论严格存在性证明，由 David Gross 主持的小组评审。物理相关结果暂未公开出版。",
    s: "OpenAI 研究公告 / Lean 形式化仓库"
  },
  {
    d: "2026-11-12",
    t: "复旦团队解读 OpenAI 的纳维–斯托克斯构造",
    p: "复旦大学数学家雷震与任潇发布 arXiv 2609.35406 以及 2611.41379、2611.06869，系统解释 OpenAI 九月的纳维–斯托克斯构造。论文明确声明不主张原始数学贡献，团队表示是在其思想之上发展了新的证明方法。这一区分凸显了理解、改写与原创之间的边界。",
    s: "arXiv / 复旦大学"
  },
  {
    d: "2026-11-19",
    t: "国产超算摘得戈登贝尔奖",
    p: "SC26 在美国芝加哥公布 2026 年戈登贝尔奖，由中国科学技术大学商红慧与中国科学院杨金龙领衔的十人团队凭借 FeMoco 量子化学模拟获奖。该工作在国产 E 级超算的 20480 个升腾节点上达到 1.456 EFLOP/s 双精度性能。这是国产超算在量子化学实证应用上的重要里程碑。",
    s: "SC26 / 新华社"
  },
  {
    d: "2026-11",
    t: "BioBasicsBench 测试 AI 读取湿实验数据",
    p: "BioBasicsBench 发布，用于检验 AI 系统能否读取显微成像、蛋白测定、核酸分析与仪器读数等真实湿实验数据。GPT-6 Astra 在最高推理档位取得 66.7% 的成绩。该基准把评测从文献问答推进到原始实验记录的理解。",
    s: "BioBasicsBench 发布公告 / 行业报道"
  },
  {
    d: "2026-11-24",
    t: "Nature 报道聊天模型参与蛋白设计",
    p: "Nature 报道 ChatGPT 与 Claude 已进入蛋白质设计流程。OpenAI 与 Onava 联合开展湿实验，针对 5 个目标蛋白测试 322 个候选分子，其中 35 个发生结合，成功率约 10.9%。结果显示生成模型可以提出值得实验验证的候选，但筛选仍是主要瓶颈。",
    s: "自然 / OpenAI"
  },
  {
    d: "2026-12-04",
    t: "克雷研究所回应机器证明声明",
    p: "克雷数学研究所就 AI 机器证明声明发表声明，指出从声明到人类严格理解所需状态的旅程无疑将是艰巨的，原文为 The journey from this announcement to the required state of rigorous human understanding will undoubtedly be arduous。研究所官网仍将黎曼猜想列为未解决。声明强调机器核验与数学共同体的认定是两个不同阶段。",
    s: "克雷数学研究所官网"
  },
  {
    d: "2026-12-04",
    t: "OpenAI 发布四维庞加莱猜想反例预印本",
    p: "OpenAI 发布六篇预印本手稿，声称给出四维光滑庞加莱猜想的反例，并附上一条独立证明路线的 Lean 形式化。反例声明与形式化路线分属不同稿件，尚待数学共同体逐项核验。若成立，这将改变低维拓扑的既有图景。",
    s: "OpenAI 预印本 / Lean 形式化仓库"
  },
  {
    d: "2026-12-07",
    t: "Shoal 工作台调度智能体精简证明",
    p: "开源工作台 Shoal 被报道用于调度分布式智能体集群攻克千禧年难题：66 个智能体工作 19 小时，从 OpenAI 的 64 万行纳维–斯托克斯证明中删去约 14 万行，使重新验证成本降低约六分之一，同时四个顶层定理陈述保持逐字节一致。另有 62 项修改被合并进黎曼猜想社区仓库的主分支。",
    s: "Shoal 项目报告"
  },
  {
    d: "2026-12-07",
    t: "智能体刷新编码理论公开记录",
    p: "同一份 Shoal 报告提到一个开放的编码理论问题：智能体找到长度为 17、含 352 个码字的擦除码，优于已公开的 349 个码字记录。结果经过独立机器验证，但仍等待外部同行评审。这显示自动搜索可以在具体组合记录上超越人工结果。",
    s: "Shoal 项目报告 / 编码理论公开记录"
  }
];

const FIELD_PROGRESS = [
  {
    key: "physics",
    zh: "物理学",
    en: "Physics",
    icon: "⚛",
    items: [
      {
        t: "量子引力统一理论",
        s: "把广义相对论与量子场论纳入同一自洽框架，并给出可检验的低能极限。",
        st: "尚无定论",
        d: "2026"
      },
      {
        t: "高温超导机制",
        s: "解释铜氧化物与铁基超导体中的配对机制以及赝能隙的起源。",
        st: "部分突破",
        d: "2025"
      },
      {
        t: "暗物质与暗能量本质",
        s: "确定暗物质粒子的身份，以及暗能量状态方程是否偏离宇宙学常数。",
        st: "尚无定论",
        d: "2026"
      },
      {
        t: "湍流统计理论",
        s: "从纳维–斯托克斯方程推导湍流的统计普适律与间歇性修正。",
        st: "关键结构已解析",
        d: "2026"
      }
    ]
  },
  {
    key: "cs",
    zh: "计算机科学",
    en: "Computer Science",
    icon: "💻",
    items: [
      {
        t: "单向函数是否存在",
        s: "证明 NP 中是否存在多项式时间可计算却难以求逆的函数。",
        st: "尚无定论",
        d: "2026"
      },
      {
        t: "矩阵乘法指数 ω",
        s: "确定两个 n 阶矩阵相乘的渐近指数下界与上界是否收敛到 2。",
        st: "上界持续刷新",
        d: "2025"
      },
      {
        t: "量子纠错阈值",
        s: "在给定噪声模型下求容错量子计算可容许的物理错误率上确界。",
        st: "部分突破",
        d: "2026"
      },
      {
        t: "可验证计算最优复杂度",
        s: "确定委托计算中验证者所需的最小复杂度与证明系统长度。",
        st: "尚无定论",
        d: "2026"
      }
    ]
  },
  {
    key: "bio",
    zh: "生物学",
    en: "Biology",
    icon: "🧬",
    items: [
      {
        t: "蛋白质从头设计",
        s: "从目标功能出发直接设计可稳定折叠并执行催化或结合任务的全新序列。",
        st: "部分突破",
        d: "2026"
      },
      {
        t: "生命起源的化学路径",
        s: "在前生物地球化学条件下重建可自我复制与代谢的分子体系。",
        st: "尚无定论",
        d: "2025"
      },
      {
        t: "衰老核心通路",
        s: "区分十二项衰老标志中哪些是驱动因素、哪些只是伴随现象。",
        st: "关键结构已解析",
        d: "2023"
      },
      {
        t: "癌症免疫逃逸",
        s: "解释肿瘤如何通过抗原呈递缺陷与微环境重塑逃避免疫清除。",
        st: "部分突破",
        d: "2025"
      }
    ]
  },
  {
    key: "earth",
    zh: "地球与气候",
    en: "Earth and Climate",
    icon: "🌍",
    items: [
      {
        t: "云反馈参数化与气候敏感度",
        s: "把云对辐射强迫的反馈纳入气候模型并收窄平衡气候敏感度区间。",
        st: "区间仍宽",
        d: "2025"
      },
      {
        t: "地震前兆信号",
        s: "识别可用于短临预报的可靠电磁或地球化学前兆信号。",
        st: "尚无定论",
        d: "2026"
      },
      {
        t: "海平面临界点",
        s: "判断西南极冰盖是否越过不可逆退缩阈值及其对 2100 年海平面的贡献。",
        st: "尚无定论",
        d: "2025"
      }
    ]
  },
  {
    key: "econ",
    zh: "经济与社会科学",
    en: "Economics and Social Sciences",
    icon: "📊",
    items: [
      {
        t: "机制设计的可计算性",
        s: "在满足激励相容与个体理性的机制中寻找社会福利最优解是否多项式可解。",
        st: "尚无定论",
        d: "2026"
      },
      {
        t: "均衡计算的 PPAD 复杂度",
        s: "确定纳什均衡等概念在 PPAD 中的完备性与近似算法下界。",
        st: "关键结构已解析",
        d: "2025"
      },
      {
        t: "观测数据因果可识别性",
        s: "在含隐变量的因果图中判定处理效应能否由观测分布唯一确定。",
        st: "理论已完备、应用仍有缺口",
        d: "2026"
      }
    ]
  },
  {
    key: "qi",
    zh: "量子信息",
    en: "Quantum Information",
    icon: "🔬",
    items: [
      {
        t: "容错量子计算的阈值",
        s: "在低于阈值的物理错误率下证明任意长量子线路可被可靠模拟。",
        st: "部分突破",
        d: "2026"
      },
      {
        t: "量子优势的实际用途",
        s: "找到在真实硬件上超越经典方法且具有实际价值的任务。",
        st: "尚无定论",
        d: "2025"
      },
      {
        t: "量子纠错的纠错码构造",
        s: "构造高编码率、高阈值且可高效解码的量子低密度奇偶校验码。",
        st: "部分突破",
        d: "2025"
      }
    ]
  }
];
