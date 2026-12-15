// 필터 버튼 묶음
export default function Chips({ options, value, onChange }) {
  return (
    <div className="chips">
      {options.map(o => (
        <button
          key={o}
          type="button"
          className={`chip${o === value ? ' active' : ''}`}
          aria-pressed={o === value}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
