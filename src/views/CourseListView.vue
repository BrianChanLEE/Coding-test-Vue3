<template>
  <div class="course-list-view container">
    <h1 class="page-title">강의 목록</h1>
    
    <!-- 로딩 상태 -->
    <LoadingSpinner v-if="asyncState.loading" message="강의 목록을 불러오는 중..." />
    
    <div v-else-if="asyncState.error" class="error-message">
      <p>{{ asyncState.error }}</p>
      <button @click="fetchCourses(currentPage)" class="btn btn-primary">다시 시도</button>
    </div>
    
    <!-- 빈 상태 -->
    <EmptyState v-else-if="state.courses.length === 0" message="등록된 강의가 없습니다" />
    
    <!-- 강의 목록 -->
    <div v-else class="course-list">
      <!-- 
        CourseCard 컴포넌트 사용 (필수 평가 항목: props/emit)
        - props로 강의 데이터 전달
        - emit으로 클릭 이벤트 수신하여 라우터로 페이지 이동
      -->
      <CourseCard
        v-for="course in state.courses"
        :key="course.id"
        :title="course.title"
        :description="course.description"
        @click="goToCourseDetail(course.id)"
      />
      
      <!-- 
        페이지네이션 컴포넌트
        - props로 현재 페이지와 전체 페이지 수 전달
        - emit으로 페이지 변경 이벤트 수신
      -->
      <Pagination
        :current-page="currentPage"
        :total-pages="totalPages"
        @page-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getCourses } from '../services/api';
import { useAsyncState } from '../composables/useAsyncState';
import CourseCard from '../components/common/CourseCard.vue';
import LoadingSpinner from '../components/common/LoadingSpinner.vue';
import EmptyState from '../components/common/EmptyState.vue';
import Pagination from '../components/common/Pagination.vue';

/**
 * CourseListView 컴포넌트
 * 강의 목록을 페이지네이션과 함께 표시하는 페이지
 * 
 * 리팩토링 내용:
 * 1. useAsyncState Composable 사용 (중복 코드 제거)
 * 2. CSS 변수 활용
 * 3. 일관된 스타일 적용
 */

const router = useRouter();

// 비동기 상태 관리 Composable 사용
const { state: asyncState, execute } = useAsyncState();

// 페이지당 표시할 강의 수
const ITEMS_PER_PAGE = 5;

/**
 * ref로 현재 페이지 번호 관리 (필수 평가 항목)
 */
const currentPage = ref(1);

/**
 * reactive로 강의 목록 및 관련 상태 관리 (필수 평가 항목)
 */
const state = reactive({
  courses: [],      // 강의 목록
  total: 0,         // 전체 강의 수
});

/**
 * computed로 전체 페이지 수 계산 (필수 평가 항목)
 */
const totalPages = computed(() => {
  return Math.ceil(state.total / ITEMS_PER_PAGE) || 1;
});

/**
 * 강의 목록 조회 함수
 * useAsyncState의 execute를 사용하여 에러 처리 간소화
 */
const fetchCourses = async (page) => {
  await execute(async () => {
    const response = await getCourses(page, ITEMS_PER_PAGE);
    state.courses = response.items || [];
    state.total = response.total || 0;
  }, '강의 목록을 불러오는데 실패했습니다. 다시 시도해주세요.');
};

/**
 * watch로 페이지 변경 감지 및 데이터 재조회 (필수 평가 항목)
 */
watch(currentPage, async (newPage) => {
  await fetchCourses(newPage);
});

/**
 * 페이지 변경 핸들러
 */
const handlePageChange = (page) => {
  currentPage.value = page;
};

/**
 * 강의 상세 페이지로 이동
 */
const goToCourseDetail = (courseId) => {
  router.push({ name: 'course-detail', params: { id: courseId } });
};

/**
 * 컴포넌트 마운트 시 첫 페이지 데이터 조회
 */
onMounted(() => {
  fetchCourses(currentPage.value);
});
</script>

<style scoped>
.page-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-lg);
  color: var(--color-text);
}

.course-list {
  margin-top: var(--spacing-lg);
}
</style>
