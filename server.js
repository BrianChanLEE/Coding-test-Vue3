import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

// 미들웨어 설정
app.use(cors());
app.use(express.json());

// Mock 데이터 - 명세서 준수
// 1. courses: id, title, description (총 12개 - 명세서 total: 12)
const courses = [
  { id: 1, title: "Vue 3 기초", description: "Composition API 입문" },
  { id: 2, title: "Vue 3 반응형", description: "ref와 reactive" },
  { id: 3, title: "Vue Router", description: "SPA 라우팅" },
  { id: 4, title: "컴포넌트", description: "props와 emit" },
  { id: 5, title: "상태 관리", description: "computed와 watch" },
  { id: 6, title: "API 연동", description: "axios 활용" },
  { id: 7, title: "고급 패턴", description: "Composables" },
  { id: 8, title: "테스팅", description: "Vitest" },
  { id: 9, title: "최적화", description: "성능 향상" },
  { id: 10, title: "TypeScript", description: "타입 안정성" },
  { id: 11, title: "Pinia", description: "상태 관리" },
  { id: 12, title: "실전", description: "프로젝트" }
];

// 2. lessons: id, courseId, title, content (명세서 필수 필드)
const lessons = [
  { id: 1, courseId: 1, title: "Composition API 개요", content: "Composition API 기본 개념" },
  { id: 2, courseId: 1, title: "setup 함수", content: "setup 함수 사용법" },
  { id: 3, courseId: 2, title: "ref", content: "ref 사용법" },
  { id: 4, courseId: 2, title: "reactive", content: "reactive 사용법" }
];

// 3. questions: id, question, options (명세서 형식)
const questions = {
  1: [
    {
      id: 1,
      question: "Composition API의 주요 장점은 무엇인가요?",
      options: [
        "로직을 기능 단위로 재사용할 수 있다",
        "템플릿 문법이 사라진다"
      ],
      correctAnswer: 0
    }
  ]
};

/**
 * 1. 강의 목록 조회 (Pagination)
 * GET /api/courses
 */
app.get('/api/courses', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  const items = courses.slice(startIndex, endIndex);
  
  res.json({
    items: items,
    total: courses.length,
    page: page,
    limit: limit
  });
});

/**
 * 2. 강의 상세 조회 (레슨 목록 포함)
 * GET /api/courses/:id
 */
app.get('/api/courses/:id', (req, res) => {
  const courseId = parseInt(req.params.id);
  const course = courses.find(c => c.id === courseId);
  
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }
  
  const courseLessons = lessons.filter(l => l.courseId === courseId);
  
  res.json({
    ...course,
    lessons: courseLessons
  });
});

/**
 * 3. 레슨 상세 조회
 * GET /api/lessons/:id
 */
app.get('/api/lessons/:id', (req, res) => {
  const lessonId = parseInt(req.params.id);
  const lesson = lessons.find(l => l.id === lessonId);
  
  if (!lesson) {
    return res.status(404).json({ message: "Lesson not found" });
  }
  
  res.json(lesson);
});

/**
 * 4. 레슨 문제 목록 조회
 * GET /api/lessons/:id/questions
 */
app.get('/api/lessons/:id/questions', (req, res) => {
  const lessonId = parseInt(req.params.id);
  const lessonQuestions = questions[lessonId] || [];
  
  // correctAnswer 필드를 제거하고 반환 (클라이언트에 정답 노출 방지)
  const questionsWithoutAnswers = lessonQuestions.map(q => ({
    id: q.id,
    question: q.question,
    options: q.options
  }));
  
  res.json(questionsWithoutAnswers);
});

/**
 * 5. 레슨 문제 제출
 * POST /api/lessons/:id/submit
 */
app.post('/api/lessons/:id/submit', (req, res) => {
  const lessonId = parseInt(req.params.id);
  const { answers } = req.body;
  
  const lessonQuestions = questions[lessonId] || [];
  
  if (lessonQuestions.length === 0) {
    return res.json({
      correctCount: 0,
      total: 0
    });
  }
  
  // 정답 개수 계산
  let correctCount = 0;
  answers.forEach((answerIndex, questionIndex) => {
    if (lessonQuestions[questionIndex] && 
        lessonQuestions[questionIndex].correctAnswer === answerIndex) {
      correctCount++;
    }
  });
  
  res.json({
    correctCount: correctCount,
    total: lessonQuestions.length
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`\n Mock API Server is running on http://localhost:${PORT}`);
  console.log(`\n📚 Available endpoints:`);
  console.log(`   GET  /api/courses`);
  console.log(`   GET  /api/courses/:id`);
  console.log(`   GET  /api/lessons/:id`);
  console.log(`   GET  /api/lessons/:id/questions`);
  console.log(`   POST /api/lessons/:id/submit\n`);
});
