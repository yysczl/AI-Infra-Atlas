// Explicit links from standardized questions to the Atlas catalogs.
export const learningLinks = {
  'Q-cuda-thread-hierarchy': { topicIds: ['hw-gpu', 'kernel-cuda'], resourceIds: ['hw-cuda'] },
  'Q-gpu-memory-hierarchy': { topicIds: ['hw-memory', 'kernel-cuda'], resourceIds: ['hw-cuda'] },
  'Q-fusion-benefit': { topicIds: ['kernel-triton'] },
  'Q-kv-memory-estimate': {
    topicIds: ['inf-kv'], lessonIds: ['inf-kv'], labIds: ['lab-kv'], resourceIds: ['inf-kv-video'],
  },
  'Q-prefix-cache': {
    topicIds: ['inf-kv'], lessonIds: ['inf-kv'], labIds: ['lab-kv'], resourceIds: ['inf-vllm'],
  },
  'Q-quantization-methods': { topicIds: ['inf-opt', 'hw-precision'] },
  'Q-vllm-request-flow': { lessonIds: ['inf-decode', 'inf-batch'], resourceIds: ['inf-vllm'] },
  'Q-cuda-softmax': { topicIds: ['kernel-cuda', 'kernel-triton'] },
};
