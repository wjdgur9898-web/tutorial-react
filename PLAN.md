# SpeakUp English React 전환 계획

작성일: 2026-12-15
상태: 구현·검증 완료

## 방향

`vanilla` 폴더의 SpeakUp 사이트를 **디자인, 문구, 동작을 그대로 유지**하면서 구조만 React로 바꿉니다. 결과물은 `react` 폴더에 만들고, `vanilla` 폴더는 수정하지 않습니다.

- **기술 구성:** Vite, React 19, React Router 7, JavaScript(TypeScript 아님)
- **제외할 파일:** `선주사무실_조직도.html`, `hello.txt`, `Codex 소개.pptx`(사이트에서 쓰지 않음)

## 진행 상황

### 준비 작업

- [x] **프로젝트 설정:** 설정 파일 작성, 패키지 설치
- [x] **데이터:** `js/data.js`를 `src/data/siteData.js`로 이전. 내용은 같고 항목별로 `export`
- [x] **스타일:** `css/style.css`를 `src/styles/style.css`로 이전. 전역 `scroll-behavior: smooth`만 제거(그대로 두면 페이지를 옮길 때마다 화면이 위로 미끄러지듯 움직임)
- [x] **공통 부분:** 헤더, 푸터, 아코디언, 등장 효과 등의 컴포넌트와 라우팅

### 구현 작업

#### 1. 페이지 작성 (`src/pages/`)

| 완료 | 페이지 | 주소 | 주요 기능 |
|---|---|---|---|
| [x] | Home | `/` | 숫자 카운트업, 후기 슬라이더(자동 넘김, 터치) |
| [x] | Curriculum | `/curriculum` | 레벨 진단, 레벨 탭(`#advanced` 등 주소 연동) |
| [x] | Instructor | `/instructor` | 타임라인, 튜터 소개 |
| [x] | Reviews | `/reviews` | 평점 요약, 레벨·목적 필터, 더 보기 |
| [x] | Pricing | `/pricing` | 요금제, 비교표, FAQ 검색·분류 |
| [x] | Apply | `/apply` | 입력 검증, 선택 요약, 완료 모달(`?plan=premium` 연동) |
| [x] | NotFound | 그 외 | 원본에 없던 간단한 404 안내 |

#### 2. 검증

- [x] 빌드 확인
- [x] 브라우저에서 원본과 화면 비교
- [x] 위 표의 기능 동작 확인
- [x] 모바일 화면 확인

#### 3. 문서

- [x] README 작성(실행 방법, 폴더 구조)

## 폴더 구조

```
react/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ main.jsx        시작점
   ├─ App.jsx         주소별 페이지 연결
   ├─ components/     공통 컴포넌트
   ├─ data/           사이트 데이터, 메뉴
   ├─ hooks/          스크롤·화면 진입 감지
   ├─ pages/          페이지
   ├─ styles/         공통 스타일
   └─ utils/          가격·별점 표시
```

## 원본과 달라지는 점

- 주소가 `curriculum.html`에서 `/curriculum` 형태로 바뀝니다.
- HTML 파일을 더블클릭해서 열 수 없고, `npm run dev`로 실행해야 합니다.
- 신청 폼은 원본처럼 완료 화면만 보여주며, 실제로 전송하지는 않습니다.
