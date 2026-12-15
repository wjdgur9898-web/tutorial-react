import { Link, useLocation } from 'react-router-dom';
import { NEXT } from '../data/navigation';

export default function NextBand() {
  const { pathname } = useLocation();
  const next = NEXT[pathname.replace(/(.)\/$/, '$1')]; // 끝의 "/"는 무시
  if (!next) return null;

  return (
    <section className="next-band">
      <div className="container next-band__inner">
        <div>
          <p className="label">{next.eyebrow}</p>
          <h2>{next.title}</h2>
        </div>
        <Link to={next.to} className="btn btn--light">{next.btn} →</Link>
      </div>
    </section>
  );
}
