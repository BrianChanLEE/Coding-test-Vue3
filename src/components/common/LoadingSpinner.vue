<template>
  <div class="loading-spinner">
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  message: { type: String, default: '로딩 중...' },
});
</script>

<style scoped>
.loading-spinner {
  text-align: center;
  padding: var(--spacing-xl);
}

.loading-spinner p {
  color: var(--color-text-light);
  font-size: var(--font-size-base);
}
</style>
