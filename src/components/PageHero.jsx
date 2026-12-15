import { Link } from 'react-router-dom';

export default function PageHero({ crumb, title = crumb, desc }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb"><Link to="/">홈</Link> › <span>{crumb}</span></nav>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </section>
  );
}
