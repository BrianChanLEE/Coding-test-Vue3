<template>
  <div class="course-card" @click="handleClick">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <div v-if="meta">{{ meta }}</div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  meta: { type: String, default: '' },
});

const emit = defineEmits(['click']);

const handleClick = () => {
  emit('click');
};
</script>

<style scoped>
.course-card {
  border: 1px solid var(--color-border);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  background-color: var(--color-white);
  cursor: pointer;
  border-radius: var(--border-radius);
  transition: all 0.2s ease;
}

.course-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.course-card h3 {
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
  font-size: var(--font-size-md);
}

.course-card p {
  color: var(--color-text-light);
  margin-bottom: var(--spacing-xs);
  font-size: var(--font-size-sm);
}
</style>
