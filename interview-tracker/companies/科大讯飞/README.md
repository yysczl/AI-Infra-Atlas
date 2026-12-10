# 科大讯飞面经

## 相关岗位和技术方向

- AI研究算法工程师 - 大模型推理 Infra 方向 · 资源星火公司 - 推理工程部 · 大模型推理与系统
- 算子（原帖标题用语） · 未明确 · GPU 与高性能计算

[FlashAttention与Attention算子](../../topics/FlashAttention%E4%B8%8EAttention%E7%AE%97%E5%AD%90.md)、[职业规划、主管面与HR面](../../topics/%E8%81%8C%E4%B8%9A%E8%A7%84%E5%88%92%E3%80%81%E4%B8%BB%E7%AE%A1%E9%9D%A2%E4%B8%8EHR%E9%9D%A2.md)、[GPU集群与任务调度](../../topics/GPU%E9%9B%86%E7%BE%A4%E4%B8%8E%E4%BB%BB%E5%8A%A1%E8%B0%83%E5%BA%A6.md)、[集合通信与RDMA](../../topics/%E9%9B%86%E5%90%88%E9%80%9A%E4%BF%A1%E4%B8%8ERDMA.md)、[AI编译器](../../topics/AI%E7%BC%96%E8%AF%91%E5%99%A8.md)、[CUDA与异构编程](../../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[推理框架](../../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[GPU硬件架构](../../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU访存优化](../../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[Chunked Prefill与CUDA Graph](../../topics/Chunked%20Prefill%E4%B8%8ECUDA%20Graph.md)、[国产GPU、NPU与模型适配](../../topics/%E5%9B%BD%E4%BA%A7GPU%E3%80%81NPU%E4%B8%8E%E6%A8%A1%E5%9E%8B%E9%80%82%E9%85%8D.md)、[KV Cache与动态批处理](../../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[C、C++、Python 与计算机基础](../../topics/C%E3%80%81C%2B%2B%E3%80%81Python%20%E4%B8%8E%E8%AE%A1%E7%AE%97%E6%9C%BA%E5%9F%BA%E7%A1%80.md)、[Triton、CUTLASS与算子库](../../topics/Triton%E3%80%81CUTLASS%E4%B8%8E%E7%AE%97%E5%AD%90%E5%BA%93.md)、[GPU算子开发](../../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[性能分析](../../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[PD分离与推理调度](../../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)、[系统设计](../../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)

## 招聘类型与时间线

### 校招

- 2026-11-19 · [1119 科大讯飞一面（算子）](#i-20261208-013) · 秋季招聘 · 技术一面
- 2026-10-26 · [10.26 科大讯飞 推理工程部 AI Infra 一面](#i-20261208-003) · 秋季招聘 · 技术一面

### 社招

暂无符合条件的记录。

### 实习

暂无符合条件的记录。

### 未明确

暂无符合条件的记录。

## 高频题、编程题和系统设计题

- [如何判断性能瓶颈来自计算、访存、通信或同步？](../../question-bank/all-questions.md#q-performance-bottleneck) · 2 次

### 现场编程

暂无符合条件的记录。

### 系统设计

- [怎样为推理服务做弹性扩缩容和 GPU 资源管理？](../../question-bank/all-questions.md#q-gpu-autoscaling)

## 最新收录

- 2026-12-08 · [1119 科大讯飞一面（算子）](#i-20261208-013)
- 2026-12-08 · [10.26 科大讯飞 推理工程部 AI Infra 一面](#i-20261208-003)

## 面试记录与来源

<a id="i-20261208-013"></a>

### 1119 科大讯飞一面（算子）

`I-20261208-013` · A 类 · 秋季招聘 · 正文可读，部分背景未明确

- 面试日期 2026-11-19，发帖日期 2026-11-19，采集日期 2026-12-08。
- 面试地点 未明确，形式 线上单面，时长 约 32 分钟，结果 未明确。
- 候选人公开背景 未明确。
- 评论区 公开页面未展示评论。
- 来源 [牛客网](https://www.nowcoder.com/feed/main/detail/018754ed1e144a33a5f0a1616ba45859) · [面栈](https://mianstack.com/interview/mj-nc-2026-2525/?view=questions)
- 候选人称无手撕；提到两个月前参加笔试，未披露笔试题。
- 项目追问 从工程排障与优化适用范围追到架构工具、测量方法和硬件占用，随后对比自写 GEMM 与 cuBLAS，并讨论 FlashAttention 迁到 Hopper 的优化路径。

#### 技术一面

- [描述最难定位的故障、如何发现与归因，以及最后的解决过程。](../../question-bank/all-questions.md#o-20261208-013-01)
- [优化是否绑定到固定计算图？模型结构和依赖关系是否静态？](../../question-bank/all-questions.md#o-20261208-013-02)
- [说出实际使用的加速卡和代际，讨论转换工具质量及自己写 kernel 的经验。](../../question-bank/all-questions.md#o-20261208-013-03)
- [SM 占用率由什么决定，哪些因素会限制它？](../../question-bank/all-questions.md#o-20261208-013-04)
- [对 M×N×K 矩阵乘如何算 FLOPs？](../../question-bank/all-questions.md#o-20261208-013-05)
- [两个算子要并发或重叠，怎么设基准、设前提并归因原实现没有并行？](../../question-bank/all-questions.md#o-20261208-013-06)
- [怎么区分计算、访存和通信瓶颈，ncu 和 nsys 分别看什么？](../../question-bank/all-questions.md#o-20261208-013-07)
- [为什么 GEMM 不用 cuBLAS，有没有实测对比，cuBLAS 有稀疏矩阵算子时如何选择？](../../question-bank/all-questions.md#o-20261208-013-08)
- [写过卷积算子吗，是否了解 im2col？](../../question-bank/all-questions.md#o-20261208-013-09)
- [在 CPU 上写算子时如何用 SIMD 向量化？](../../question-bank/all-questions.md#o-20261208-013-10)
- [算子中是否做过 prefetch，效果如何？](../../question-bank/all-questions.md#o-20261208-013-11)
- [如果要提高 Softmax 效率，会从哪里着手？](../../question-bank/all-questions.md#o-20261208-013-12)
- [了解 Hopper 和 Blackwell 的哪些特性？以 FlashAttention 为例，如何优化旧架构实现的 Hopper 版本？](../../question-bank/all-questions.md#o-20261208-013-13)

<a id="i-20261208-003"></a>

### 10.26 科大讯飞 推理工程部 AI Infra 一面

`I-20261208-003` · A 类 · 秋季招聘 · 同作者详版与简版交叉核对，详版正文和可见评论可读

- 面试日期 2026-10-26，发帖日期 2026-10-26，采集日期 2026-12-08。
- 面试地点 未明确，形式 视频面试，时长 未明确，结果 未明确。
- 候选人公开背景 帖子中的面试官提问提到曾在华为做 AI Infra。。
- 评论区 详版可见评论询问是否有手撕环节，简版提及另有音频面试安排，未披露独立题目。
- 来源 [牛客网](https://www.nowcoder.com/discuss/944283905056665600?sourceSSR=%E5%85%B6%E4%BB%96) · [牛客网](https://www.nowcoder.com/discuss/944282956095320064)
- 作者补充 同日详版明确一面及线上视频形式，并逐项列出引擎、缓存与性能实验问题。
- 项目追问 由既往 AI Infra 经历谈到原生与异构算力实践，再追问弹性扩缩容、GPU 管理和推理瓶颈。

#### 技术一面

- [介绍此前在华为做过哪些 AI Infra 工作。](../../question-bank/all-questions.md#o-20261208-003-01)
- [谈谈对原生算力和异构算力实践的理解。](../../question-bank/all-questions.md#o-20261208-003-02)
- [从产品角度谈弹性伸缩策略，并说明如何管理 GPU。](../../question-bank/all-questions.md#o-20261208-003-03)
- [是否用过开源推理框架？了解其中哪些模块和推理瓶颈？](../../question-bank/all-questions.md#o-20261208-003-04)
- [底层引擎、云原生弹性服务、上层 API 和产品，哪层与你更契合？](../../question-bank/all-questions.md#o-20261208-003-05)
- [谈谈你对 AI Coding 与算力工作的看法。](../../question-bank/all-questions.md#o-20261208-003-06)
- [PagedAttention 要解决什么瓶颈？](../../question-bank/all-questions.md#o-20261208-003-07)
- [vLLM 的 Continuous Batching 针对哪里的问题？](../../question-bank/all-questions.md#o-20261208-003-08)
- [在前缀 KV 复用上，SGLang RadixAttention 和 vLLM prefix caching 有什么关系？](../../question-bank/all-questions.md#o-20261208-003-09)
- [定位推理时的内存与计算瓶颈。](../../question-bank/all-questions.md#o-20261208-003-10)
- [定位瓶颈后，怎样设计推理优化实验？](../../question-bank/all-questions.md#o-20261208-003-11)
