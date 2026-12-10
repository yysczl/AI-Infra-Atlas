# 全部面试题

问法逐条关联来源。频次按可定位、已去重的独立面经计算。合集里无法分配到单场的问题保留可检索，频次记为 0。

<a id="q-project-ownership"></a>

## 说明项目背景、本人负责部分与实现贡献

`Q-project-ownership` · 独立面经 5 · 问法 5

技术标签　[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-10-14 至 2026-10-14
已知发帖日期范围　2024-11-15 至 2026-10-19

<a id="o-20261208-001-01"></a>

- 介绍项目背景和个人负责模块。（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64)
<a id="o-20261208-004-01"></a>

- 自我介绍重点说明 AI Infra 项目、论文工作及个人技术贡献。（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c)
<a id="o-20261209-002-02"></a>

- 介绍课题与项目。（转述） · 拼多多 / Infra / 未明确 / 技术二面 · [I-20261209-002](../companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md#i-20261209-002) · [来源](https://www.nowcoder.com/feed/main/detail/7f133c2be3684c0ea0a3ca904cf81347?sourceSSR=post)
<a id="o-20261209-011-01"></a>

- 说明过去项目和实习做了什么，并谈遇到的 bug。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)
<a id="o-20261209-012-01"></a>

- 复盘先前工作，讨论自己对模型训练的理解。（转述） · 华为 / AI Infra / 秋季招聘 / 技术二面 · [I-20261209-012](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-012) · [来源](https://www.nowcoder.com/discuss/941801097880952832)

<a id="q-performance-bottleneck"></a>

## 如何判断性能瓶颈来自计算、访存、通信或同步？

`Q-performance-bottleneck` · 独立面经 4 · 问法 4

技术标签　[集合通信与RDMA](../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-10-14 至 2026-11-19
已知发帖日期范围　2026-09-14 至 2026-11-19

<a id="o-20261208-001-03"></a>

- 如何定位算子性能瓶颈并区分计算、访存和同步开销？（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64) · [追问自](#o-20261208-001-02)
<a id="o-20261208-010-02"></a>

- 如何用 Roofline 和算术强度判断算子受带宽还是算力限制？（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)
<a id="o-20261208-013-07"></a>

- 怎么区分计算、访存和通信瓶颈，ncu 和 nsys 分别看什么？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859) · [追问自](#o-20261208-013-06)
<a id="o-20261208-003-10"></a>

- 定位推理时的内存与计算瓶颈。（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944283905056665600?sourceSSR=%E5%85%B6%E4%BB%96)

<a id="q-cuda-softmax"></a>

## 实现并优化 CUDA Softmax 算子

`Q-cuda-softmax` · 独立面经 3 · 问法 3

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2026-10-15

<a id="o-20261208-004-08"></a>

- 现场实现 Softmax，再讨论 warp shuffle 归约和寄存器复用。原帖写作 Save Softmax。（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c)
<a id="o-20261208-005-08"></a>

- 用 CUDA 编写 Softmax，包括 Online Softmax。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)
<a id="o-20261208-009-01"></a>

- 用 CUDA 实现 Softmax，输出要与 CPU 版本对齐。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-009](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-009) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-kv-memory-estimate"></a>

## 如何估算 Transformer 推理的 KV Cache 显存？

`Q-kv-memory-estimate` · 独立面经 3 · 问法 3

技术标签　[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[大模型架构](../topics/%E5%A4%A7%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-10-01

<a id="o-20261208-005-04"></a>

- 给定 GQA 架构，如何估算单次推理所需的 KV 缓存显存？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions) · [追问自](#o-20261208-005-03)
<a id="o-20261208-010-04"></a>

- Transformer 推理的 KV 用多少显存，batch 从 1 到 32 时怎么变？（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)
<a id="o-20261208-015-08"></a>

- 估算 KV Cache 的空间占用。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768) · [追问自](#o-20261208-015-07)

<a id="q-operator-optimization"></a>

## 如何选择并验证高性能算子的优化方案？

`Q-operator-optimization` · 独立面经 3 · 问法 3

技术标签　[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-09-02 至 2026-10-14
已知发帖日期范围　2026-04-11 至 2026-10-16

<a id="o-20261208-001-02"></a>

- 项目算子怎么实现？做过哪些优化，选择这些方案的原因是什么？（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64) · [追问自](#o-20261208-001-01)
<a id="o-20261208-002-01"></a>

- 若要加快整条推理链路，单算子优化与融合各从哪里下手？（转述） · 蚂蚁集团 / AI Infra / 暑期实习 / 技术二面 · [I-20261208-002](../companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · [来源](https://www.nowcoder.com/discuss/872459728264183808)
<a id="o-20261209-005-09"></a>

- 举例说明做过的 AI 算子优化、知道的算子框架和融合技术。（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-attention-variants"></a>

## 比较 MLA、SFA、线性注意力与 GQA 的缓存开销

`Q-attention-variants` · 独立面经 2 · 问法 2

技术标签　[MoE、GQA与高级注意力](../topics/MoE%E3%80%81GQA%E4%B8%8E%E9%AB%98%E7%BA%A7%E6%B3%A8%E6%84%8F%E5%8A%9B.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-03"></a>

- 解释 MLA 与 SFA、线性注意力的差异，线性注意力相对 GQA 如何影响 KV 容量？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions) · [追问自](#o-20261208-005-02)
<a id="o-20261209-006-02"></a>

- 哪些新模型或注意力方案可以节省 KV Cache？举例讲线性注意力的做法。（转述） · 后摩智能 / 大模型量化 / 未明确 / 未明确 · [I-20261209-006](../companies/%E5%90%8E%E6%91%A9%E6%99%BA%E8%83%BD/README.md#i-20261209-006) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-cpu-vs-gpu"></a>

## 比较 GPU 与 CPU 的架构和吞吐特点

`Q-cpu-vs-gpu` · 独立面经 2 · 问法 2

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　2026-09-02 至 2026-09-25
已知发帖日期范围　2026-10-12 至 2026-11-05

<a id="o-20261208-012-02"></a>

- 说明 GPU 架构，并与 CPU 比较其优势。（转述） · 中兴 / GPU算子开发 / 秋季招聘 / 其他 · [I-20261208-012](../companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · [来源](https://www.nowcoder.com/feed/main/detail/634456784b3347c395dfac00bc24c0a5) · [追问自](#o-20261208-012-01)
<a id="o-20261208-006-07"></a>

- CPU 和 GPU 架构的主要区别是什么？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post)

<a id="q-cuda-graph"></a>

## CUDA Graph 的原理、适用场景和使用限制是什么？

`Q-cuda-graph` · 独立面经 2 · 问法 3

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[Chunked Prefill与CUDA Graph](../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2026-09-14

<a id="o-20261208-008-01"></a>

- CUDA Graph 如何工作，kernel launch 有哪些步骤？（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)
<a id="o-20261208-010-03"></a>

- 哪些场景适合 CUDA Graph，输入尺寸动态变化时怎么用？（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)
<a id="o-20261208-015-03"></a>

- 说明 CUDA Graph 的原理、作用及适用场景。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-cuda-launch-flow"></a>

## CUDA kernel launch 时 CPU 做了什么？

`Q-cuda-launch-flow` · 独立面经 2 · 问法 2

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-14

<a id="o-20261208-010-08"></a>

- 从 CPU 侧解释 CUDA kernel 的启动过程。（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)
<a id="o-20261209-005-08"></a>

- 发起 CUDA kernel 时，CPU 端会经过哪些步骤？（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-cuda-thread-hierarchy"></a>

## 解释 CUDA 线程、warp、block 及相关访存和同步

`Q-cuda-thread-hierarchy` · 独立面经 2 · 问法 2

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　2026-10-14 至 2026-10-14
已知发帖日期范围　2026-10-16 至 2026-10-16

<a id="o-20261208-001-07"></a>

- CUDA 的线程、warp、block 怎么组织，怎样访存和同步？（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64)
<a id="o-20261209-007-02"></a>

- 同一个 CUDA block 里的多个 warp 怎样执行？（转述） · 腾讯 / 推理 / 未明确 / 未明确 · [I-20261209-007](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261209-007) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-debugging-project"></a>

## 复盘一次复杂的工程故障定位

`Q-debugging-project` · 独立面经 2 · 问法 2

技术标签　[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-27

<a id="o-20261208-013-01"></a>

- 描述最难定位的故障、如何发现与归因，以及最后的解决过程。（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)
<a id="o-20261209-001-04"></a>

- 谈线上故障排查经历，面试官追问每步用过的命令。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-distributed-parallel-selection"></a>

## 比较 3D 并行、EP、CP、SP 的作用

`Q-distributed-parallel-selection` · 独立面经 2 · 问法 2

技术标签　[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-10-13

<a id="o-20261208-015-04"></a>

- 说明 3D 并行和专家、上下文与序列并行各自的原理和用途。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)
<a id="o-20261209-002-03"></a>

- 有哪些分布式并行方法，各自有什么特性？（转述） · 拼多多 / Infra / 未明确 / 技术二面 · [I-20261209-002](../companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md#i-20261209-002) · [来源](https://www.nowcoder.com/feed/main/detail/7f133c2be3684c0ea0a3ca904cf81347?sourceSSR=post)

<a id="q-gpu-memory-hierarchy"></a>

## GPU 的存储层级与各层用途是什么？

`Q-gpu-memory-hierarchy` · 独立面经 2 · 问法 2

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)
已知面试日期范围　2026-09-02 至 2026-10-14
已知发帖日期范围　2026-10-12 至 2026-10-16

<a id="o-20261208-001-06"></a>

- 对比寄存器、共享内存、缓存和显存。（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64)
<a id="o-20261208-006-03"></a>

- CPU 和 GPU 架构的主要差别是什么，GPU 有哪些存储层级？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post)

<a id="q-inference-engine-bottleneck"></a>

## 说明推理引擎各模块及常见性能瓶颈

`Q-inference-engine-bottleneck` · 独立面经 2 · 问法 2

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-04"></a>

- 是否用过开源推理框架？了解其中哪些模块和推理瓶颈？（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944282956095320064) · [追问自](#o-20261208-003-02)
<a id="o-20261209-004-01"></a>

- 现场讨论了推理系统的缓存、批处理以及计算与访存约束。（转述） · AMD / Software Engineer / 未明确 / 其他 · [I-20261209-004](../companies/AMD/README.md#i-20261209-004) · [来源](https://prachub.com/interview-experiences/amd-software-engineer-interview-experience-gpu-systems-inference-and-an-offer)

<a id="q-llvm-pipeline"></a>

## 解释 LLVM 的作用和编译流程

`Q-llvm-pipeline` · 独立面经 2 · 问法 2

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)
已知面试日期范围　2026-09-02 至 2026-10-14
已知发帖日期范围　2026-10-12 至 2026-10-16

<a id="o-20261208-001-09"></a>

- 如何理解 LLVM 及编译过程？（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64)
<a id="o-20261208-006-04"></a>

- 了解 LLVM、MLIR 或哪些 GPU DSL？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post) · [追问自](#o-20261208-006-03)

<a id="q-pagedattention"></a>

## PagedAttention 如何管理 KV Cache？

`Q-pagedattention` · 独立面经 2 · 问法 2

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-09-14 至 2026-10-26

<a id="o-20261208-010-06"></a>

- vLLM PagedAttention 如何实现，和传统 KV 管理有什么区别？（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)
<a id="o-20261208-003-07"></a>

