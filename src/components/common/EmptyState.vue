<template>
  <div class="empty-state">
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  message: { type: String, default: '데이터가 없습니다' },
});
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: var(--spacing-xl) var(--spacing-lg);
  color: var(--color-text-lighter);
  font-size: var(--font-size-base);
}
</style>
