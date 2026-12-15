// 헤더·푸터 메뉴
export const NAV = [
  { to: '/curriculum', label: '커리큘럼' },
  { to: '/instructor', label: '강사 소개' },
  { to: '/reviews', label: '수강 후기' },
  { to: '/pricing', label: '수강료·FAQ' },
];

// 페이지 하단 "다음 단계" 안내 (홈 → 커리큘럼 → 강사 → 후기 → 수강료 → 신청)
export const NEXT = {
  '/': { to: '/curriculum', eyebrow: 'NEXT', title: '어떤 내용을 배우는지 궁금하다면?', btn: '커리큘럼 자세히 보기' },
  '/curriculum': { to: '/instructor', eyebrow: 'NEXT', title: '누가 가르치는지 만나보세요', btn: '강사 소개 보기' },
  '/instructor': { to: '/reviews', eyebrow: 'NEXT', title: '먼저 수강한 분들의 이야기', btn: '수강 후기 보기' },
  '/reviews': { to: '/pricing', eyebrow: 'NEXT', title: '나에게 맞는 요금제를 골라보세요', btn: '수강료 보기' },
  '/pricing': { to: '/apply', eyebrow: 'START', title: '첫 1주는 무료로 들어보세요', btn: '무료 체험 신청하기' },
};
