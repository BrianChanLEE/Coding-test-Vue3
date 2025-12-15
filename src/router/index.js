import { createRouter, createWebHistory } from 'vue-router';
import CourseListView from '../views/CourseListView.vue';
import CourseDetailView from '../views/CourseDetailView.vue';
import LessonDetailView from '../views/LessonDetailView.vue';

/**
 * 라우터 설정
 * Vue Router를 사용하여 SPA의 페이지 네비게이션을 관리합니다.
 */
const router = createRouter({
  // HTML5 히스토리 모드 사용
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'course-list',
      component: CourseListView,
      meta: {
        title: '강의 목록',
      },
    },
    {
      path: '/course/:id',
      name: 'course-detail',
      component: CourseDetailView,
      meta: {
        title: '강의 상세',
      },
    },
    {
      path: '/lesson/:id',
      name: 'lesson-detail',
      component: LessonDetailView,
      meta: {
        title: '레슨 상세',
      },
    },
  ],
});

// 페이지 타이틀 설정
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Vue 학습 플랫폼';
  next();
});

export default router;
