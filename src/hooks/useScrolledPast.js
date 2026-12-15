import { useEffect, useState } from 'react';

// 세로 스크롤이 offset(px)을 넘었는지 알려줍니다.
export function useScrolledPast(offset) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return past;
}
