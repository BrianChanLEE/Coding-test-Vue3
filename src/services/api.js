import axios from 'axios';

// Mock API 서버 기본 URL (환경 변수에서 가져오기)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// axios 인스턴스 생성
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 1. 강의 목록 조회 (Pagination)
 * GET /api/courses
 * 
 * @param {number} page - 페이지 번호 (기본값: 1)
 * @param {number} limit - 페이지당 개수 (기본값: 5)
 * @returns {Promise} { items, total, page, limit }
 */
export const getCourses = async (page = 1, limit = 5) => {
  try {
    const response = await apiClient.get('/courses', {
      params: {
        page: page,
        limit: limit,
      },
    });
    
    // 명세서 형식: { items, total, page, limit }
    return response.data;
  } catch (error) {
    console.error('강의 목록 조회 실패:', error);
    throw error;
  }
};

/**
 * 2. 강의 상세 조회 (레슨 목록 포함)
 * GET /api/courses/:id
 * 
 * @param {string|number} id - 강의 ID
 * @returns {Promise} { id, title, description, lessons: [...] }
 */
export const getCourseById = async (id) => {
  try {
    const response = await apiClient.get(`/courses/${id}`);
    
    // 명세서 형식: 강의 정보 + lessons 배열
    return response.data;
  } catch (error) {
    console.error('강의 상세 조회 실패:', error);
    throw error;
  }
};

/**
 * 3. 레슨 상세 조회
 * GET /api/lessons/:id
 * 
 * @param {string|number} id - 레슨 ID
 * @returns {Promise} { id, courseId, title, content }
 */
export const getLessonById = async (id) => {
  try {
    const response = await apiClient.get(`/lessons/${id}`);
    
    // 명세서 형식: 레슨 정보만 반환
    return response.data;
  } catch (error) {
    console.error('레슨 상세 조회 실패:', error);
    throw error;
  }
};

/**
 * 4. 레슨 문제 목록 조회
 * GET /api/lessons/:id/questions
 * 
 * @param {string|number} id - 레슨 ID
 * @returns {Promise} 문제 배열 또는 빈 배열
 */
export const getLessonQuestions = async (id) => {
  try {
    const response = await apiClient.get(`/lessons/${id}/questions`);
    
    // 명세서 형식: 문제 배열 또는 빈 배열 []
    return response.data;
  } catch (error) {
    console.error('문제 목록 조회 실패:', error);
    throw error;
  }
};

/**
 * 5. 레슨 문제 제출
 * POST /api/lessons/:id/submit
 * 
 * @param {string|number} lessonId - 레슨 ID
 * @param {Array<number>} answers - 선택한 보기의 index 배열 [0, 1, 2, ...]
 * @returns {Promise} { correctCount, total }
 */
export const submitAnswers = async (lessonId, answers) => {
  try {
    const response = await apiClient.post(`/lessons/${lessonId}/submit`, {
      answers: answers, // 명세서 형식: { answers: [0, 1, 2, ...] }
    });
    
    // 명세서 형식: { correctCount, total }
    return response.data;
  } catch (error) {
    console.error('답안 제출 실패:', error);
    throw error;
  }
};

