# Vue 3 온라인 학습 플랫폼

Vue 3 Composition API를 활용한 온라인 학습 플랫폼 SPA입니다.

## 프로젝트 개요

본 프로젝트는 Vue 3의 핵심 개념과 클린 코드 원칙을 적용한 학습 플랫폼입니다. 강의 목록, 강의 상세, 레슨 상세 페이지로 구성되어 있으며, 문제 풀이 기능을 제공합니다.

## 기술 스택

- **프레임워크**: Vue 3.5.24
- **빌드 도구**: Vite 7.2.4
- **라우팅**: Vue Router 4.6.4
- **HTTP 클라이언트**: Axios 1.13.2
- **Mock API**: Express 5.2.1

## 설치 및 실행 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일이 이미 포함되어 있습니다:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

필요시 API URL을 수정할 수 있습니다.

### 3. Mock API 서버 실행

터미널 창을 하나 열어서 다음 명령어를 실행합니다:

```bash
npm run api
```

Mock API 서버가 `http://localhost:3000`에서 실행됩니다.

### 4. 개발 서버 실행

새로운 터미널 창을 열어서 다음 명령어를 실행합니다:

```bash
npm run dev
```

개발 서버가 실행되면 브라우저에서 표시되는 URL(일반적으로 `http://localhost:5173`)로 접속합니다.

### 5. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 프로젝트 구조

```
vue-learning-platform/
├── public/                 # 정적 파일
├── src/
│   ├── assets/            # 이미지, 스타일 등
│   ├── components/        # 재사용 가능한 컴포넌트
│   │   └── common/        # 공통 컴포넌트
│   │       ├── CourseCard.vue      # 강의/레슨 카드 컴포넌트
│   │       ├── LoadingSpinner.vue  # 로딩 스피너
│   │       ├── EmptyState.vue      # 빈 상태 표시
│   │       ├── Pagination.vue      # 페이지네이션
│   │       ├── QuestionItem.vue    # 문제 아이템 컴포넌트
│   │       └── ResultSection.vue   # 결과 표시 컴포넌트
│   ├── composables/       # Vue Composables
│   │   └── useAsyncState.js        # 비동기 상태 관리
│   ├── views/             # 페이지 컴포넌트
│   │   ├── CourseListView.vue      # 강의 목록 페이지
│   │   ├── CourseDetailView.vue    # 강의 상세 페이지
│   │   └── LessonDetailView.vue    # 레슨 상세 페이지
│   ├── services/          # API 서비스
│   │   └── api.js         # API 클라이언트
│   ├── router/            # 라우터 설정
│   │   └── index.js
│   ├── App.vue            # 루트 컴포넌트
│   ├── main.js            # 진입점
│   └── style.css          # 전역 스타일 (CSS 변수)
├── .env                   # 환경 변수
├── db.json                # Mock API 데이터
├── server.js              # Mock API 서버
├── package.json
└── vite.config.js
```

## 주요 기능

### 1. 강의 목록 페이지 (`/`)

- 강의 목록을 페이지네이션과 함께 표시 (페이지당 5개)
- 카드 형태의 컴포넌트로 각 강의 표시
- 강의 카드 클릭 시 상세 페이지로 이동
- 로딩 및 에러 상태 처리

### 2. 강의 상세 페이지 (`/course/:id`)

- 선택한 강의의 상세 정보 표시
- 해당 강의에 포함된 레슨 목록 표시
- 레슨 클릭 시 레슨 상세 페이지로 이동
- 레슨이 없는 경우 빈 상태 UI 표시

### 3. 레슨 상세 페이지 (`/lesson/:id`)

- 레슨 내용 표시
- 문제 목록 표시 (있는 경우)
- 선택지를 통한 답안 선택
- 모든 문제에 답한 후 제출 가능
- 제출 결과(정답 개수) 표시
- 다시 풀기 기능

## 핵심 구현 사항

### Vue 3 Composition API 활용

#### 1. **ref와 reactive**
- `ref`: 단일 값의 반응형 상태 관리 (예: 현재 페이지 번호)
- `reactive`: 객체의 반응형 상태 관리 (예: 강의 목록, 로딩 상태)

#### 2. **computed** (필수 평가 항목)
- 전체 페이지 수 계산
- 제출 가능 여부 계산
- 정답률 계산
- 의존하는 데이터가 변경될 때만 재계산 (캐싱)

#### 3. **watch** (필수 평가 항목)
- 페이지 번호 변경 감지
- 페이지 변경 시 자동으로 새로운 데이터 조회

