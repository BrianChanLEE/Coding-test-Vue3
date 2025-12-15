<template>
  <div class="result-section">
    <div class="result-box">
      <h3 class="result-title">제출 완료!</h3>
      <p class="result-text">
        총 <strong>{{ total }}</strong>문제 중 
        <strong class="correct-count">{{ correctCount }}</strong>개 정답
      </p>
      <p class="result-percentage">
        정답률: {{ percentage }}%
      </p>
      <button @click="handleRetry" class="btn btn-primary retry-button">
        다시 풀기
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

/**
 * ResultSection 컴포넌트
 * 문제 제출 결과를 표시하는 컴포넌트
 * 
 * @props correctCount - 정답 개수
 * @props total - 전체 문제 수
 * @emits retry - 다시 풀기 버튼 클릭 시 발생
 */

const props = defineProps({
  correctCount: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits(['retry']);

/**
 * 정답률 계산 (computed)
 */
const percentage = computed(() => {
  if (props.total === 0) return 0;
  return Math.round((props.correctCount / props.total) * 100);
});

/**
 * 다시 풀기 핸들러
 */
const handleRetry = () => {
  emit('retry');
};
</script>

<style scoped>
.result-section {
  margin-top: var(--spacing-lg);
  padding: var(--spacing-lg);
  background-color: var(--color-background-light);
  border-radius: var(--border-radius);
}

.result-box {
  text-align: center;
}

.result-title {
  font-size: var(--font-size-lg);
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}

.result-text {
  font-size: var(--font-size-md);
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.correct-count {
  color: var(--color-primary);
  font-size: var(--font-size-lg);
}

.result-percentage {
  font-size: var(--font-size-base);
  color: var(--color-text-light);
  margin-bottom: var(--spacing-lg);
}

.retry-button {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--font-size-base);
}
</style>
