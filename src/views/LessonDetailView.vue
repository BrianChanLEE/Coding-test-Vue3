<template>
  <div class="lesson-detail-view">
    <!-- 뒤로 가기 버튼 -->
    <button @click="goBack" class="btn btn-secondary back-button">← 강의로 돌아가기</button>
    
    <!-- 로딩 상태 -->
    <LoadingSpinner v-if="asyncState.loading" message="레슨 정보를 불러오는 중..." />
    
    <div v-else-if="asyncState.error" class="error-message">
      <p>{{ asyncState.error }}</p>
      <button @click="fetchLessonDetail" class="btn btn-primary">다시 시도</button>
    </div>
    
    <!-- 레슨 상세 정보 -->
    <div v-else class="lesson-detail">
      <!-- 레슨 정보 -->
      <div class="lesson-info">
        <h1 class="lesson-title">{{ state.lesson.title }}</h1>
        <p class="lesson-description">{{ state.lesson.description }}</p>
        <div v-if="state.lesson.content" class="lesson-content">
          {{ state.lesson.content }}
        </div>
      </div>
      
      <!-- 문제 섹션 -->
      <div class="questions-section">
        <h2 class="section-title">문제</h2>
        
        <!-- 빈 상태 -->
        <EmptyState 
          v-if="state.questions.length === 0" 
          message="이 레슨에는 문제가 없습니다" 
        />
        
        <!-- 문제 목록 -->
        <div v-else class="questions-list">
          <!-- QuestionItem 컴포넌트 사용 -->
          <QuestionItem
            v-for="(question, index) in state.questions"
            :key="question.id"
            :question="question"
            :index="index"
            :selected-answer="state.answers[index]"
            :disabled="state.submitted"
            @answer-change="handleAnswerChange"
          />
          
          <!-- 제출 결과 표시 -->
          <ResultSection
            v-if="state.submitted"
            :correct-count="state.result?.correctCount || 0"
            :total="state.result?.total || 0"
            @retry="resetAnswers"
          />
          
          <!-- 제출 버튼 -->
          <div v-else class="submit-section">
            <button
              @click="submitAnswers"
              :disabled="!canSubmit"
              class="btn btn-primary submit-button"
            >
              {{ canSubmit ? '답안 제출' : '모든 문제에 답해주세요' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getLessonById, getLessonQuestions, submitAnswers as submitAnswersAPI } from '../services/api';
import { useAsyncState } from '../composables/useAsyncState';
import LoadingSpinner from '../components/common/LoadingSpinner.vue';
import EmptyState from '../components/common/EmptyState.vue';
import QuestionItem from '../components/common/QuestionItem.vue';
import ResultSection from '../components/common/ResultSection.vue';

/**
 * LessonDetailView 컴포넌트
 * 레슨 상세 정보와 문제를 표시하는 페이지
 * 
 * 리팩토링 내용:
 * 1. useAsyncState Composable 사용 (중복 코드 제거)
 * 2. QuestionItem 컴포넌트로 문제 표시 분리
 * 3. ResultSection 컴포넌트로 결과 표시 분리
 * 4. CSS 변수 활용
 */

const router = useRouter();
const route = useRoute();

// 비동기 상태 관리 Composable 사용
const { state: asyncState, execute } = useAsyncState();

/**
 * 레슨 및 문제 상태 관리
 */
const state = reactive({
  lesson: {},         // 레슨 정보
  questions: [],      // 문제 목록
  answers: [],        // 사용자 답안 (인덱스 배열)
  submitted: false,   // 제출 여부
  result: null,       // 제출 결과
});

/**
 * computed로 제출 가능 여부 계산
 * 모든 문제에 답안이 선택되었는지 확인
 */
const canSubmit = computed(() => {
  if (state.questions.length === 0) return false;
  
  return state.answers.length === state.questions.length &&
         state.answers.every(answer => answer !== undefined && answer !== null);
});

/**
 * 레슨 상세 정보 조회 함수
 * useAsyncState의 execute를 사용하여 에러 처리 간소화
 */
const fetchLessonDetail = async () => {
  await execute(async () => {
    const lessonId = route.params.id;
    
    // 레슨 정보와 문제 목록을 병렬로 조회
    const [lessonData, questionsData] = await Promise.all([
      getLessonById(lessonId),
      getLessonQuestions(lessonId)
    ]);
    
    state.lesson = lessonData;
    state.questions = questionsData;
    
    // 답안 배열 초기화 (문제 수만큼)
    state.answers = new Array(questionsData.length).fill(null);
  }, '레슨 정보를 불러오는데 실패했습니다.');
};

/**
 * 답안 선택 핸들러
 * QuestionItem 컴포넌트에서 emit된 이벤트 수신
 */
const handleAnswerChange = (questionIndex, answerIndex) => {
  state.answers[questionIndex] = answerIndex;
};

/**
 * 답안 제출 함수
 */
const submitAnswers = async () => {
  await execute(async () => {
    const lessonId = route.params.id;
    const result = await submitAnswersAPI(lessonId, state.answers);
    
    state.result = result;
    state.submitted = true;
  }, '답안 제출에 실패했습니다.');
};

/**
 * 답안 초기화 (다시 풀기)
 * ResultSection 컴포넌트에서 emit된 이벤트 수신
 */
const resetAnswers = () => {
  state.answers = new Array(state.questions.length).fill(null);
  state.submitted = false;
  state.result = null;
};

/**
 * 강의 상세 페이지로 돌아가기
 */
const goBack = () => {
  if (state.lesson.courseId) {
    router.push({ name: 'course-detail', params: { id: state.lesson.courseId } });
  } else {
    router.push({ name: 'course-list' });
  }
};

/**
 * 컴포넌트 마운트 시 레슨 상세 정보 조회
 */
onMounted(() => {
  fetchLessonDetail();
});
</script>

<style scoped>
.lesson-detail-view {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--spacing-lg);
}

.back-button {
  margin-bottom: var(--spacing-lg);
}

.lesson-info {
  background-color: var(--color-background-light);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
  border-radius: var(--border-radius);
}

.lesson-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
}

.lesson-description {
  color: var(--color-text-light);
  margin-bottom: var(--spacing-md);
}

.lesson-content {
  margin-top: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--color-white);
  border-left: 4px solid var(--color-primary);
  border-radius: var(--border-radius);
}

.questions-section {
  margin-top: var(--spacing-xl);
}

.section-title {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-sm);
  border-bottom: 2px solid var(--color-primary);
}

.questions-list {
  margin-top: var(--spacing-lg);
}

.submit-section {
  margin-top: var(--spacing-lg);
  text-align: center;
}

.submit-button {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: var(--font-size-base);
  font-weight: 600;
  min-width: 200px;
}
</style>
