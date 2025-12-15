<template>
  <div class="question-item">
    <!-- 문제 제목 -->
    <h3 class="question-title">{{ index + 1 }}. {{ question.question }}</h3>
    
    <!-- 선택지 목록 -->
    <div class="options-list">
      <label
        v-for="(option, optionIndex) in question.options"
        :key="optionIndex"
        class="option-item"
      >
        <input
          type="radio"
          :name="`question-${question.id}`"
          :value="optionIndex"
          :checked="selectedAnswer === optionIndex"
          @change="handleAnswerChange(optionIndex)"
          :disabled="disabled"
        />
        <span class="option-text">{{ option }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
/**
 * QuestionItem 컴포넌트
 * 개별 문제와 선택지를 표시하는 컴포넌트
 * 
 * @props question - 문제 객체 { id, question, options }
 * @props index - 문제 번호 (0부터 시작)
 * @props selectedAnswer - 선택된 답안 인덱스
 * @props disabled - 제출 후 비활성화 여부
 * @emits answer-change - 답안 선택 시 발생 (questionIndex, answerIndex)
 */

const props = defineProps({
  question: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    required: true,
  },
  selectedAnswer: {
    type: Number,
    default: null,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['answer-change']);

/**
 * 답안 선택 핸들러
 */
const handleAnswerChange = (answerIndex) => {
  emit('answer-change', props.index, answerIndex);
};
</script>

<style scoped>
.question-item {
  background-color: var(--color-white);
  border: 1px solid var(--color-border-light);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
  border-radius: var(--border-radius);
}

.question-title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--spacing-md) 0;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.option-item {
  display: flex;
  align-items: center;
  padding: var(--spacing-sm);
  border: 1px solid var(--color-border-light);
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.option-item:hover {
  background-color: var(--color-background);
}

.option-item input[type="radio"] {
  margin-right: var(--spacing-sm);
  cursor: pointer;
}

.option-item input[type="radio"]:disabled {
  cursor: not-allowed;
}

.option-text {
  flex: 1;
  color: var(--color-text);
}
</style>
