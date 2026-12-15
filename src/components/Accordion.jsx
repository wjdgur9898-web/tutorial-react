import { useRef, useState } from 'react';

// 한 번에 하나만 열리는 아코디언. items: [{ id, header, body }]
export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="accordion">
      {items.map(item => (
        <AccordionItem
          key={item.id}
          header={item.header}
          open={item.id === openId}
          onToggle={() => setOpenId(item.id === openId ? null : item.id)}
        >
          {item.body}
        </AccordionItem>
      ))}
    </div>
  );
}

function AccordionItem({ header, open, onToggle, children }) {
  const bodyRef = useRef(null);
  const [height, setHeight] = useState(0);

  const handleClick = () => {
    setHeight(bodyRef.current.scrollHeight); // 열릴 때 필요한 실제 높이
    onToggle();
  };

  return (
    <div className={`accordion__item${open ? ' open' : ''}`}>
      <button type="button" className="accordion__header" aria-expanded={open} onClick={handleClick}>
        {header}
        <span className="accordion__icon">+</span>
      </button>
      <div className="accordion__body" ref={bodyRef} style={open ? { maxHeight: height } : undefined}>
        {children}
      </div>
    </div>
  );
}
