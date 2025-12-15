<template>
  <div class="course-detail-view container">
    <button @click="goBack" class="btn btn-secondary back-button">← 목록으로</button>
    
    <LoadingSpinner v-if="asyncState.loading" message="강의 정보를 불러오는 중..." />
    
    <div v-else-if="asyncState.error" class="error-message">
      <p>{{ asyncState.error }}</p>
      <button @click="fetchCourseDetail" class="btn btn-primary">다시 시도</button>
    </div>
    
    <div v-else class="course-detail">
      <div class="course-info">
        <h1 class="course-title">{{ state.course.title }}</h1>
        <p class="course-description">{{ state.course.description }}</p>
      </div>
      
      <div class="lessons-section">
        <h2 class="section-title">레슨 목록</h2>
        
        <EmptyState 
          v-if="state.lessons.length === 0" 
          message="이 강의에는 아직 레슨이 없습니다" 
        />
        
        <div v-else class="lessons-list">
          <div
            v-for="lesson in state.lessons"
            :key="lesson.id"
            class="lesson-item"
            @click="goToLessonDetail(lesson.id)"
          >
            <h3 class="lesson-title">{{ lesson.title }}</h3>
            <p class="lesson-description">{{ lesson.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getCourseById } from '../services/api';
import { useAsyncState } from '../composables/useAsyncState';
import LoadingSpinner from '../components/common/LoadingSpinner.vue';
import EmptyState from '../components/common/EmptyState.vue';

/**
 * CourseDetailView 컴포넌트
 * 강의 상세 정보와 레슨 목록을 표시하는 페이지
 * 
 * 리팩토링 내용:
 * 1. useAsyncState Composable 사용
 * 2. CSS 변수 활용
 */

const router = useRouter();
const route = useRoute();

// 비동기 상태 관리 Composable 사용
const { state: asyncState, execute } = useAsyncState();

const state = reactive({
  course: {},
  lessons: [],
});

/**
 * 강의 상세 정보 조회
 */
const fetchCourseDetail = async () => {
  await execute(async () => {
    const courseId = route.params.id;
    const response = await getCourseById(courseId);
    
    state.course = {
      id: response.id,
      title: response.title,
      description: response.description
    };
    state.lessons = response.lessons || [];
  }, '강의 정보를 불러오는데 실패했습니다.');
};

const goToLessonDetail = (lessonId) => {
  router.push({ name: 'lesson-detail', params: { id: lessonId } });
};

const goBack = () => {
  router.push({ name: 'course-list' });
};

onMounted(() => {
  fetchCourseDetail();
});
</script>

<style scoped>
.back-button {
  margin-bottom: var(--spacing-lg);
}

.course-info {
  background-color: var(--color-background-light);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
  border-radius: var(--border-radius);
}

.course-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
}

.course-description {
  color: var(--color-text-light);
}

.lessons-section {
  margin-top: var(--spacing-xl);
}

.section-title {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-sm);
  border-bottom: 2px solid var(--color-primary);
}

.lessons-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.lesson-item {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  padding: var(--spacing-md);
  cursor: pointer;
  border-radius: var(--border-radius);
  transition: all 0.2s ease;
}

.lesson-item:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.lesson-title {
  font-size: var(--font-size-md);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
}

.lesson-description {
  color: var(--color-text-light);
  font-size: var(--font-size-sm);
}
</style>
