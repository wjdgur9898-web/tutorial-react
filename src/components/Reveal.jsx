import { useInView } from '../hooks/useInView';

// 스크롤 등장 효과. 예: <Reveal as="article" className="feature">…</Reveal>
export default function Reveal({ as: Tag = 'div', className = '', ...props }) {
  const [ref, visible] = useInView(0.12);
  return <Tag ref={ref} className={`${className} reveal${visible ? ' visible' : ''}`.trim()} {...props} />;
}
