import { useEffect, useRef, useState } from 'react';

// 요소가 화면에 한 번이라도 들어오면 true가 됩니다.
export function useInView(threshold = 0) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}
