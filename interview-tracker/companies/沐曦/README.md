# 沐曦面经

## 相关岗位和技术方向

- AI 工程师 · 未明确 · GPU 与高性能计算

[CUDA与异构编程](../../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[GPU硬件架构](../../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU访存优化](../../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[国产GPU、NPU与模型适配](../../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)、[GPU算子开发](../../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[Linux、操作系统与网络](../../topics/Linux%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E7%BD%91%E7%BB%9C.md)、[性能分析](../../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[PD分离与推理调度](../../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)

## 招聘类型与时间线

### 校招

- 2026-09-02 · [沐曦 AI 工程师笔试及两轮技术面](#i-20261209-005) · 秋季招聘 · 笔试、技术一面、技术二面

### 社招

暂无符合条件的记录。

### 实习

暂无符合条件的记录。

### 未明确

暂无符合条件的记录。

## 高频题、编程题和系统设计题

当前公司样本尚无重复出现的标准题。

### 现场编程

暂无符合条件的记录。

### 系统设计

暂无符合条件的记录。

## 最新收录

- 2026-12-09 · [沐曦 AI 工程师笔试及两轮技术面](#i-20261209-005)

## 面试记录与来源

<a id="i-20261209-005"></a>

### 沐曦 AI 工程师笔试及两轮技术面

`I-20261209-005` · A 类 · 秋季招聘 · 牛客原文与作者补充，笔试题干未披露

- 面试日期 2026-09-02，发帖日期 2026-09-02，采集日期 2026-12-09。
- 面试地点 未明确，形式 未明确，时长 笔试 60 分钟，二面十余分钟，结果 进入二面，最终结果未明确。
- 候选人公开背景 公开项目包括 CPU 性能调优，提到一段 TTS 相关实习。。
- 评论区 两条评论分别提到 Python 笔试和选择题量，均未给出可独立归属的题干。
- 来源 [牛客网](https://api-cdn.nowcoder.com/feed/main/detail/af4c228ca96f4f05b415f816d36a718c) · [面栈](https://mianstack.com/interview/mj-nc-2026-0191/?view=questions) · [牛客网](https://www.nowcoder.com/discuss/943147700050984960)
- 8 月 31 日笔试，9 月 2 日一面，9 月 7 日二面。首发日期由面栈归档与牛客同场正文交叉核对。
- 作者补充 增补二面经历，讨论以过往项目和了解的 AI 算子为主。
- 项目追问 从跨 NUMA 的 CPU 优化和 OpenMP 问到 CPU 调度拖慢 GPU 的处置，再追到 kernel 启动时 host 侧做什么。

#### 笔试

暂无符合条件的记录。

#### 技术一面

- [结合项目比较 GPU 与 DCU 的硬件架构。](../../question-bank/all-questions.md#o-20261209-005-01)
- [说说稀疏矩阵向量乘和稠密矩阵乘的特性。](../../question-bank/all-questions.md#o-20261209-005-02)
- [CPU 优化遇到跨 NUMA 降速时怎么处理，项目里又如何使用 OpenMP？](../../question-bank/all-questions.md#o-20261209-005-03)
- [说明矩阵乘的分块实现及如何改善性能。](../../question-bank/all-questions.md#o-20261209-005-04)
- [平常靠哪些工具做性能调优，最先观察什么？](../../question-bank/all-questions.md#o-20261209-005-05)
- [如果指标出现停顿，如何区分类型并定位原因？](../../question-bank/all-questions.md#o-20261209-005-06)
- [CPU 和 GPU 并发工作，但 CPU 调度成为瓶颈，怎么改善端到端性能？](../../question-bank/all-questions.md#o-20261209-005-07)
- [发起 CUDA kernel 时，CPU 端会经过哪些步骤？](../../question-bank/all-questions.md#o-20261209-005-08)
- [举例说明做过的 AI 算子优化、知道的算子框架和融合技术。](../../question-bank/all-questions.md#o-20261209-005-09)
- [反问业务后，面试官问是否了解 Agent 用在算子调优的实践。](../../question-bank/all-questions.md#o-20261209-005-10)

#### 技术二面

- [简述你熟悉的 AI 算子。](../../question-bank/all-questions.md#o-20261209-005-11)
