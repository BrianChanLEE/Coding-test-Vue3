<template>
  <div class="pagination">
    <button @click="goToPrevious" :disabled="currentPage === 1">이전</button>
    <span>{{ currentPage }} / {{ totalPages }}</span>
    <button @click="goToNext" :disabled="currentPage === totalPages">다음</button>
  </div>
</template>

<script setup>
const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
});

const emit = defineEmits(['page-change']);

const goToPrevious = () => {
  if (props.currentPage > 1) {
    emit('page-change', props.currentPage - 1);
  }
};

const goToNext = () => {
  if (props.currentPage < props.totalPages) {
    emit('page-change', props.currentPage + 1);
  }
};
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.pagination button {
  padding: var(--spacing-xs) var(--spacing-md);
  border: 1px solid var(--color-border);
  background-color: var(--color-white);
  cursor: pointer;
  border-radius: var(--border-radius);
  transition: all 0.2s ease;
}

.pagination button:hover:not(:disabled) {
  background-color: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

.pagination button:disabled {
  background-color: var(--color-background);
  cursor: not-allowed;
  opacity: 0.5;
}

.pagination span {
  font-weight: bold;
  color: var(--color-text);
}
</style>