- PagedAttention 要解决什么瓶颈？（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944283905056665600?sourceSSR=%E5%85%B6%E4%BB%96)

<a id="q-sm-occupancy"></a>

## 哪些资源限制 GPU SM 占用率？

`Q-sm-occupancy` · 独立面经 2 · 问法 2

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-04"></a>

- SM 占用率由什么决定，哪些因素会限制它？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)
<a id="o-20261209-007-03"></a>

- 哪些硬件资源决定单个 SM 最多能同时驻留多少线程、warp 或 block？（转述） · 腾讯 / 推理 / 未明确 / 未明确 · [I-20261209-007](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261209-007) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-adamw-memory"></a>

## 如何估算 AdamW 的显存开销？

`Q-adamw-memory` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-06"></a>

- 解释原转录所说 AdamW 为何需要约参数量四倍的显存。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-ai-assisted-operator-tuning"></a>

## 你了解哪些用 Agent 辅助算子调优的方式？

`Q-ai-assisted-operator-tuning` · 独立面经 1 · 问法 1

技术标签　[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-10"></a>

- 反问业务后，面试官问是否了解 Agent 用在算子调优的实践。（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-ai-coding-infra"></a>

## 讨论 AI Coding 在算力基础设施工作中的用途

`Q-ai-coding-infra` · 独立面经 1 · 问法 1

技术标签　[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-06"></a>

- 谈谈你对 AI Coding 与算力工作的看法。（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944282956095320064)

<a id="q-ascend-porting-project"></a>

## 介绍面向国产算力的 AI Infra 项目工作

`Q-ascend-porting-project` · 独立面经 1 · 问法 1

技术标签　[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-01"></a>

- 介绍此前在华为做过哪些 AI Infra 工作。（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944282956095320064)

<a id="q-attention-from-qkv"></a>

## 已知 Q、K、V，手写 Attention 的剩余计算

`Q-attention-from-qkv` · 独立面经 1 · 问法 1

技术标签　[FlashAttention与Attention算子](../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-009-04"></a>

- 输入已完成投影，要求实现后续矩阵乘和 Softmax，可用朴素或优化版本，语言不限。（转述） · 字节跳动 / 搜广推 Infra / 未明确 / 技术一面 · [I-20261209-009](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-009) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-attention-project"></a>

## 说明 Attention 架构优化及长序列性能瓶颈

`Q-attention-project` · 独立面经 1 · 问法 1

技术标签　[FlashAttention与Attention算子](../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-01"></a>

- 做过哪些 Attention 优化？如何界定长序列，聚合阶段为什么没做计算优化？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-automatic-differentiation"></a>

## 深度学习框架如何实现自动微分？

`Q-automatic-differentiation` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-04"></a>

- 比较框架后进一步问自动微分的实现。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144) · [追问自](#o-20261209-011-03)

<a id="q-b-tree-vs-b-plus"></a>

## 比较 B 树和 B+ 树

`Q-b-tree-vs-b-plus` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-12"></a>

- B 树与 B+ 树有什么区别？（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-benchmark-design"></a>

## 如何设计和报告算子性能基准测试？

`Q-benchmark-design` · 独立面经 1 · 问法 2

技术标签　[职业规划、主管面与HR面](../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-10-14 至 2026-10-14
已知发帖日期范围　2026-10-16 至 2026-10-16

<a id="o-20261208-001-04"></a>

- 优化效果怎么测？说明测试 shape、数据类型、硬件环境与计时方法。（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64) · [追问自](#o-20261208-001-03)
<a id="o-20261209-014-02"></a>

- 项目声称有性能提升，问基线及提升比例怎么算。（转述） · 未明确 / 算子岗 / 秋季招聘 / HR 面 · [I-20261209-014](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261209-014) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/d33905551cde4a58984fa8d48c45656f)

<a id="q-bf16-fp16-format"></a>

## BF16 和 FP16 的数值范围与精度有何区别？

`Q-bf16-fp16-format` · 独立面经 1 · 问法 1

技术标签　[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-006-01"></a>

- 对比两种格式的指数和尾数位数，并解释对可表示范围和精度的影响。（转述） · 后摩智能 / 大模型量化 / 未明确 / 未明确 · [I-20261209-006](../companies/%E5%90%8E%E6%91%A9%E6%99%BA%E8%83%BD/README.md#i-20261209-006) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-bf16-fp8-nf4-tradeoff"></a>

## 如何比较保持 BF16 精度的存储方案与 FP8、NF4？

`Q-bf16-fp8-nf4-tradeoff` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-010-01"></a>

- 比较三种方案时除了节省空间还看哪些指标？若已有原生 FP8 支持且业务质量达标，保留更高精度还有什么价值？（转述） · 阿里巴巴 / 推理 / 未明确 / 未明确 · [I-20261209-010](../companies/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4/README.md#i-20261209-010) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-c-int-size"></a>

## C 中 int 的大小如何确定？

`Q-c-int-size` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-06-25 至 2026-06-25

<a id="o-20261209-003-01"></a>

- int 占几个字节？（转述） · 华为 / AI 算子开发 / 暑期实习 / 技术一面 · [I-20261209-003](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-003) · [来源](https://mianstack.com/interview/mj-nc-2026-1113/?view=questions)

<a id="q-c-pointer-size"></a>

## C 中指针的大小由什么决定？

`Q-c-pointer-size` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-06-25 至 2026-06-25

<a id="o-20261209-003-03"></a>

- 指针大小是多少？（转述） · 华为 / AI 算子开发 / 暑期实习 / 技术一面 · [I-20261209-003](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-003) · [来源](https://mianstack.com/interview/mj-nc-2026-1113/?view=questions) · [追问自](#o-20261209-003-02)

<a id="q-c-sizeof-array-pointer"></a>

## 比较 sizeof 作用于数组和指针时的结果

`Q-c-sizeof-array-pointer` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-06-25 至 2026-06-25

<a id="o-20261209-003-02"></a>

- 分别求数组与指针的 sizeof。（转述） · 华为 / AI 算子开发 / 暑期实习 / 技术一面 · [I-20261209-003](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-003) · [来源](https://mianstack.com/interview/mj-nc-2026-1113/?view=questions)

<a id="q-cache-aware-routing"></a>

## 如何设计兼顾 KV 缓存命中和实例负载的推理路由？

`Q-cache-aware-routing` · 独立面经 1 · 问法 1

技术标签　[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-15 至 2026-10-15

<a id="o-20261208-004-04"></a>

- 遇到热点实例时怎样用 cache score 和 load score 路由，如何调平衡参数并验证命中率变化？（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c)

<a id="q-chunk-prefill-ttft"></a>

## Chunked Prefill 如何影响首 Token 延迟？

`Q-chunk-prefill-ttft` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[Chunked Prefill与CUDA Graph](../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-15"></a>

- 解释 NanoVLLM Chunk Prefill，是否会使 TTFT 变差？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-compiler-hardware-split"></a>

## 怎样划分算子、编译器 Pass 与硬件的优化职责？

`Q-compiler-hardware-split` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-10-12 至 2026-10-12

<a id="o-20261208-006-06"></a>

- 将 DSL 适配自研芯片时有哪些瓶颈？如何划分各层优化职责？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post) · [追问自](#o-20261208-006-05)

<a id="q-compute-memory-tradeoff"></a>

## 怎样量化减少访存、增加算术开销后的性能收益？

`Q-compute-memory-tradeoff` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-007-04"></a>

- 若 kernel 少读数据却需要额外解码或恢复，怎样判断整体是否加速，如何把读写量变化和实测加速比对应起来？（转述） · 腾讯 / 推理 / 未明确 / 未明确 · [I-20261209-007](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261209-007) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-continuous-batching"></a>

## Continuous Batching 解决什么调度瓶颈？

`Q-continuous-batching` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-08"></a>

- vLLM 的 Continuous Batching 针对哪里的问题？（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944283905056665600?sourceSSR=%E5%85%B6%E4%BB%96)

<a id="q-conv-im2col"></a>

## 解释卷积算子与 im2col 的关系

`Q-conv-im2col` · 独立面经 1 · 问法 1

技术标签　[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-09"></a>

- 写过卷积算子吗，是否了解 im2col？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-cost-aware-model-routing"></a>

## 如何在准确率约束下最小化多模型推理路由成本？

`Q-cost-aware-model-routing` · 独立面经 1 · 问法 1

技术标签　[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　2026-12-02 至 2026-12-02
已知发帖日期范围　未明确

<a id="o-20261208-014-01"></a>

- 小模型准确率 80%、每次成本 1，大模型准确率 95%、每次成本 10。随机路由时，大模型至少分配多少请求才能达到 90% 整体准确率？最低期望成本是多少？（转述） · Baseten / AI Research Scientist • Senior-Level / 社会招聘 / 其他 · [I-20261208-014](../companies/Baseten/README.md#i-20261208-014) · [来源](https://www.reddit.com/r/OfferEngineering/comments/1ybjpb3/baseten_ai_inference_senior_ai_research_scientist/)

<a id="q-cpp-crtp"></a>

## 比较 C++ 的重载、模板、CRTP 和虚函数多态

`Q-cpp-crtp` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-10-12 至 2026-10-12

<a id="o-20261208-006-02"></a>

- 对比函数重载和运行期多态，模板实例如何复用逻辑，基类如何调用子类成员，什么时候用 CRTP？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post)

<a id="q-cpp-memory"></a>

## 结合实际项目讨论 C++ 特性与内存管理

`Q-cpp-memory` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-10-14 至 2026-10-14
已知发帖日期范围　2026-10-16 至 2026-10-16

<a id="o-20261208-001-08"></a>

- 结合项目谈 C++ 和内存管理，同时涉及少量汇编。（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64)

<a id="q-cpp-perfect-forwarding"></a>

## C++ 完美转发是怎么实现的？

`Q-cpp-perfect-forwarding` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-09"></a>

- 解释完美转发。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-cpp-static"></a>

## C++ 的 static 有哪些作用？

`Q-cpp-static` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-07"></a>

- 解释 static 的用途和原理。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-cpp-template-leaks"></a>

## 说明 C++ 函数模板及如何规避内存泄露

`Q-cpp-template-leaks` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-12"></a>

- 讨论函数模板和防止内存泄漏的方法。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术二面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-cpp-template-mechanism"></a>

## C++ 模板的基本机制是什么？

`Q-cpp-template-mechanism` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-08"></a>

- 说明模板背后的机制。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-cpp-virtual-function"></a>

## 解释 C++ 虚函数的作用或机制

`Q-cpp-virtual-function` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　2026-09-25 至 2026-09-25
已知发帖日期范围　2026-11-05 至 2026-11-05

<a id="o-20261208-012-04"></a>

- 原帖列出 C++ 虚函数。（转述） · 中兴 / GPU算子开发 / 秋季招聘 / 其他 · [I-20261208-012](../companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · [来源](https://www.nowcoder.com/feed/main/detail/634456784b3347c395dfac00bc24c0a5)

<a id="q-cpu-gpu-scheduling-bottleneck"></a>

## 当 CPU 调度拖慢 GPU 执行时，如何改善整体吞吐？

`Q-cpu-gpu-scheduling-bottleneck` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-07"></a>

- CPU 和 GPU 并发工作，但 CPU 调度成为瓶颈，怎么改善端到端性能？（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-cross-instance-kv"></a>

## 如何实现跨实例 KV Cache 共享并与引擎调度比较？

`Q-cross-instance-kv` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-15 至 2026-10-15

<a id="o-20261208-004-05"></a>

- 说明跨实例共享 KV 的实现与适用场景，对比 Dynamo 原生调度及性能。（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c) · [追问自](#o-20261208-004-04)

<a id="q-cuda-histogram"></a>

## 设计并优化 CUDA 直方图算子

`Q-cuda-histogram` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-11 至 2026-04-11

<a id="o-20261208-002-06"></a>

- 对 0 到 9 的值计数，讨论全局原子冲突、block 私有共享内存、同步和分区方式。（转述） · 蚂蚁集团 / AI Infra / 暑期实习 / 技术二面 · [I-20261208-002](../companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · [来源](https://www.nowcoder.com/discuss/872459728264183808)

<a id="q-cuda-operator-challenges"></a>

## 开发 CUDA 算子时有哪些实现和性能难点？

`Q-cuda-operator-challenges` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-05-02 至 2026-05-02

<a id="o-20261208-011-02"></a>

- 使用 CUDA 写算子主要会遇到什么问题？（转述） · 寒武纪 / AI infra 日常实习 / 日常实习 / 未明确 · [I-20261208-011](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · [来源](https://www.nowcoder.com/feed/main/detail/7dfe46da13ad4ae8a3dd94c3ca7f5d05)

<a id="q-cuda-rmsnorm"></a>

## 用 CUDA 实现 RMSNorm 算子

`Q-cuda-rmsnorm` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-07"></a>

- 现场编写 CUDA RMSNorm。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-cuda-scan"></a>

## 如何在 CUDA 中实现前缀和（scan）？

`Q-cuda-scan` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-05-02 至 2026-05-02

<a id="o-20261208-011-03"></a>

- 是否用 CUDA 实现过 prefix sum？（转述） · 寒武纪 / AI infra 日常实习 / 日常实习 / 未明确 · [I-20261208-011](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · [来源](https://www.nowcoder.com/feed/main/detail/7dfe46da13ad4ae8a3dd94c3ca7f5d05)

<a id="q-cuda-swiglu"></a>

## 用 CUDA 实现 SwiGLU 算子

`Q-cuda-swiglu` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-09"></a>

- 现场编写 CUDA SwiGLU。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-custom-gemm-cublas"></a>

## 何时选择自写 GEMM，怎样与 cuBLAS 比较？

`Q-custom-gemm-cublas` · 独立面经 1 · 问法 1

技术标签　[Triton、CUTLASS与算子库](../topics/Triton%E3%80%81CUTLASS%E4%B8%8E%E7%AE%97%E5%AD%90%E5%BA%93.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-08"></a>

- 为什么 GEMM 不用 cuBLAS，有没有实测对比，cuBLAS 有稀疏矩阵算子时如何选择？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-data-etl-project"></a>

## 说明过去的数据 ETL 项目经验

`Q-data-etl-project` · 独立面经 1 · 问法 1

技术标签　[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-11-24 至 2026-11-24
已知发帖日期范围　未明确

<a id="o-20261208-007-02"></a>

- 从已有的数据提取、转换与加载流程经验展开讨论。（转述） · NVIDIA / Machine Learning Engineer • Senior-Level / 社会招聘 / 主管面 · [I-20261208-007](../companies/NVIDIA/README.md#i-20261208-007) · [来源](https://www.chillinterview.com/experiences/66547d90-9142-4352-8cb6-1542c7c5cf9e)

<a id="q-distributed-decode-project"></a>

## 解释序列切分层级和分布式 Decode 优化

`Q-distributed-decode-project` · 独立面经 1 · 问法 1

技术标签　[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-11"></a>

- 在哪一层做切分？分布式 Decode 做了什么，吞吐改善多少，和展平调度或 MTP 有何取舍？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions) · [追问自](#o-20261208-005-10)

<a id="q-dqn"></a>

## 讲解 DQN 的基本方法

`Q-dqn` · 独立面经 1 · 问法 1

技术标签　[强化学习](../topics/%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)
已知面试日期范围　2026-09-25 至 2026-09-25
已知发帖日期范围　2026-11-05 至 2026-11-05

<a id="o-20261208-012-06"></a>

- 原帖记录了讲解 DQN，追问细节未明确。（转述） · 中兴 / GPU算子开发 / 秋季招聘 / 其他 · [I-20261208-012](../companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · [来源](https://www.nowcoder.com/feed/main/detail/634456784b3347c395dfac00bc24c0a5)

<a id="q-flashattention-hopper-port"></a>

## 如何把 FlashAttention 移植到 Hopper 并优化？

`Q-flashattention-hopper-port` · 独立面经 1 · 问法 1

技术标签　[FlashAttention与Attention算子](../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-13"></a>

- 了解 Hopper 和 Blackwell 的哪些特性？以 FlashAttention 为例，如何优化旧架构实现的 Hopper 版本？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-flashattention-io"></a>

## FlashAttention 如何减少 HBM 读写？

`Q-flashattention-io` · 独立面经 1 · 问法 1

技术标签　[FlashAttention与Attention算子](../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-09-14 至 2026-09-14

<a id="o-20261208-010-05"></a>

- 解释 FlashAttention 的原理及减少 HBM 访问的方式。（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)

<a id="q-flashattention-online-softmax"></a>

## FlashAttention 如何在分块计算中实现在线 Softmax？

`Q-flashattention-online-softmax` · 独立面经 1 · 问法 1

技术标签　[FlashAttention与Attention算子](../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-006-03"></a>

- 说明 FlashAttention 的计算流程和在线 Softmax 的处理方式。（转述） · 后摩智能 / 大模型量化 / 未明确 / 未明确 · [I-20261209-006](../companies/%E5%90%8E%E6%91%A9%E6%99%BA%E8%83%BD/README.md#i-20261209-006) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-fp16-precision"></a>

## 解释 FP16 低精度表示与推理使用场景

`Q-fp16-precision` · 独立面经 1 · 问法 1

技术标签　[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　2026-09-25 至 2026-09-25
已知发帖日期范围　2026-11-05 至 2026-11-05

<a id="o-20261208-012-03"></a>

- 原帖仅记量化（FP16），提问细节未披露。（转述） · 中兴 / GPU算子开发 / 秋季招聘 / 其他 · [I-20261208-012](../companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · [来源](https://www.nowcoder.com/feed/main/detail/634456784b3347c395dfac00bc24c0a5)

<a id="q-function-pointer"></a>

## 区分返回指针的函数与函数指针

`Q-function-pointer` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　2026-09-25 至 2026-09-25
已知发帖日期范围　2026-11-05 至 2026-11-05

<a id="o-20261208-012-05"></a>

- 指针函数与函数指针。（短摘录） · 中兴 / GPU算子开发 / 秋季招聘 / 其他 · [I-20261208-012](../companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · [来源](https://www.nowcoder.com/feed/main/detail/634456784b3347c395dfac00bc24c0a5)

<a id="q-fusion-benefit"></a>

## 为什么融合算子可以加速推理？

`Q-fusion-benefit` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-02"></a>

- 为什么要做算子融合？（短摘录） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768) · [追问自](#o-20261208-015-01)

<a id="q-gemm-flop"></a>

## 如何计算矩阵乘的运算量？

`Q-gemm-flop` · 独立面经 1 · 问法 1

技术标签　[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-05"></a>

- 对 M×N×K 矩阵乘如何算 FLOPs？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-gemm-implementation"></a>

## 手写 GEMM 矩阵乘

`Q-gemm-implementation` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-13 至 2026-10-13

<a id="o-20261209-002-01"></a>

- 现场实现 GEMM，原帖未披露矩阵尺寸、语言或性能约束。（转述） · 拼多多 / Infra / 未明确 / 技术一面 · [I-20261209-002](../companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md#i-20261209-002) · [来源](https://www.nowcoder.com/feed/main/detail/7f133c2be3684c0ea0a3ca904cf81347?sourceSSR=post)

<a id="q-gemm-register-tile"></a>

## GEMM 为什么给每线程分配一个寄存器 tile？

`Q-gemm-register-tile` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-05-02 至 2026-05-02

<a id="o-20261208-011-01"></a>

- GEMM 为什么往往用每线程 8×8 的计算块？（转述） · 寒武纪 / AI infra 日常实习 / 日常实习 / 未明确 · [I-20261208-011](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · [来源](https://www.nowcoder.com/feed/main/detail/7dfe46da13ad4ae8a3dd94c3ca7f5d05)

<a id="q-gemm-tiling"></a>

## 如何通过分块实现并优化矩阵乘？

`Q-gemm-tiling` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-04"></a>

- 说明矩阵乘的分块实现及如何改善性能。（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-go-channel-debug"></a>

## 检查 Go channel 示例代码的并发问题

`Q-go-channel-debug` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-02"></a>

- 观察给定 channel 代码并指出问题，代码未披露。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-go-gc-barrier"></a>

## 解释 Go GC 与写屏障

`Q-go-gc-barrier` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-03"></a>

- 说明 Go 垃圾回收机制并解释写屏障。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-gpu-acceleration-project"></a>

## 说明项目中的芯片选型与 GPU 加速方案

`Q-gpu-acceleration-project` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-09-25 至 2026-09-25
已知发帖日期范围　2026-11-05 至 2026-11-05

<a id="o-20261208-012-01"></a>

- 使用了什么芯片，GPU 加速是怎样实现的？（转述） · 中兴 / GPU算子开发 / 秋季招聘 / 其他 · [I-20261208-012](../companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · [来源](https://www.nowcoder.com/feed/main/detail/634456784b3347c395dfac00bc24c0a5)

<a id="q-gpu-autoscaling"></a>

## 怎样为推理服务做弹性扩缩容和 GPU 资源管理？

`Q-gpu-autoscaling` · 独立面经 1 · 问法 1

技术标签　[GPU集群与任务调度](../topics/GPU%E9%9B%86%E7%BE%A4%E4%B8%8E%E4%BB%BB%E5%8A%A1%E8%B0%83%E5%BA%A6.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-03"></a>

- 从产品角度谈弹性伸缩策略，并说明如何管理 GPU。（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944282956095320064) · [追问自](#o-20261208-003-02)

<a id="q-gpu-backend-translation"></a>

## 怎样评估 CUDA 代码迁移到另一加速卡的效果？

`Q-gpu-backend-translation` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-03"></a>

- 说出实际使用的加速卡和代际，讨论转换工具质量及自己写 kernel 的经验。（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-gpu-cpu-ssd-tiered-storage"></a>

## 如何设计 GPU、CPU 与 SSD 的分级存储？

`Q-gpu-cpu-ssd-tiered-storage` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-009-01"></a>

- 设计请求持续到来的分级存储，说明数据分层方式和显存已满时的迁出或淘汰策略。（转述） · 字节跳动 / 搜广推 Infra / 未明确 / 技术一面 · [I-20261209-009](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-009) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-gpu-dcu-architecture"></a>

## GPU 和 DCU 的底层架构有哪些差异？

`Q-gpu-dcu-architecture` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-01"></a>

- 结合项目比较 GPU 与 DCU 的硬件架构。（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-gpu-register-spills"></a>

## 寄存器溢出怎样影响 GPU 性能？

`Q-gpu-register-spills` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-004-02"></a>

- 性能分析讨论中涉及寄存器溢出。（转述） · AMD / Software Engineer / 未明确 / 其他 · [I-20261209-004](../companies/AMD/README.md#i-20261209-004) · [来源](https://prachub.com/interview-experiences/amd-software-engineer-interview-experience-gpu-systems-inference-and-an-offer)

<a id="q-gpu-speedup-model"></a>

## 如何建模预测应用从 CPU 迁移到 GPU 的加速比？

`Q-gpu-speedup-model` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　2026-11-24 至 2026-11-24
已知发帖日期范围　未明确

<a id="o-20261208-007-01"></a>

- 设计一个模型，预测将既有 CPU 应用迁移到 GPU 后会加速多少。（转述） · NVIDIA / Machine Learning Engineer • Senior-Level / 社会招聘 / 主管面 · [I-20261208-007](../companies/NVIDIA/README.md#i-20261208-007) · [来源](https://www.chillinterview.com/experiences/66547d90-9142-4352-8cb6-1542c7c5cf9e)

<a id="q-gpu-stall-diagnosis"></a>

## 如何区分与定位 GPU stall 的原因？

`Q-gpu-stall-diagnosis` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-06"></a>

- 如果指标出现停顿，如何区分类型并定位原因？（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c) · [追问自](#o-20261209-005-05)

<a id="q-gpu-transpose-performance"></a>

## 如何优化 GPU 矩阵转置的性能？

`Q-gpu-transpose-performance` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-004-03"></a>

- 现场讨论矩阵转置性能；题目约束未披露。（转述） · AMD / Software Engineer / 未明确 / 其他 · [I-20261209-004](../companies/AMD/README.md#i-20261209-004) · [来源](https://prachub.com/interview-experiences/amd-software-engineer-interview-experience-gpu-systems-inference-and-an-offer)

<a id="q-graph-fusion-selection"></a>

## 如何从计算图选择适合融合的算子链？

`Q-graph-fusion-selection` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-11 至 2026-04-11

<a id="o-20261208-002-03"></a>

- 怎样挑选适合融合的算子串？有其他分支依赖中间节点时如何处理？（转述） · 蚂蚁集团 / AI Infra / 暑期实习 / 技术二面 · [I-20261208-002](../companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · [来源](https://www.nowcoder.com/discuss/872459728264183808) · [追问自](#o-20261208-002-01)

<a id="q-graph-generalization"></a>

## 如何验证计算图优化能推广到其他工作负载？

`Q-graph-generalization` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-02"></a>

- 优化是否绑定到固定计算图？模型结构和依赖关系是否静态？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859) · [追问自](#o-20261208-013-01)

<a id="q-hessian-and-rank"></a>

## Hessian 有什么用途，怎样理解矩阵的秩？

`Q-hessian-and-rank` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-06"></a>

- 谈矩阵知识时，先问 Hessian 的用途，随后问秩。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-heterogeneous-inference"></a>

## 如何理解国产异构算力推理适配？

`Q-heterogeneous-inference` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-02"></a>

- 谈谈对原生算力和异构算力实践的理解。（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944282956095320064) · [追问自](#o-20261208-003-01)

<a id="q-ilp-vs-tlp"></a>

## ILP 与 TLP 各指什么？

`Q-ilp-vs-tlp` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-007-01"></a>

- 解释指令级并行与线程级并行。（转述） · 腾讯 / 推理 / 未明确 / 未明确 · [I-20261209-007](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261209-007) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-inference-benchmark-design"></a>

## 如何设计可复现的推理性能对照实验？

`Q-inference-benchmark-design` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-11"></a>

- 定位瓶颈后，怎样设计推理优化实验？（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944283905056665600?sourceSSR=%E5%85%B6%E4%BB%96) · [追问自](#o-20261208-003-10)

<a id="q-inference-cost-reduction"></a>

## 可以用哪些手段降低大模型推理成本？

`Q-inference-cost-reduction` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-01"></a>

- 说明对推理框架岗位的理解，列举降低推理服务成本的做法。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-java-garbage-collection"></a>

## 比较 Java 的垃圾回收器和算法

`Q-java-garbage-collection` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-07"></a>

- 列举 Java 的垃圾回收器和回收算法。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-java-integer-cache"></a>

## Java Integer 的缓存边界如何影响对象行为？

`Q-java-integer-cache` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-06"></a>

- 对比 Integer 127 和 128。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-java-lock-upgrade"></a>

## 解释 Java 锁升级的底层机制

`Q-java-lock-upgrade` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-05"></a>

- Java 锁升级怎么实现？（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-kernel-overlap"></a>

## 什么条件允许两个算子并发或重叠执行？

`Q-kernel-overlap` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-06"></a>

- 两个算子要并发或重叠，怎么设基准、设前提并归因原实现没有并行？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-kernel-prefetch"></a>

## 怎样验证算子预取带来的收益？

`Q-kernel-prefetch` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-11"></a>

- 算子中是否做过 prefetch，效果如何？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-kubernetes-architecture"></a>

## 说明 Kubernetes 的架构与容器基础

`Q-kubernetes-architecture` · 独立面经 1 · 问法 1

技术标签　[GPU集群与任务调度](../topics/GPU%E9%9B%86%E7%BE%A4%E4%B8%8E%E4%BB%BB%E5%8A%A1%E8%B0%83%E5%BA%A6.md)、[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-01"></a>

- 了解 Kubernetes 哪些组件与容器知识？（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-kv-management"></a>

## 怎样设计并适配不同模型架构的 KV Cache 管理？

`Q-kv-management` · 独立面经 1 · 问法 1

技术标签　[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-02"></a>

- 介绍 KV Cache 管理方案，如何适配新架构？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions) · [追问自](#o-20261208-005-01)

<a id="q-linked-list-hardware-prefetch"></a>

## 如何在不改变算法复杂度的情况下加速链表处理？

`Q-linked-list-hardware-prefetch` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-009-03"></a>

- 给出线性解法后，追问能否利用硬件特性压缩实际运行时间，面试官提示预取。（转述） · 字节跳动 / 搜广推 Infra / 未明确 / 技术一面 · [I-20261209-009](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-009) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-linked-list-shift"></a>

## 实现链表平移

`Q-linked-list-shift` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-06-25 至 2026-06-25

<a id="o-20261209-003-05"></a>

- 现场投屏写链表平移，公开转录未披露方向、步数等具体限制。（转述） · 华为 / AI 算子开发 / 暑期实习 / 技术一面 · [I-20261209-003](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-003) · [来源](https://mianstack.com/interview/mj-nc-2026-1113/?view=questions)

<a id="q-little-law-gpu"></a>

## 如何用 Little’s Law 分析 GPU 访存延迟？

`Q-little-law-gpu` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-05-02 至 2026-05-02

<a id="o-20261208-011-05"></a>

- 结合 Little’s Law 讨论访存延迟与计算延迟的关系。（转述） · 寒武纪 / AI infra 日常实习 / 日常实习 / 未明确 · [I-20261208-011](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · [来源](https://www.nowcoder.com/feed/main/detail/7dfe46da13ad4ae8a3dd94c3ca7f5d05)

<a id="q-llvm-pass-implementation"></a>

## LLVM Pass 的基本实现流程是什么？

`Q-llvm-pass-implementation` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-02"></a>

- 是否接触过 LLVM，在何处写过 Pass，大致怎样实现？（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-lru-cache"></a>

## 实现 O(1) LRU Cache

`Q-lru-cache` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-14"></a>

- 手写 LRU Cache 并解释为什么是 O(1)。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-mha-mechanism"></a>

## 口述多头注意力的计算过程

`Q-mha-mechanism` · 独立面经 1 · 问法 1

技术标签　[FlashAttention与Attention算子](../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[大模型架构](../topics/%E5%A4%A7%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-11"></a>

- 口述 multi-head attention。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-min-jumps-with-forbidden-positions"></a>

## 怎样绕开禁点，用固定前进与后退步长到达目标？

`Q-min-jumps-with-forbidden-positions` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-19 至 2026-10-19

<a id="o-20261209-012-02"></a>

- 从 0 到 x，每次向右 a 步或向左 b 步，不能到负坐标或禁点，求最少步数。（转述） · 华为 / AI Infra / 秋季招聘 / 技术二面 · [I-20261209-012](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-012) · [来源](https://www.nowcoder.com/discuss/941801097880952832)

<a id="q-mtp-decoding"></a>

## 解释 MTP 的基本思路

`Q-mtp-decoding` · 独立面经 1 · 问法 1

技术标签　[投机解码、剪枝与蒸馏](../topics/%E6%8A%95%E6%9C%BA%E8%A7%A3%E7%A0%81%E3%80%81%E5%89%AA%E6%9E%9D%E4%B8%8E%E8%92%B8%E9%A6%8F.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-06"></a>

- 介绍 Multi-Token Prediction。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-nsight-metrics"></a>

## 怎样用 Nsight 选择指标并决定优化方向？

`Q-nsight-metrics` · 独立面经 1 · 问法 1

技术标签　[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-10-14 至 2026-10-14
已知发帖日期范围　2026-10-16 至 2026-10-16

<a id="o-20261208-001-05"></a>

- 怎样使用 Nsight，关注哪些指标，如何把结果转成优化动作？（转述） · 思朗科技 / 算子开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-001](../companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · [来源](https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64) · [追问自](#o-20261208-001-04)

<a id="q-numa-openmp-tuning"></a>

## 怎样定位并减少跨 NUMA 的 CPU 性能损失？

`Q-numa-openmp-tuning` · 独立面经 1 · 问法 1

技术标签　[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-03"></a>

- CPU 优化遇到跨 NUMA 降速时怎么处理，项目里又如何使用 OpenMP？（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-nvidia-gen-arch"></a>

## 比较 Ampere、Hopper、Blackwell 的指令与数据通路

`Q-nvidia-gen-arch` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-15 至 2026-10-15

<a id="o-20261208-004-02"></a>

- 三代架构如何演进 TMA、Tensor Memory、异步调度和低精度支持？（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c)

<a id="q-onnx-rknn-graph"></a>

## ONNX 转 RKNN 时可以做哪些图优化？

`Q-onnx-rknn-graph` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-09-14 至 2026-09-14

<a id="o-20261208-010-01"></a>

- 至少列举三种 ONNX 转 RKNN 过程中常见的图优化。（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)

<a id="q-open-source-contribution"></a>

## 介绍开源项目经历和参与内容

`Q-open-source-contribution` · 独立面经 1 · 问法 1

技术标签　[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-05-02 至 2026-05-02

<a id="o-20261208-011-06"></a>

- 说明参与过的开源项目。（转述） · 寒武纪 / AI infra 日常实习 / 日常实习 / 未明确 · [I-20261208-011](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · [来源](https://www.nowcoder.com/feed/main/detail/7dfe46da13ad4ae8a3dd94c3ca7f5d05)

<a id="q-operator-familiarity"></a>

## 你熟悉哪些 AI 算子？

`Q-operator-familiarity` · 独立面经 1 · 问法 1

技术标签　[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-11"></a>

- 简述你熟悉的 AI 算子。（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术二面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-palindrome-partitioning"></a>

## 找出字符串的所有回文分割方案

`Q-palindrome-partitioning` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-010-03"></a>

- 用 C++ 完成 LeetCode 131，返回最多 16 个小写字母组成的字符串的所有合法分割。（转述） · 阿里巴巴 / 推理 / 未明确 / 未明确 · [I-20261209-010](../companies/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4/README.md#i-20261209-010) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-pandas-joins"></a>

## 使用 Pandas 完成数据处理与连接

`Q-pandas-joins` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　2026-11-24 至 2026-11-24
已知发帖日期范围　未明确

<a id="o-20261208-007-03"></a>

- 现场技术轮围绕 Pandas 数据处理和 join，公开资料未给数据或完整题面。（转述） · NVIDIA / Machine Learning Engineer • Senior-Level / 社会招聘 / 其他 · [I-20261208-007](../companies/NVIDIA/README.md#i-20261208-007) · [来源](https://www.chillinterview.com/experiences/66547d90-9142-4352-8cb6-1542c7c5cf9e)

<a id="q-parameter-server-feature-storage"></a>

## 推荐系统离散特征与 KV 存储如何使用参数服务器？

`Q-parameter-server-feature-storage` · 独立面经 1 · 问法 1

技术标签　[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-009-02"></a>

- 在搜广推离散特征和 KV 存储的讨论中，面试官问对参数服务器的了解。（转述） · 字节跳动 / 搜广推 Infra / 未明确 / 技术一面 · [I-20261209-009](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-009) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-paxos-consensus"></a>

## 解释 Paxos 一致性协议

`Q-paxos-consensus` · 独立面经 1 · 问法 1

技术标签　[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-10"></a>

- 说明 Paxos。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-pd-simulation"></a>

## 如何用仿真指导推理并行与 PD 配比？

`Q-pd-simulation` · 独立面经 1 · 问法 1

技术标签　[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-15 至 2026-10-15

<a id="o-20261208-004-06"></a>

- 说明 TILE Cache 仿真的搭建、优化以及如何基于仿真给出并行配置和 PD 配比。（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c)

<a id="q-performance-gap"></a>

## 如何拆解实测与目标之间的性能差距？

`Q-performance-gap` · 独立面经 1 · 问法 1

技术标签　[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-11 至 2026-04-11

<a id="o-20261208-002-02"></a>

- 单算子和融合优化后仍未达到目标，剩余差距来自什么？（转述） · 蚂蚁集团 / AI Infra / 暑期实习 / 技术二面 · [I-20261208-002](../companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · [来源](https://www.nowcoder.com/discuss/872459728264183808) · [追问自](#o-20261208-002-01)

<a id="q-pipeline-gpu-utilization"></a>

## 如何提高流水线并行训练中各 GPU 的利用率？

`Q-pipeline-gpu-utilization` · 独立面经 1 · 问法 1

技术标签　[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-13 至 2026-10-13

<a id="o-20261209-002-04"></a>

- 给定 PP 训练场景，怎样提高串行阶段中几张 GPU 的负载？（转述） · 拼多多 / Infra / 未明确 / 技术二面 · [I-20261209-002](../companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md#i-20261209-002) · [来源](https://www.nowcoder.com/feed/main/detail/7f133c2be3684c0ea0a3ca904cf81347?sourceSSR=post) · [追问自](#o-20261209-002-03)

<a id="q-prefix-cache"></a>

## 解释推理引擎如何做前缀缓存

`Q-prefix-cache` · 独立面经 1 · 问法 1

技术标签　[Chunked Prefill与CUDA Graph](../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-09"></a>

- 介绍 Prefix Cache。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768) · [追问自](#o-20261208-015-07)

<a id="q-profiling-tool-selection"></a>

## 性能调优中如何选择工具和指标？

`Q-profiling-tool-selection` · 独立面经 1 · 问法 1

技术标签　[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-05"></a>

- 平常靠哪些工具做性能调优，最先观察什么？（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-ptq-vs-qat"></a>

## PTQ 和 QAT 的基本方法有何区别？

`Q-ptq-vs-qat` · 独立面经 1 · 问法 1

技术标签　[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-010-02"></a>

- 分别解释训练后量化与量化感知训练。（转述） · 阿里巴巴 / 推理 / 未明确 / 未明确 · [I-20261209-010](../companies/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4/README.md#i-20261209-010) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-ptx-familiarity"></a>

## 说明对 PTX 的了解

`Q-ptx-familiarity` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-14"></a>

- 是否接触过 PTX？（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术二面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-pytorch-dispatch"></a>

## 解释 PyTorch Dispatch 和 kernel 选择过程

`Q-pytorch-dispatch` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-12"></a>

- 描述 PyTorch Dispatch 机制及 kernel 选择全流程。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-pytorch-tensorflow-comparison"></a>

## PyTorch 和 TensorFlow 的主要区别是什么？

`Q-pytorch-tensorflow-comparison` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-03"></a>

- 对比 PyTorch 和 TensorFlow。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-quantization-methods"></a>

## 说明模型量化的类型、原理和作用

`Q-quantization-methods` · 独立面经 1 · 问法 1

技术标签　[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-05"></a>

- 介绍量化的种类、机制及收益。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-quicksort-iterative"></a>

## 如何把递归快速排序改为迭代？

`Q-quicksort-iterative` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-10-12 至 2026-10-12

<a id="o-20261208-006-01"></a>

- 说明快速排序原理，将递归版本改成循环时要考虑什么？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post)

<a id="q-radix-prefix-cache-comparison"></a>

## SGLang RadixAttention 与 vLLM 前缀缓存如何比较？

`Q-radix-prefix-cache-comparison` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[Chunked Prefill与CUDA Graph](../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)、[KV Cache与动态批处理](../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-09"></a>

- 在前缀 KV 复用上，SGLang RadixAttention 和 vLLM prefix caching 有什么关系？（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944283905056665600?sourceSSR=%E5%85%B6%E4%BB%96)

<a id="q-request-packet-log-triage"></a>

## 如何结合抓包和服务日志定位请求异常？

`Q-request-packet-log-triage` · 独立面经 1 · 问法 1

技术标签　[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-09"></a>

- 请求没到服务端时如何抓包定位？出现 HTTP 500 时能否通过日志排查？（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post) · [追问自](#o-20261209-001-04)

<a id="q-ring-allreduce-straggler"></a>

## 异构节点出现慢卡时怎样降低 Ring AllReduce 尾延迟？

`Q-ring-allreduce-straggler` · 独立面经 1 · 问法 1

技术标签　[GPU集群与任务调度](../topics/GPU%E9%9B%86%E7%BE%A4%E4%B8%8E%E4%BB%BB%E5%8A%A1%E8%B0%83%E5%BA%A6.md)、[集合通信与RDMA](../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-11-27 至 2026-11-27
已知发帖日期范围　2026-11-28 至 2026-11-28

<a id="o-20261209-013-03"></a>

- 慢节点放大集合通信尾部延迟时，分别给出算法和调度层的处理方向。（转述） · MiniMax / 大模型算法 / 未明确 / 技术二面 · [I-20261209-013](../companies/MiniMax/README.md#i-20261209-013) · [来源](https://sspjob.com/posts/p_5789459f2c84)

<a id="q-role-fit"></a>

## 解释对不同推理工程层次的岗位偏好

`Q-role-fit` · 独立面经 1 · 问法 1

技术标签　[职业规划、主管面与HR面](../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)
已知面试日期范围　2026-10-26 至 2026-10-26
已知发帖日期范围　2026-10-26 至 2026-10-26

<a id="o-20261208-003-05"></a>

- 底层引擎、云原生弹性服务、上层 API 和产品，哪层与你更契合？（转述） · 科大讯飞 / AI研究算法工程师 - 大模型推理 Infra 方向 / 秋季招聘 / 技术一面 · [I-20261208-003](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · [来源](https://www.nowcoder.com/discuss/944282956095320064)

<a id="q-shared-bank-conflict"></a>

## 怎样识别并避免 shared memory bank conflict？

`Q-shared-bank-conflict` · 独立面经 1 · 问法 2

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2026-05-02

<a id="o-20261208-008-04"></a>

- 共享内存的 bank conflict 是什么，应如何解决？（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)
<a id="o-20261208-011-04"></a>

- 解释 bank conflict，并说明有哪些缓解手段。（转述） · 寒武纪 / AI infra 日常实习 / 日常实习 / 未明确 · [I-20261208-011](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · [来源](https://www.nowcoder.com/feed/main/detail/7dfe46da13ad4ae8a3dd94c3ca7f5d05)

<a id="q-simd-vectorization"></a>

## 怎样利用 SIMD 做 CPU 算子向量化？

`Q-simd-vectorization` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-10"></a>

- 在 CPU 上写算子时如何用 SIMD 向量化？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-simt-divergence"></a>

## GPU SIMT 如何处理分支发散？

`Q-simt-divergence` · 独立面经 1 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-09-14 至 2026-09-14

<a id="o-20261208-010-07"></a>

- 介绍 SIMT 的特点，线程遇到分支发散时发生什么？（转述） · 字节跳动 / AI Infra / 大模型部署 / 校园招聘 / 技术一面 · [I-20261208-010](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · [来源](https://www.nowcoder.com/discuss/929137039063121920)

<a id="q-softmax-optimization"></a>

## 如何优化 Softmax 算子的性能？

`Q-softmax-optimization` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-11-19 至 2026-11-19
已知发帖日期范围　2026-11-19 至 2026-11-19

<a id="o-20261208-013-12"></a>

- 如果要提高 Softmax 效率，会从哪里着手？（转述） · 科大讯飞 / 算子（原帖标题用语） / 秋季招聘 / 技术一面 · [I-20261208-013](../companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · [来源](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859)

<a id="q-split-intervals-by-endpoints"></a>

## 按端点把重叠区间拆成可重组的片段

`Q-split-intervals-by-endpoints` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-008-01"></a>

- 拆出内部互不重叠、允许共用端点的片段，覆盖原区间的并集，每个输入区间可由连续片段重新拼出。面试官提示借助有序的端点序列做线性扫描。（转述） · 地平线 / 编译器 / 未明确 / 技术一面 · [I-20261209-008](../companies/%E5%9C%B0%E5%B9%B3%E7%BA%BF/README.md#i-20261209-008) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-spmv-vs-gemm"></a>

## SpMV 和 GEMM 的计算及访存特点有什么不同？

`Q-spmv-vs-gemm` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-09-02 至 2026-09-02

<a id="o-20261209-005-02"></a>

- 说说稀疏矩阵向量乘和稠密矩阵乘的特性。（转述） · 沐曦 / AI 工程师 / 秋季招聘 / 技术一面 · [I-20261209-005](../companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c)

<a id="q-sql-deep-pagination"></a>

## 如何解决 SQL 深分页并解释游标方案的限制？

`Q-sql-deep-pagination` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-11"></a>

- 给出一段深分页 SQL，解释问题与改法；游标分页有什么局限？（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-stack-vs-heap"></a>

## 比较程序运行时的栈和堆

`Q-stack-vs-heap` · 独立面经 1 · 问法 1

技术标签　[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-06-25 至 2026-06-25

<a id="o-20261209-003-04"></a>

- 请比较栈和堆；作者说明当时对提问含义存在误解。（转述） · 华为 / AI 算子开发 / 暑期实习 / 技术一面 · [I-20261209-003](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-003) · [来源](https://mianstack.com/interview/mj-nc-2026-1113/?view=questions)

<a id="q-swap-singly-linked-nodes"></a>

## 交换单链表中的两个节点

`Q-swap-singly-linked-nodes` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-10"></a>

- 现场写代码交换两个节点，原帖未给出完整输入条件。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-tcp-congestion-control"></a>

## 解释 TCP 拥塞控制

`Q-tcp-congestion-control` · 独立面经 1 · 问法 1

技术标签　[Linux、操作系统与网络](../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-11-27 至 2026-11-27

<a id="o-20261209-001-08"></a>

- 说明 TCP 的拥塞控制。（转述） · 字节跳动 / 后端（AI 算力 Infra） / 秋季招聘 / 技术一面 · [I-20261209-001](../companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · [来源](https://www.nowcoder.com/discuss/955959964890058752?sourceSSR=post)

<a id="q-top-k-partition"></a>

## 如何用划分法求最大的 K 个元素？

`Q-top-k-partition` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-004-04"></a>

- 做一道 Top-K 题；候选人使用堆后，面试官继续讨论划分解法。（转述） · AMD / Software Engineer / 未明确 / 其他 · [I-20261209-004](../companies/AMD/README.md#i-20261209-004) · [来源](https://prachub.com/interview-experiences/amd-software-engineer-interview-experience-gpu-systems-inference-and-an-offer)

<a id="q-torch-compile-cuda-graph-topics"></a>

## 解释 PyTorch 编译和 CUDA Graph

`Q-torch-compile-cuda-graph-topics` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[Chunked Prefill与CUDA Graph](../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-13"></a>

- 二面问到 PyTorch 编译与 CUDA Graph，具体边界未披露。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术二面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-torch-compile-dynamo"></a>

## 解释 torch.compile、Dynamo、Inductor 与 CUDA Graph 的关系

`Q-torch-compile-dynamo` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[Chunked Prefill与CUDA Graph](../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-13"></a>

- 说明 Dynamo、Inductor 的职责，以及 CUDA Graph 怎么配合 PyTorch 编译优化。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-tp-output-collectives"></a>

## 张量并行下不同模块如何合并结果？

`Q-tp-output-collectives` · 独立面经 1 · 问法 1

技术标签　[集合通信与RDMA](../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-10"></a>

- TP 拆分后，如何把不同模块的结果合并起来？（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-training-70b-parallel-plan"></a>

## 如何设计 64 张 A100 训练 70B 模型的并行方案？

`Q-training-70b-parallel-plan` · 独立面经 1 · 问法 1

技术标签　[GPU集群与任务调度](../topics/GPU%E9%9B%86%E7%BE%A4%E4%B8%8E%E4%BB%BB%E5%8A%A1%E8%B0%83%E5%BA%A6.md)、[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[系统设计](../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)
已知面试日期范围　2026-11-27 至 2026-11-27
已知发帖日期范围　2026-11-28 至 2026-11-28

<a id="o-20261209-013-01"></a>

- 为 64 卡 A100 训练 70B 配置 PP、TP、DP 和 ZeRO，并说明出现什么量化指标就应更换方案。（转述） · MiniMax / 大模型算法 / 未明确 / 技术二面 · [I-20261209-013](../companies/MiniMax/README.md#i-20261209-013) · [来源](https://sspjob.com/posts/p_5789459f2c84)

<a id="q-training-inference-accelerators"></a>

## 你了解哪些用于训练和推理的算力硬件？

`Q-training-inference-accelerators` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[国产GPU、NPU与模型适配](../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-19 至 2026-10-19

<a id="o-20261209-012-03"></a>

- 主管面聊对不同算力硬件的了解。（转述） · 华为 / AI Infra / 秋季招聘 / 主管面 · [I-20261209-012](../companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-012) · [来源](https://www.nowcoder.com/discuss/941801097880952832)

<a id="q-training-memory-components"></a>

## 训练中显存由哪些数据占用？

`Q-training-memory-components` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-13 至 2026-10-13

<a id="o-20261209-002-05"></a>

- 列举训练时的显存占用项。（转述） · 拼多多 / Infra / 未明确 / 技术二面 · [I-20261209-002](../companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md#i-20261209-002) · [来源](https://www.nowcoder.com/feed/main/detail/7f133c2be3684c0ea0a3ca904cf81347?sourceSSR=post)

<a id="q-training-optimization-basics"></a>

## 模型训练怎样寻找较好的极值？

`Q-training-optimization-basics` · 独立面经 1 · 问法 1

技术标签　[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-11-15 至 2024-11-15

<a id="o-20261209-011-05"></a>

- 描述训练过程，说明如何寻找极值及怎么处理陷入局部最优的问题。（转述） · 摩尔线程 / 深度学习平台开发 / 未明确 / 技术一面 · [I-20261209-011](../companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · [来源](https://www.nowcoder.com/discuss/686893630484742144)

<a id="q-triton-accuracy-debug"></a>

## 如何定位 Triton kernel 精度异常？

`Q-triton-accuracy-debug` · 独立面经 1 · 问法 1

技术标签　[Triton、CUTLASS与算子库](../topics/Triton%E3%80%81CUTLASS%E4%B8%8E%E7%AE%97%E5%AD%90%E5%BA%93.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-16"></a>

- Triton 算子精度出现异常时从哪里排查？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-triton-tilelang"></a>

## 比较 Triton 与 TileLang 的编程抽象

`Q-triton-tilelang` · 独立面经 1 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[Triton、CUTLASS与算子库](../topics/Triton%E3%80%81CUTLASS%E4%B8%8E%E7%AE%97%E5%AD%90%E5%BA%93.md)
已知面试日期范围　2026-09-02 至 2026-09-02
已知发帖日期范围　2026-10-12 至 2026-10-12

<a id="o-20261208-006-05"></a>

- 怎样理解 Triton、TileLang 提供的编程抽象？（转述） · 曦望 / AI 编译器开发工程师 / 秋季招聘 / 技术一面 · [I-20261208-006](../companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · [来源](https://www.nowcoder.com/feed/main/detail/2984321b67ca4e3e876f5fcd2d1de123?sourceSSR=post) · [追问自](#o-20261208-006-04)

<a id="q-twin-prime-pairs"></a>

## 输出上界以内所有孪生质数对

`Q-twin-prime-pairs` · 独立面经 1 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-007-05"></a>

- 输入正整数 N，输出两个数均不超过 N、差为 2 的所有质数对。（转述） · 腾讯 / 推理 / 未明确 / 未明确 · [I-20261209-007](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261209-007) · [来源](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)

<a id="q-uniform-quantization"></a>

## 比较均匀与非均匀量化的部署与硬件代价

`Q-uniform-quantization` · 独立面经 1 · 问法 1

技术标签　[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-11 至 2026-04-11

<a id="o-20261208-002-05"></a>

- 均匀、非均匀量化怎样取舍，如何考虑计算、额外量化参数和硬件路径？（转述） · 蚂蚁集团 / AI Infra / 暑期实习 / 技术二面 · [I-20261208-002](../companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · [来源](https://www.nowcoder.com/discuss/872459728264183808) · [追问自](#o-20261208-002-04)

<a id="q-variable-length-scheduling"></a>

## 怎样优化流水线调度与不等长请求？

`Q-variable-length-scheduling` · 独立面经 1 · 问法 1

技术标签　[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[PD分离与推理调度](../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-10"></a>

- 解释流水线调度的动机、延时预测方案、如何统一调度多用户不等长序列。（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术二面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-vllm-request-flow"></a>

## 解释 vLLM 架构、请求链路与版本差异

`Q-vllm-request-flow` · 独立面经 1 · 问法 1

技术标签　[推理框架](../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-16 至 2026-04-16

<a id="o-20261208-015-07"></a>

- 描述 vLLM 中的请求流转，并比较 V0 与 V1。（转述） · 寒武纪 / AIGC推理框架研发工程师 / 春季招聘 / 技术一面 · [I-20261208-015](../companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · [来源](https://www.nowcoder.com/discuss/874315356406304768)

<a id="q-w4a4-sparse-kernel"></a>

## 怎样实现和调优 W4A4 稀疏推理 kernel？

`Q-w4a4-sparse-kernel` · 独立面经 1 · 问法 1

技术标签　[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-15 至 2026-10-15

<a id="o-20261208-004-07"></a>

- 讨论基于 WMMA 的适配、量化精度、每四个 Tile 共用一个 Bitmap、key 拆分、双缓冲、LSBD 与 M16N8K64 分块。（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c)

<a id="q-w8a8-w4a16"></a>

## 解释 W8A8 与 W4A16 以及保留激活精度的取舍

`Q-w8a8-w4a16` · 独立面经 1 · 问法 1

技术标签　[模型量化](../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-04-11 至 2026-04-11

<a id="o-20261208-002-04"></a>

- W8A8、W4A16 分别指什么？权重降到 4 bit 后为什么部分场景仍用高精度激活？（转述） · 蚂蚁集团 / AI Infra / 暑期实习 / 技术二面 · [I-20261208-002](../companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · [来源](https://www.nowcoder.com/discuss/872459728264183808)

<a id="q-wgmma-umma"></a>

## 对比 Hopper WGMMA 与 Blackwell UMMA 的执行粒度

`Q-wgmma-umma` · 独立面经 1 · 问法 1

技术标签　[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-15 至 2026-10-15

<a id="o-20261208-004-03"></a>

- 比较 WGMMA 与 UMMA 的参与线程及 scale factor 在张量内存的应用。（转述） · 腾讯 / AI Infra / 未明确 / 技术二面 · [I-20261208-004](../companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · [来源](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c) · [追问自](#o-20261208-004-02)

<a id="q-zero-communication-memory"></a>

## 对比 ZeRO-2、ZeRO-3 的通信和显存开销

`Q-zero-communication-memory` · 独立面经 1 · 问法 1

技术标签　[集合通信与RDMA](../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)
已知面试日期范围　未明确
已知发帖日期范围　2026-10-01 至 2026-10-01

<a id="o-20261208-005-05"></a>

- DeepSpeed ZeRO-2 与 ZeRO-3 分别引入哪些通信，能节省多少显存？（转述） · 滴滴 / AI Infra 算法岗 / 未明确 / 技术一面 · [I-20261208-005](../companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · [来源](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions)

<a id="q-zero3-long-seq-diagnosis"></a>

## ZeRO-3 长序列训练吞吐下降时怎样定位瓶颈？

`Q-zero3-long-seq-diagnosis` · 独立面经 1 · 问法 1

技术标签　[集合通信与RDMA](../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[分布式并行](../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　2026-11-27 至 2026-11-27
已知发帖日期范围　2026-11-28 至 2026-11-28

<a id="o-20261209-013-02"></a>

- 设计实验拆分通信等待、显存碎片和重计算的开销，说明优先处理哪个环节。（转述） · MiniMax / 大模型算法 / 未明确 / 技术二面 · [I-20261209-013](../companies/MiniMax/README.md#i-20261209-013) · [来源](https://sspjob.com/posts/p_5789459f2c84)

<a id="q-cpp-nms"></a>

## 用 C++ 实现非极大值抑制（NMS）

`Q-cpp-nms` · 独立面经 0 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[C、C++、Python 与计算机基础](../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-11"></a>

- 用 C++ 写 NMS。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-cuda-default-stream"></a>

## 解释 CUDA default stream 的语义和限制

`Q-cuda-default-stream` · 独立面经 0 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-03"></a>

- default stream 是什么，有哪些需要注意的问题？（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-cuda-kernel-debug"></a>

## 如何调试 CUDA kernel？

`Q-cuda-kernel-debug` · 独立面经 0 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[性能分析](../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-06"></a>

- 遇到 CUDA kernel 问题时如何 debug？（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-cuda-launch-sizing"></a>

## 如何选择 CUDA block size 与 grid size？

`Q-cuda-launch-sizing` · 独立面经 0 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-02"></a>

- CUDA block 和 grid 的尺寸应如何确定？（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-cuda-reduction"></a>

## 用 CUDA 实现归约（reduction）

`Q-cuda-reduction` · 独立面经 0 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-09"></a>

- 现场实现 CUDA 归约。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-cuda-threadfence"></a>

## `threadfence` 有什么作用？

`Q-cuda-threadfence` · 独立面经 0 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-05"></a>

- 说明 CUDA threadfence 的用途。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-cuda-transpose"></a>

## 用 CUDA 实现矩阵转置

`Q-cuda-transpose` · 独立面经 0 · 问法 1

技术标签　[现场编程与算法题](../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-10"></a>

- 编写 CUDA 矩阵转置 kernel。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-gpu-ptx-sass"></a>

## PTX 和 SASS 有什么区别？

`Q-gpu-ptx-sass` · 独立面经 0 · 问法 1

技术标签　[AI编译器](../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[GPU硬件架构](../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-08"></a>

- 说明 PTX 与 SASS 的区别。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)

<a id="q-hr-ai-role"></a>

## 你怎样看待 AI 工具对算子开发岗位的影响？

`Q-hr-ai-role` · 独立面经 0 · 问法 1

技术标签　[职业规划、主管面与HR面](../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)、[GPU算子开发](../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-014-04"></a>

- 谈 AI 会改变算子开发的哪些工作。（转述） · 未明确 / 算子岗 / 秋季招聘 / HR 面 · [I-20261209-014](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261209-014) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/d33905551cde4a58984fa8d48c45656f)

<a id="q-hr-course-project"></a>

## 怎样概述简历里的课程项目？

`Q-hr-course-project` · 独立面经 0 · 问法 1

技术标签　[职业规划、主管面与HR面](../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)、[项目经历与工程能力](../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-014-01"></a>

- 请用简短时间介绍一个课程项目。（转述） · 未明确 / 算子岗 / 秋季招聘 / HR 面 · [I-20261209-014](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261209-014) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/d33905551cde4a58984fa8d48c45656f)

<a id="q-hr-initiative-example"></a>

## 举例说明你如何主动推动一件事

`Q-hr-initiative-example` · 独立面经 0 · 问法 1

技术标签　[职业规划、主管面与HR面](../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-014-03"></a>

- 举一项你主动发起或持续推动的工作。（转述） · 未明确 / 算子岗 / 秋季招聘 / HR 面 · [I-20261209-014](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261209-014) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/d33905551cde4a58984fa8d48c45656f)

<a id="q-hr-offer-stage"></a>

## 还有哪些招聘流程在进行，分别到什么阶段？

`Q-hr-offer-stage` · 独立面经 0 · 问法 1

技术标签　[职业规划、主管面与HR面](../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)
已知面试日期范围　未明确
已知发帖日期范围　未明确

<a id="o-20261209-014-05"></a>

- 询问已有 offer 与其他公司的进度。（转述） · 未明确 / 算子岗 / 秋季招聘 / HR 面 · [I-20261209-014](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261209-014) · [来源](https://api-cdn.nowcoder.com/feed/main/detail/d33905551cde4a58984fa8d48c45656f)

<a id="q-unified-zero-copy"></a>

## 区分 unified memory 与 zero-copy memory

`Q-unified-zero-copy` · 独立面经 0 · 问法 1

技术标签　[CUDA与异构编程](../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU访存优化](../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)
已知面试日期范围　未明确
已知发帖日期范围　2024-03-18 至 2024-03-18

<a id="o-20261208-008-07"></a>

- 讨论统一内存与零拷贝内存。（转述） · 未明确 / 模型部署/推理优化/高性能计算 / 社会招聘 / 未明确 · [I-20261208-008](../companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-008) · [来源](https://www.nowcoder.com/discuss/599177965083054080)
