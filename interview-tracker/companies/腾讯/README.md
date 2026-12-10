# 腾讯面经

## 相关岗位和技术方向

- AI Infra · 混元 · 大模型推理与系统
- 推理 · WXG · GPU 与高性能计算

[现场编程与算法题](../../topics/%E7%8E%B0%E5%9C%BA%E7%BC%96%E7%A8%8B%E4%B8%8E%E7%AE%97%E6%B3%95%E9%A2%98.md)、[CUDA与异构编程](../../topics/CUDA%E4%B8%8E%E5%BC%82%E6%9E%84%E7%BC%96%E7%A8%8B.md)、[推理框架](../../topics/%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)、[GPU硬件架构](../../topics/GPU%E7%A1%AC%E4%BB%B6%E6%9E%B6%E6%9E%84.md)、[GPU访存优化](../../topics/GPU%E8%AE%BF%E5%AD%98%E4%BC%98%E5%8C%96.md)、[KV Cache与动态批处理](../../topics/KV%20Cache%E4%B8%8E%E5%8A%A8%E6%80%81%E6%89%B9%E5%A4%84%E7%90%86.md)、[GPU算子开发](../../topics/GPU%E7%AE%97%E5%AD%90%E5%BC%80%E5%8F%91.md)、[分布式并行](../../topics/%E5%88%86%E5%B8%83%E5%BC%8F%E5%B9%B6%E8%A1%8C.md)、[性能分析](../../topics/%E6%80%A7%E8%83%BD%E5%88%86%E6%9E%90.md)、[项目经历与工程能力](../../topics/%E9%A1%B9%E7%9B%AE%E7%BB%8F%E5%8E%86%E4%B8%8E%E5%B7%A5%E7%A8%8B%E8%83%BD%E5%8A%9B.md)、[模型量化](../../topics/%E6%A8%A1%E5%9E%8B%E9%87%8F%E5%8C%96.md)、[PD分离与推理调度](../../topics/PD%E5%88%86%E7%A6%BB%E4%B8%8E%E6%8E%A8%E7%90%86%E8%B0%83%E5%BA%A6.md)、[系统设计](../../topics/%E7%B3%BB%E7%BB%9F%E8%AE%BE%E8%AE%A1.md)

## 招聘类型与时间线

### 校招

暂无符合条件的记录。

### 社招

暂无符合条件的记录。

### 实习

暂无符合条件的记录。

### 未明确

- 2026-10-15 · [腾讯混元AI Infra二面](#i-20261208-004) · 未明确 · 技术二面
- 未明确 · [腾讯 WXG 推理面试](#i-20261209-007) · 未明确 · 未明确

## 高频题、编程题和系统设计题

当前公司样本尚无重复出现的标准题。

### 现场编程

- [实现并优化 CUDA Softmax 算子](../../question-bank/all-questions.md#q-cuda-softmax)
- [输出上界以内所有孪生质数对](../../question-bank/all-questions.md#q-twin-prime-pairs)

### 系统设计

- [如何设计兼顾 KV 缓存命中和实例负载的推理路由？](../../question-bank/all-questions.md#q-cache-aware-routing)

## 最新收录

- 2026-12-09 · [腾讯 WXG 推理面试](#i-20261209-007)

## 面试记录与来源

<a id="i-20261208-004"></a>

### 腾讯混元AI Infra二面

`I-20261208-004` · C 类 · 未明确 · 公开题单，候选人身份和面试实际日期未明确

- 面试日期 未明确，发帖日期 2026-10-15，采集日期 2026-12-08。
- 面试地点 未明确，形式 未明确，时长 未明确，结果 未明确。
- 候选人公开背景 未明确。
- 评论区 公开页面未展示评论。
- 来源 [牛客网](https://www.nowcoder.com/feed/main/detail/c90e13bc30a4485d930808c2e7196e5c) · [面灵AI](https://mj.mianlingai.com/interview/tencent-hunyuan-ai-infra-second-round-2926933/) · [面灵AI](https://mj.mianlingai.com/interview/tencent-hunyuan-ai-infra-second-round-2939174/)
- 项目追问 Cache-aware 路由从评分设计追到平衡系数、缓存命中和跨实例 KV 共享。稀疏 kernel 从 WMMA/量化精度追到位图、双缓冲与矩阵分块。

#### 技术二面

- [自我介绍重点说明 AI Infra 项目、论文工作及个人技术贡献。](../../question-bank/all-questions.md#o-20261208-004-01)
- [三代架构如何演进 TMA、Tensor Memory、异步调度和低精度支持？](../../question-bank/all-questions.md#o-20261208-004-02)
- [比较 WGMMA 与 UMMA 的参与线程及 scale factor 在张量内存的应用。](../../question-bank/all-questions.md#o-20261208-004-03)
- [遇到热点实例时怎样用 cache score 和 load score 路由，如何调平衡参数并验证命中率变化？](../../question-bank/all-questions.md#o-20261208-004-04)
- [说明跨实例共享 KV 的实现与适用场景，对比 Dynamo 原生调度及性能。](../../question-bank/all-questions.md#o-20261208-004-05)
- [说明 TILE Cache 仿真的搭建、优化以及如何基于仿真给出并行配置和 PD 配比。](../../question-bank/all-questions.md#o-20261208-004-06)
- [讨论基于 WMMA 的适配、量化精度、每四个 Tile 共用一个 Bitmap、key 拆分、双缓冲、LSBD 与 M16N8K64 分块。](../../question-bank/all-questions.md#o-20261208-004-07)
- [现场实现 Softmax，再讨论 warp shuffle 归约和寄存器复用。原帖写作 Save Softmax。](../../question-bank/all-questions.md#o-20261208-004-08)

<a id="i-20261209-007"></a>

### 腾讯 WXG 推理面试

`I-20261209-007` · A 类 · 未明确 · 一手多公司复盘中有独立段落，原帖仅披露部分问题

- 面试日期 未明确，发帖日期 未明确，采集日期 2026-12-09。
- 面试地点 未明确，形式 未明确，时长 约 1 小时，结果 作者称隔天约二面，后续结果未明确。
- 候选人公开背景 未明确。
- 评论区 公开评论区显示暂无评论。
- 来源 [牛客网](https://www.nowcoder.com/feed/main/detail/f80f421b5bcf4dc08cc51e99f129c3ce)
- 作者回顾 10 月面试。页面显示 10-27 已编辑，首发日期和具体场次日期未明确。

#### 未明确

- [解释指令级并行与线程级并行。](../../question-bank/all-questions.md#o-20261209-007-01)
- [同一个 CUDA block 里的多个 warp 怎样执行？](../../question-bank/all-questions.md#o-20261209-007-02)
- [哪些硬件资源决定单个 SM 最多能同时驻留多少线程、warp 或 block？](../../question-bank/all-questions.md#o-20261209-007-03)
- [若 kernel 少读数据却需要额外解码或恢复，怎样判断整体是否加速，如何把读写量变化和实测加速比对应起来？](../../question-bank/all-questions.md#o-20261209-007-04)
- [输入正整数 N，输出两个数均不超过 N、差为 2 的所有质数对。](../../question-bank/all-questions.md#o-20261209-007-05)
