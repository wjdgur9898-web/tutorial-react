import Reveal from './Reveal';

export default function SectionHeading({ title, subtitle }) {
  return (
    <>
      <Reveal as="h2" className="section__title">{title}</Reveal>
      {subtitle && <Reveal as="p" className="section__subtitle">{subtitle}</Reveal>}
    </>
  );
}
