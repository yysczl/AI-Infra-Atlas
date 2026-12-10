# GPU访存优化

当前样本有 22 道标准题和 27 条问法。

- [如何判断性能瓶颈来自计算、访存、通信或同步？](../question-bank/all-questions.md#q-performance-bottleneck) · 4 条独立面经
- [GPU 的存储层级与各层用途是什么？](../question-bank/all-questions.md#q-gpu-memory-hierarchy) · 2 条独立面经
- [如何估算 AdamW 的显存开销？](../question-bank/all-questions.md#q-adamw-memory) · 1 条独立面经
- [怎样量化减少访存、增加算术开销后的性能收益？](../question-bank/all-questions.md#q-compute-memory-tradeoff) · 1 条独立面经
- [设计并优化 CUDA 直方图算子](../question-bank/all-questions.md#q-cuda-histogram) · 1 条独立面经
- [FlashAttention 如何减少 HBM 读写？](../question-bank/all-questions.md#q-flashattention-io) · 1 条独立面经
- [GEMM 为什么给每线程分配一个寄存器 tile？](../question-bank/all-questions.md#q-gemm-register-tile) · 1 条独立面经
- [如何通过分块实现并优化矩阵乘？](../question-bank/all-questions.md#q-gemm-tiling) · 1 条独立面经
- [如何设计 GPU、CPU 与 SSD 的分级存储？](../question-bank/all-questions.md#q-gpu-cpu-ssd-tiered-storage) · 1 条独立面经
- [寄存器溢出怎样影响 GPU 性能？](../question-bank/all-questions.md#q-gpu-register-spills) · 1 条独立面经
- [如何优化 GPU 矩阵转置的性能？](../question-bank/all-questions.md#q-gpu-transpose-performance) · 1 条独立面经
- [怎样验证算子预取带来的收益？](../question-bank/all-questions.md#q-kernel-prefetch) · 1 条独立面经
- [如何在不改变算法复杂度的情况下加速链表处理？](../question-bank/all-questions.md#q-linked-list-hardware-prefetch) · 1 条独立面经
- [如何用 Little’s Law 分析 GPU 访存延迟？](../question-bank/all-questions.md#q-little-law-gpu) · 1 条独立面经
- [比较 Ampere、Hopper、Blackwell 的指令与数据通路](../question-bank/all-questions.md#q-nvidia-gen-arch) · 1 条独立面经
- [怎样识别并避免 shared memory bank conflict？](../question-bank/all-questions.md#q-shared-bank-conflict) · 1 条独立面经
- [如何优化 Softmax 算子的性能？](../question-bank/all-questions.md#q-softmax-optimization) · 1 条独立面经
- [SpMV 和 GEMM 的计算及访存特点有什么不同？](../question-bank/all-questions.md#q-spmv-vs-gemm) · 1 条独立面经
- [训练中显存由哪些数据占用？](../question-bank/all-questions.md#q-training-memory-components) · 1 条独立面经
- [怎样实现和调优 W4A4 稀疏推理 kernel？](../question-bank/all-questions.md#q-w4a4-sparse-kernel) · 1 条独立面经
- [`threadfence` 有什么作用？](../question-bank/all-questions.md#q-cuda-threadfence) · 0 条独立面经
- [区分 unified memory 与 zero-copy memory](../question-bank/all-questions.md#q-unified-zero-copy) · 0 条独立面经
