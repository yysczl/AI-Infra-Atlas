# 拼多多面经

## 相关岗位和技术方向

- Infra · 未明确 · 分布式系统与算力基础设施

[现场编程与算法题](../../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[GPU访存优化](../../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[GPU算子开发](../../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[分布式并行](../../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[项目经历与工程能力](../../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[系统设计](../../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)

## 招聘类型与时间线

### 校招

暂无符合条件的记录。

### 社招

暂无符合条件的记录。

### 实习

暂无符合条件的记录。

### 未明确

- 2026-10-13 · [PDD Infra二面凉经](#i-20261209-002) · 未明确 · 技术一面、技术二面

## 高频题、编程题和系统设计题

当前公司样本尚无重复出现的标准题。

### 现场编程

- [手写 GEMM 矩阵乘](../../question-bank/all-questions.md#q-gemm-implementation)

### 系统设计

- [如何提高流水线并行训练中各 GPU 的利用率？](../../question-bank/all-questions.md#q-pipeline-gpu-utilization)

## 最新收录

- 2026-12-09 · [PDD Infra二面凉经](#i-20261209-002)

## 面试记录与来源

<a id="i-20261209-002"></a>

### PDD Infra二面凉经

`I-20261209-002` · A 类 · 未明确 · 原帖正文可读，一面引擎原理与二面中等算法题无具体题目

- 面试日期 未明确，发帖日期 2026-10-13，采集日期 2026-12-09。
- 面试地点 未明确，形式 未明确，时长 未明确，结果 作者自述二面失利。
- 候选人公开背景 自述技术栈为算子、GPU 硬件与推理引擎。。
- 评论区 可见评论区无正文。
- 来源 [牛客网](https://www.nowcoder.com/feed/main/detail/7f133c2be3684c0ea0a3ca904cf81347?sourceSSR=post) · [面灵AI](https://mj.mianlingai.com/interview/pdd-ai-infra-second-round-2925464/)
- 项目追问 一面聚焦推理引擎和 GEMM。二面从并行策略推进到流水线各 GPU 的负载，继而问训练显存组成。

#### 技术一面

- [现场实现 GEMM，原帖未披露矩阵尺寸、语言或性能约束。](../../question-bank/all-questions.md#o-20261209-002-01)

#### 技术二面

- [介绍课题与项目。](../../question-bank/all-questions.md#o-20261209-002-02)
- [有哪些分布式并行方法，各自有什么特性？](../../question-bank/all-questions.md#o-20261209-002-03)
- [给定 PP 训练场景，怎样提高串行阶段中几张 GPU 的负载？](../../question-bank/all-questions.md#o-20261209-002-04)
- [列举训练时的显存占用项。](../../question-bank/all-questions.md#o-20261209-002-05)
