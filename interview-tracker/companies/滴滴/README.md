# 滴滴面经

## 相关岗位和技术方向

- AI Infra 算法岗 · 未明确 · 分布式系统与算力基础设施

[MoE、GQA与高级注意力](../../topics/MoE%E3%80%81GQA%E4%B8%8E%E9%AB%98%E7%BA%A7%E6%B3%A8%E6%84%8F%E5%8A%9B.md)、[FlashAttention与Attention算子](../../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[现场编程与算法题](../../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[集合通信与RDMA](../../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[AI编译器](../../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[CUDA与异构编程](../../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[推理框架](../../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[GPU访存优化](../../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[Chunked Prefill与CUDA Graph](../../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)、[KV Cache与动态批处理](../../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[C、C++、Python 与计算机基础](../../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[Triton、CUTLASS与算子库](../../topics/Triton%E3%80%81CUTLASS%E4%B8%8E%E7%AE%97%E5%AD%90%E5%BA%93.md)、[GPU算子开发](../../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[分布式并行](../../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[性能分析](../../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[PD分离与推理调度](../../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)、[大模型架构](../../topics/%E5%A4%A7%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84.md)

## 招聘类型与时间线

### 校招

暂无符合条件的记录。

### 社招

暂无符合条件的记录。

### 实习

暂无符合条件的记录。

### 未明确

- 2026-10-01 · [滴滴AI Infra 算法岗一二面面经](#i-20261208-005) · 未明确 · 技术一面、技术二面

## 高频题、编程题和系统设计题

当前公司样本尚无重复出现的标准题。

### 现场编程

- [用 CUDA 实现 RMSNorm 算子](../../question-bank/all-questions.md#q-cuda-rmsnorm)
- [实现并优化 CUDA Softmax 算子](../../question-bank/all-questions.md#q-cuda-softmax)
- [用 CUDA 实现 SwiGLU 算子](../../question-bank/all-questions.md#q-cuda-swiglu)
- [实现 O(1) LRU Cache](../../question-bank/all-questions.md#q-lru-cache)

### 系统设计

暂无符合条件的记录。

## 最新收录

- 2026-12-08 · [滴滴AI Infra 算法岗一二面面经](#i-20261208-005)

## 面试记录与来源

<a id="i-20261208-005"></a>

### 滴滴AI Infra 算法岗一二面面经

`I-20261208-005` · C 类 · 未明确 · 可读两份转录，原帖正文及评论未核验

- 面试日期 未明确，发帖日期 2026-10-01，采集日期 2026-12-08。
- 面试地点 未明确，形式 未明确，时长 未明确，结果 未明确。
- 候选人公开背景 未明确。
- 评论区 原帖只显示页面框架。
- 来源 [面栈](https://mianstack.com/interview/mj-nc-2026-0910/?view=questions) · [牛客网](https://www.nowcoder.com/feed/main/detail/8b715101d4e64dec8bb2ea742861fdbf) · [面灵AI](https://mj.mianlingai.com/interview/didi-ai-infra-2920117/)
- 项目追问 一面由实习的 Attention 优化追到 KV Cache 管理、GQA 显存估算和 DeepSpeed。二面从流水线动机追到延迟预测、不等长请求、切分层级、分布式 Decode 与吞吐数据。

#### 技术一面

- [做过哪些 Attention 优化？如何界定长序列，聚合阶段为什么没做计算优化？](../../question-bank/all-questions.md#o-20261208-005-01)
- [介绍 KV Cache 管理方案，如何适配新架构？](../../question-bank/all-questions.md#o-20261208-005-02)
- [解释 MLA 与 SFA、线性注意力的差异，线性注意力相对 GQA 如何影响 KV 容量？](../../question-bank/all-questions.md#o-20261208-005-03)
- [给定 GQA 架构，如何估算单次推理所需的 KV 缓存显存？](../../question-bank/all-questions.md#o-20261208-005-04)
- [DeepSpeed ZeRO-2 与 ZeRO-3 分别引入哪些通信，能节省多少显存？](../../question-bank/all-questions.md#o-20261208-005-05)
- [解释原转录所说 AdamW 为何需要约参数量四倍的显存。](../../question-bank/all-questions.md#o-20261208-005-06)
- [现场编写 CUDA RMSNorm。](../../question-bank/all-questions.md#o-20261208-005-07)
- [用 CUDA 编写 Softmax，包括 Online Softmax。](../../question-bank/all-questions.md#o-20261208-005-08)
- [现场编写 CUDA SwiGLU。](../../question-bank/all-questions.md#o-20261208-005-09)

#### 技术二面

- [解释流水线调度的动机、延时预测方案、如何统一调度多用户不等长序列。](../../question-bank/all-questions.md#o-20261208-005-10)
- [在哪一层做切分？分布式 Decode 做了什么，吞吐改善多少，和展平调度或 MTP 有何取舍？](../../question-bank/all-questions.md#o-20261208-005-11)
- [描述 PyTorch Dispatch 机制及 kernel 选择全流程。](../../question-bank/all-questions.md#o-20261208-005-12)
- [说明 Dynamo、Inductor 的职责，以及 CUDA Graph 怎么配合 PyTorch 编译优化。](../../question-bank/all-questions.md#o-20261208-005-13)
- [手写 LRU Cache 并解释为什么是 O(1)。](../../question-bank/all-questions.md#o-20261208-005-14)
- [解释 NanoVLLM Chunk Prefill，是否会使 TTFT 变差？](../../question-bank/all-questions.md#o-20261208-005-15)
- [Triton 算子精度出现异常时从哪里排查？](../../question-bank/all-questions.md#o-20261208-005-16)
