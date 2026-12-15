import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV } from '../data/navigation';
import { useScrolledPast } from '../hooks/useScrolledPast';

export default function Header() {
  const { pathname } = useLocation();
  const scrolled = useScrolledPast(20);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header${pathname === '/' ? '' : ' header--solid'}${scrolled ? ' scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="logo" onClick={closeMenu}>Speak<span>Up</span></Link>
        <nav className={`nav${menuOpen ? ' open' : ''}`}>
          {/* NavLink는 현재 페이지일 때 active 클래스와 aria-current를 자동으로 붙입니다. */}
          {NAV.map(n => <NavLink key={n.to} to={n.to} onClick={closeMenu}>{n.label}</NavLink>)}
          <Link to="/apply" className="btn btn--small" onClick={closeMenu}>무료 체험</Link>
        </nav>
        <button
          type="button"
          className={`menu-toggle${menuOpen ? ' open' : ''}`}
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
