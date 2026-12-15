import { useScrolledPast } from '../hooks/useScrolledPast';

export default function ToTop() {
  const show = useScrolledPast(600);
  return (
    <button
      type="button"
      className={`to-top${show ? ' show' : ''}`}
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  );
}
