import { useState } from 'react';
import Chips from '../components/Chips';
import PageHero from '../components/PageHero';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Stars from '../components/Stars';
import { reviews, stories } from '../data/siteData';

export default function Reviews() {
  return (
    <main>
      <PageMeta
        title="수강 후기 | SpeakUp English"
        description="SpeakUp 수강생들의 평점, 수강 전후 변화 사례, 레벨·목적별 후기."
      />
      <PageHero crumb="수강 후기" desc="먼저 경험한 수강생들의 솔직한 이야기" />

      {/* 평점 요약 */}
      <section className="section">
        <div className="container container--narrow">
          <RatingSummary />
        </div>
      </section>

      {/* 수강 전후 사례 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="12주 후, 이렇게 달라졌어요" subtitle="수강 전 고민과 수강 후 변화를 직접 들어봤습니다" />
          <div className="stories">
            {stories.map(s => (
              <Reveal as="article" className="story" key={s.name}>
                <header>
                  <div className="story__avatar">{s.name[0]}</div>
                  <div><b>{s.name}</b><small>{s.job} · {s.level}반</small></div>
                </header>
                <div className="story__block story__block--before"><span>BEFORE</span><p>{s.before}</p></div>
                <div className="story__arrow">↓ 12주 후</div>
                <div className="story__block story__block--after"><span>AFTER</span><p>{s.after}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 후기 목록 */}
      <section className="section">
        <div className="container">
          <ReviewList />
        </div>
      </section>
    </main>
  );
}

function RatingSummary() {
  const total = reviews.length;
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / total;

  return (
    <Reveal className="rating">
      <div className="rating__score">
        <strong>{avg.toFixed(1)}</strong>
        <Stars rating={Math.round(avg)} />
        <p>후기 {total}개 기준</p>
      </div>
      <ul className="rating__bars">
        {[5, 4, 3, 2, 1].map(n => {
          const pct = Math.round((reviews.filter(r => r.rating === n).length / total) * 100);
          return (
            <li key={n}><span>{n}점</span><div className="bar"><i style={{ width: `${pct}%` }}></i></div><span>{pct}%</span></li>
          );
        })}
      </ul>
    </Reveal>
  );
}

const ALL = '전체';
const PAGE_SIZE = 6;
const FILTERS = [
  { key: 'level', label: '레벨', options: [ALL, '초급', '중급', '고급'] },
  { key: 'goal', label: '목적', options: [ALL, '업무', '여행', '취업', '자기계발'] },
];

function ReviewList() {
  const [filter, setFilter] = useState({ level: ALL, goal: ALL });
  const [shown, setShown] = useState(PAGE_SIZE);

  const list = reviews.filter(r =>
    (filter.level === ALL || r.level === filter.level) &&
    (filter.goal === ALL || r.goal === filter.goal));

  const changeFilter = (key, value) => {
    setFilter(f => ({ ...f, [key]: value }));
    setShown(PAGE_SIZE);
  };

  return (
    <>
      <SectionHeading
        title={<>전체 후기 <span className="count">{list.length}</span></>}
        subtitle="레벨과 수강 목적으로 골라 보세요"
      />

      <Reveal className="filters">
        {FILTERS.map(f => (
          <div className="filters__row" key={f.key}>
            <span className="filters__label">{f.label}</span>
            <Chips options={f.options} value={filter[f.key]} onChange={v => changeFilter(f.key, v)} />
          </div>
        ))}
      </Reveal>

      <div className="review-grid">
        {list.slice(0, shown).map(r => (
          <article className="review-card" key={r.name}>
            <Stars rating={r.rating} />
            <p>"{r.text}"</p>
            <footer><b>{r.name} 님</b> · {r.job}<span className="tags"><em>{r.level}반</em><em>{r.goal}</em></span></footer>
          </article>
        ))}
        {list.length === 0 && <p className="empty">조건에 맞는 후기가 없어요.</p>}
      </div>
      <div className="center-link">
        {list.length > shown && (
          <button type="button" className="btn btn--outline" onClick={() => setShown(s => s + PAGE_SIZE)}>후기 더 보기</button>
        )}
      </div>
    </>
  );
}
