import Accordion from './Accordion';

export default function FaqAccordion({ items }) {
  return (
    <Accordion
      items={items.map(f => ({
        id: f.q,
        header: <span><em className="faq-cat">{f.category}</em>{f.q}</span>,
        body: <p>{f.a}</p>,
      }))}
    />
  );
}
