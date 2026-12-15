import { Link } from 'react-router-dom';
import { NAV } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="logo logo--light">Speak<span>Up</span></Link>
          <p>매일 20분, 말이 트이는 실전 영어 회화</p>
        </div>
        <nav className="footer__nav">
          <Link to="/">홈</Link>
          {NAV.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          <Link to="/apply">무료 체험 신청</Link>
        </nav>
      </div>
      <div className="container footer__bottom">
        <p>문의 hello@speakup.example · 평일 10:00–18:00</p>
        <p className="copyright">© 2026 SpeakUp English. All rights reserved.</p>
      </div>
    </footer>
  );
}
