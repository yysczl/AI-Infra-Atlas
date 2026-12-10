# AI Infra 面试情报总览

最后更新 2026-12-09 · Asia/Shanghai

- 已有面经的明确公司 20 家。29 条记录，27 条独立面经，166 道标准题，194 条问法。
- 独立面经证据等级 A 21、C 6。校招 10、社招 3、实习 3、未明确 11。
- 岗位 JD 29 条，来源 109 条。岗位详见 [职位索引](job-market/positions.md)。

## 高频考点 TOP 30

达到两条独立面经的考点才上榜。频次随样本更新。

- [说明项目背景、本人负责部分与实现贡献](question-bank/all-questions.md#q-project-ownership) · 5 条独立面经
- [如何判断性能瓶颈来自计算、访存、通信或同步？](question-bank/all-questions.md#q-performance-bottleneck) · 4 条独立面经
- [实现并优化 CUDA Softmax 算子](question-bank/all-questions.md#q-cuda-softmax) · 3 条独立面经
- [如何估算 Transformer 推理的 KV Cache 显存？](question-bank/all-questions.md#q-kv-memory-estimate) · 3 条独立面经
- [如何选择并验证高性能算子的优化方案？](question-bank/all-questions.md#q-operator-optimization) · 3 条独立面经
- [比较 MLA、SFA、线性注意力与 GQA 的缓存开销](question-bank/all-questions.md#q-attention-variants) · 2 条独立面经
- [比较 GPU 与 CPU 的架构和吞吐特点](question-bank/all-questions.md#q-cpu-vs-gpu) · 2 条独立面经
- [CUDA Graph 的原理、适用场景和使用限制是什么？](question-bank/all-questions.md#q-cuda-graph) · 2 条独立面经
- [CUDA kernel launch 时 CPU 做了什么？](question-bank/all-questions.md#q-cuda-launch-flow) · 2 条独立面经
- [解释 CUDA 线程、warp、block 及相关访存和同步](question-bank/all-questions.md#q-cuda-thread-hierarchy) · 2 条独立面经
- [复盘一次复杂的工程故障定位](question-bank/all-questions.md#q-debugging-project) · 2 条独立面经
- [比较 3D 并行、EP、CP、SP 的作用](question-bank/all-questions.md#q-distributed-parallel-selection) · 2 条独立面经
- [GPU 的存储层级与各层用途是什么？](question-bank/all-questions.md#q-gpu-memory-hierarchy) · 2 条独立面经
- [说明推理引擎各模块及常见性能瓶颈](question-bank/all-questions.md#q-inference-engine-bottleneck) · 2 条独立面经
- [解释 LLVM 的作用和编译流程](question-bank/all-questions.md#q-llvm-pipeline) · 2 条独立面经
- [PagedAttention 如何管理 KV Cache？](question-bank/all-questions.md#q-pagedattention) · 2 条独立面经
- [哪些资源限制 GPU SM 占用率？](question-bank/all-questions.md#q-sm-occupancy) · 2 条独立面经

## 最近 7 天收录的独立面经

采集日落在窗口内 27 条。全库按已知日期计算，窗内实际面试 0 条，原帖发帖 0 条。

- 2026-12-08 · [Baseten Senior-Level AI Research Scientist Interview Experience](companies/Baseten/README.md#i-20261208-014) · A 类 · 面试 2026-12-02 · 发帖 未明确
- 2026-12-09 · [秋招-字节ai算力infra-后端-一面2026.9](companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-001) · A 类 · 面试 未明确 · 发帖 2026-11-27
- 2026-12-09 · [MiniMax 大模型算法 11 月 27 日二面](companies/MiniMax/README.md#i-20261209-013) · C 类 · 面试 2026-11-27 · 发帖 2026-11-28
- 2026-12-08 · [Nvidia Senior-Level Machine Learning Engineer Interview Experience](companies/NVIDIA/README.md#i-20261208-007) · A 类 · 面试 2026-11-24 · 发帖 未明确
- 2026-12-08 · [1119 科大讯飞一面（算子）](companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-013) · A 类 · 面试 2026-11-19 · 发帖 2026-11-19
- 2026-12-08 · [10.26 科大讯飞 推理工程部 AI Infra 一面](companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md#i-20261208-003) · A 类 · 面试 2026-10-26 · 发帖 2026-10-26
- 2026-12-09 · [华为 AI Infra 线下二面与主管面](companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-012) · A 类 · 面试 未明确 · 发帖 2026-10-19
- 2026-12-08 · [腾讯混元AI Infra二面](companies/%E8%85%BE%E8%AE%AF/README.md#i-20261208-004) · C 类 · 面试 未明确 · 发帖 2026-10-15
- 2026-12-08 · [10月第一面|思朗科技](companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md#i-20261208-001) · A 类 · 面试 2026-10-14 · 发帖 2026-10-16
- 2026-12-09 · [PDD Infra二面凉经](companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md#i-20261209-002) · A 类 · 面试 未明确 · 发帖 2026-10-13
- 2026-12-08 · [滴滴AI Infra 算法岗一二面面经](companies/%E6%BB%B4%E6%BB%B4/README.md#i-20261208-005) · C 类 · 面试 未明确 · 发帖 2026-10-01
- 2026-12-08 · [中兴GPU算子开发 面经](companies/%E4%B8%AD%E5%85%B4/README.md#i-20261208-012) · A 类 · 面试 2026-09-25 · 发帖 2026-11-05
- 2026-12-08 · [字节跳动——AI Infra / 大模型部署 校招一面](companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261208-010) · C 类 · 面试 未明确 · 发帖 2026-09-14
- 2026-12-08 · [曦望 AI 编译器开发工程师](companies/%E6%9B%A6%E6%9C%9B/README.md#i-20261208-006) · A 类 · 面试 2026-09-02 · 发帖 2026-10-12
- 2026-12-09 · [沐曦 AI 工程师笔试及两轮技术面](companies/%E6%B2%90%E6%9B%A6/README.md#i-20261209-005) · A 类 · 面试 2026-09-02 · 发帖 2026-09-02
- 2026-12-09 · [华为 · 海思图灵业务部 · AI 算子开发一面面经](companies/%E5%8D%8E%E4%B8%BA/README.md#i-20261209-003) · C 类 · 面试 未明确 · 发帖 2026-06-25
- 2026-12-08 · [寒武纪AI infra 日常实习面经分享](companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-011) · A 类 · 面试 未明确 · 发帖 2026-05-02
- 2026-12-08 · [26届春招 寒武纪 AIGC推理框架研发工程师](companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md#i-20261208-015) · A 类 · 面试 未明确 · 发帖 2026-04-16
- 2026-12-08 · [〖暑期实习〗蚂蚁 AI Infra 二面复盘](companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md#i-20261208-002) · A 类 · 面试 未明确 · 发帖 2026-04-11
- 2026-12-09 · [摩尔线程深度学习平台开发一面](companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md#i-20261209-011) · A 类 · 面试 未明确 · 发帖 2024-11-15
- 2026-12-08 · [模型部署/推理优化/高性能计算方向社招面经总结](companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md#i-20261208-009) · A 类 · 面试 未明确 · 发帖 2024-03-18
- 2026-12-09 · [AMD Software Engineer Interview Experience — GPU Systems, Inference, and an Offer](companies/AMD/README.md#i-20261209-004) · C 类 · 面试 未明确 · 发帖 未明确
- 2026-12-09 · [后摩智能大模型量化面试](companies/%E5%90%8E%E6%91%A9%E6%99%BA%E8%83%BD/README.md#i-20261209-006) · A 类 · 面试 未明确 · 发帖 未明确
- 2026-12-09 · [腾讯 WXG 推理面试](companies/%E8%85%BE%E8%AE%AF/README.md#i-20261209-007) · A 类 · 面试 未明确 · 发帖 未明确
- 2026-12-09 · [地平线编译器一面](companies/%E5%9C%B0%E5%B9%B3%E7%BA%BF/README.md#i-20261209-008) · A 类 · 面试 未明确 · 发帖 未明确
- 2026-12-09 · [字节 Data 搜广推 Infra 一面](companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md#i-20261209-009) · A 类 · 面试 未明确 · 发帖 未明确
- 2026-12-09 · [阿里千问事业部推理面试](companies/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4/README.md#i-20261209-010) · A 类 · 面试 未明确 · 发帖 未明确

## 最近 30 天首次收录的技术考点

当前共 166 道。按独立样本出现频次排序，以下展示前 15 道。

- [说明项目背景、本人负责部分与实现贡献](question-bank/all-questions.md#q-project-ownership)
- [如何判断性能瓶颈来自计算、访存、通信或同步？](question-bank/all-questions.md#q-performance-bottleneck)
- [实现并优化 CUDA Softmax 算子](question-bank/all-questions.md#q-cuda-softmax)
- [如何估算 Transformer 推理的 KV Cache 显存？](question-bank/all-questions.md#q-kv-memory-estimate)
- [如何选择并验证高性能算子的优化方案？](question-bank/all-questions.md#q-operator-optimization)
- [比较 MLA、SFA、线性注意力与 GQA 的缓存开销](question-bank/all-questions.md#q-attention-variants)
- [比较 GPU 与 CPU 的架构和吞吐特点](question-bank/all-questions.md#q-cpu-vs-gpu)
- [CUDA Graph 的原理、适用场景和使用限制是什么？](question-bank/all-questions.md#q-cuda-graph)
- [CUDA kernel launch 时 CPU 做了什么？](question-bank/all-questions.md#q-cuda-launch-flow)
- [解释 CUDA 线程、warp、block 及相关访存和同步](question-bank/all-questions.md#q-cuda-thread-hierarchy)
- [复盘一次复杂的工程故障定位](question-bank/all-questions.md#q-debugging-project)
- [比较 3D 并行、EP、CP、SP 的作用](question-bank/all-questions.md#q-distributed-parallel-selection)
- [GPU 的存储层级与各层用途是什么？](question-bank/all-questions.md#q-gpu-memory-hierarchy)
- [说明推理引擎各模块及常见性能瓶颈](question-bank/all-questions.md#q-inference-engine-bottleneck)
- [解释 LLVM 的作用和编译流程](question-bank/all-questions.md#q-llvm-pipeline)

## 公司和技术专题

[AMD](companies/AMD/README.md)、[Anthropic](companies/Anthropic/README.md)、[Baseten](companies/Baseten/README.md)、[DRW](companies/DRW/README.md)、[MiniMax](companies/MiniMax/README.md)、[NVIDIA](companies/NVIDIA/README.md)、[NexGen Cloud](companies/NexGen%20Cloud/README.md)、[OpenAI](companies/OpenAI/README.md)、[Path Robotics](companies/Path%20Robotics/README.md)、[River AI](companies/River%20AI/README.md)、[Tenstorrent](companies/Tenstorrent/README.md)、[Thinking Machines Lab](companies/Thinking%20Machines%20Lab/README.md)、[上海人工智能实验室](companies/%E4%B8%8A%E6%B5%B7%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4/README.md)、[中兴](companies/%E4%B8%AD%E5%85%B4/README.md)、[华为](companies/%E5%8D%8E%E4%B8%BA/README.md)、[后摩智能](companies/%E5%90%8E%E6%91%A9%E6%99%BA%E8%83%BD/README.md)、[商汤科技](companies/%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80/README.md)、[地平线](companies/%E5%9C%B0%E5%B9%B3%E7%BA%BF/README.md)、[字节跳动](companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8/README.md)、[寒武纪](companies/%E5%AF%92%E6%AD%A6%E7%BA%AA/README.md)、[思朗科技](companies/%E6%80%9D%E6%9C%97%E7%A7%91%E6%8A%80/README.md)、[拼多多](companies/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md)、[摩尔线程](companies/%E6%91%A9%E5%B0%94%E7%BA%BF%E7%A8%8B/README.md)、[曦望](companies/%E6%9B%A6%E6%9C%9B/README.md)、[未明确](companies/%E6%9C%AA%E6%98%8E%E7%A1%AE%E5%85%AC%E5%8F%B8/README.md)、[沐曦](companies/%E6%B2%90%E6%9B%A6/README.md)、[滴滴](companies/%E6%BB%B4%E6%BB%B4/README.md)、[潞晨科技](companies/%E6%BD%9E%E6%99%A8%E7%A7%91%E6%8A%80/README.md)、[百川智能](companies/%E7%99%BE%E5%B7%9D%E6%99%BA%E8%83%BD/README.md)、[百度](companies/%E7%99%BE%E5%BA%A6/README.md)、[科大讯飞](companies/%E7%A7%91%E5%A4%A7%E8%AE%AF%E9%A3%9E/README.md)、[美团](companies/%E7%BE%8E%E5%9B%A2/README.md)、[腾讯](companies/%E8%85%BE%E8%AE%AF/README.md)、[蔚来](companies/%E8%94%9A%E6%9D%A5/README.md)、[蚂蚁集团](companies/%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2/README.md)、[阿里巴巴](companies/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4/README.md)

| 技术方向 | 标准题 | 问法 |
| --- | ---: | ---: |
| [C、C++、Python 与计算机基础](topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md) | 27 | 27 |
| [Linux、操作系统与网络](topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md) | 8 | 8 |
| [GPU硬件架构](topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md) | 18 | 22 |
| [CUDA与异构编程](topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md) | 24 | 31 |
| [GPU访存优化](topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md) | 22 | 27 |
| [GPU算子开发](topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md) | 30 | 34 |
| [FlashAttention与Attention算子](topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md) | 6 | 6 |
| [Triton、CUTLASS与算子库](topics/Triton%E3%80%81CUTLASS%E4%B8%8E%E7%AE%97%E5%AD%90%E5%BA%93.md) | 3 | 3 |
| [大模型架构](topics/%E5%A4%A7%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84.md) | 2 | 4 |
| [MoE、GQA与高级注意力](topics/MoE%E3%80%81GQA%E4%B8%8E%E9%AB%98%E7%BA%A7%E6%B3%A8%E6%84%8F%E5%8A%9B.md) | 1 | 2 |
| [推理框架](topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md) | 13 | 15 |
| [KV Cache与动态批处理](topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md) | 10 | 14 |
| [Chunked Prefill与CUDA Graph](topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md) | 6 | 8 |
| [PD分离与推理调度](topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md) | 10 | 10 |
| [分布式并行](topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md) | 12 | 13 |
| [集合通信与RDMA](topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md) | 5 | 5 |
| [模型量化](topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md) | 9 | 9 |
| [投机解码、剪枝与蒸馏](topics/%E6%8A%95%E6%9C%BA%E8%A7%A3%E7%A0%81%E3%80%81%E5%89%AA%E6%9E%9D%E4%B8%8E%E8%92%B8%E9%A6%8F.md) | 1 | 1 |
| [性能分析](topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md) | 26 | 31 |
| [AI编译器](topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md) | 15 | 16 |
| [国产GPU、NPU与模型适配](topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md) | 8 | 8 |
| [系统设计](topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md) | 10 | 10 |
| [GPU集群与任务调度](topics/GPU%E9%9B%86%E7%BE%A4%E4%B8%8E%E4%BB%BB%E5%8A%A1%E8%B0%83%E5%BA%A6.md) | 4 | 4 |
| [多模态与Diffusion推理](topics/%E5%A4%9A%E6%A8%A1%E6%80%81%E4%B8%8EDiffusion%E6%8E%A8%E7%90%86.md) | 0 | 0 |
| [项目经历与工程能力](topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md) | 22 | 30 |
| [现场编程与算法题](topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md) | 19 | 21 |
| [职业规划、主管面与HR面](topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md) | 6 | 6 |
| [强化学习](topics/%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md) | 1 | 1 |

多标签题可在多行出现。

## 报告

- 每日 · [2026-12-09](reports/daily/2026-12-09.md)、[2026-12-08](reports/daily/2026-12-08.md)
- 每周 · [2026-W50](reports/weekly/2026-W50.md)
- 每月 · [2026-12](reports/monthly/2026-12.md)

## 覆盖和访问

- 已知发帖日期范围 2024-03-18 至 2026-11-28。
- 已知面试日期范围 2026-09-02 至 2026-12-02。
- [来源覆盖](logs/source-coverage.json) · [访问限制](logs/inaccessible-sources.md) · [待补范围](TODO.md)