#### 4. **props와 emit** (필수 평가 항목)
- `props`: 부모 컴포넌트에서 자식 컴포넌트로 데이터 전달
- `emit`: 자식 컴포넌트에서 부모 컴포넌트로 이벤트 전달

### 클린 코드 아키텍처

#### 1. **환경 변수 관리**
```javascript
// .env
VITE_API_BASE_URL=http://localhost:3000/api

// api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
```

**장점:**
- 환경별 설정 분리 가능
- 배포 환경에 따른 유연한 설정
- 보안 향상 (민감한 정보 분리)

#### 2. **Composable 패턴 (useAsyncState)**

비동기 작업의 로딩/에러 상태를 관리하는 재사용 가능한 로직:

```javascript
const { state: asyncState, execute } = useAsyncState();

const fetchData = async () => {
  await execute(async () => {
    const response = await api.getData();
    return response.data;
  }, '데이터를 불러오는데 실패했습니다.');
};
```

**장점:**
- 중복되는 try-catch-finally 패턴 제거 (DRY 원칙)
- 일관된 에러 처리
- 코드 가독성 향상
- 유지보수 용이

#### 3. **컴포넌트 세분화**

단일 책임 원칙(SRP)을 적용하여 컴포넌트를 작은 단위로 분리:

- **QuestionItem**: 개별 문제 표시
- **ResultSection**: 제출 결과 표시
- **CourseCard**: 강의/레슨 카드
- **Pagination**: 페이지네이션
- **LoadingSpinner**: 로딩 상태
- **EmptyState**: 빈 상태

**장점:**
- 재사용성 향상
- 테스트 용이성 증가
- 코드 가독성 향상
- 유지보수 편의성

#### 4. **CSS 변수 시스템**

전역 CSS 변수로 디자인 토큰 관리:

```css
:root {
  /* 색상 변수 */
  --color-primary: #4CAF50;
  --color-text: #333;
  --color-border: #ddd;
  
  /* 간격 변수 */
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 20px;
  
  /* 폰트 크기 */
  --font-size-base: 1rem;
  --font-size-lg: 1.25rem;
}
```

**장점:**
- 디자인 일관성 유지
- 테마 변경 용이
- 유지보수성 향상
- 중복 코드 제거

### 템플릿 디렉티브

- **v-for**: 리스트 렌더링 (강의 목록, 레슨 목록, 문제 목록)
- **v-if / v-else**: 조건부 렌더링 (로딩, 에러, 빈 상태)
- **v-model**: 양방향 데이터 바인딩 (답안 선택)

### 상태 관리

- 로딩 상태: API 호출 중 로딩 스피너 표시
- 에러 상태: API 호출 실패 시 에러 메시지 표시
- 빈 상태: 데이터가 없을 때 안내 메시지 표시

## 코드 특징

### 핵심 원칙

- **한국어 주석**: 모든 주요 코드에 한국어 주석 포함
- **컴포넌트 분리**: 재사용 가능한 컴포넌트로 구조화
- **에러 처리**: 일관된 에러 처리 로직 (useAsyncState)
- **사용자 경험**: 로딩, 에러, 빈 상태에 대한 적절한 UI 제공

### 클린 코드 원칙 적용

#### DRY (Don't Repeat Yourself)
- useAsyncState Composable로 중복 제거
- CSS 변수로 스타일 중복 제거

#### SRP (Single Responsibility Principle)
- 각 컴포넌트가 하나의 명확한 책임만 가짐
- QuestionItem, ResultSection 등 세분화된 컴포넌트

#### Separation of Concerns
- 스타일과 로직 분리
- 환경 설정 분리 (.env)
- API 레이어 분리 (services/api.js)

#### KISS (Keep It Simple, Stupid)
- 간결한 함수 구조
- 명확한 네이밍
- 불필요한 복잡성 제거

#### Composition over Inheritance
- Vue 3 Composition API 활용
- Composable 패턴 적용

### 네이밍 컨벤션

- **컴포넌트**: PascalCase (`CourseCard`, `LoadingSpinner`)
- **함수**: camelCase (`fetchCourses`, `handlePageChange`)
- **상수**: UPPER_SNAKE_CASE (`ITEMS_PER_PAGE`, `API_BASE_URL`)
- **라우트 이름**: kebab-case (`course-list`, `lesson-detail`)



## 참고 문서

- [Vue 3 공식 문서](https://vuejs.org/)
- [Vue Router 공식 문서](https://router.vuejs.org/)
- [Composition API 가이드](https://vuejs.org/guide/extras/composition-api-faq.html)
- [Clean Code 원칙](https://clean-code-developer.com/)

## 라이선스

MIT License

## 작성자
https://github.com/BrianChanLEE
