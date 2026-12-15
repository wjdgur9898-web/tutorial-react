import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Stars from '../components/Stars';
import { levels, reviews, stats } from '../data/siteData';
import { useInView } from '../hooks/useInView';

const FEATURES = [
  { icon: '🗣️', title: '상황 중심 학습', text: '카페 주문, 회의, 여행 등 실제로 마주칠 상황을 중심으로 표현을 익힙니다.' },
  { icon: '⏱️', title: '하루 20분 루틴', text: '짧고 굵은 강의 구성으로 바쁜 일상 속에서도 꾸준히 학습할 수 있어요.' },
  { icon: '🎧', title: '발음 · 억양 교정', text: '쉐도잉 훈련과 녹음 피드백으로 원어민에 가까운 리듬을 만들어 드립니다.' },
  { icon: '💬', title: '1:1 질문 게시판', text: '궁금한 점은 언제든 질문하세요. 전담 튜터가 48시간 내에 답변합니다.' },
];

const PERSONAS = [
  { emoji: '💼', title: '영어 회의가 두려운 직장인', text: '"하고 싶은 말은 있는데 입이 안 떨어져요."', level: 'advanced', link: '고급 과정 추천 →' },
  { emoji: '✈️', title: '해외여행을 앞둔 분', text: '"번역 앱 없이 주문 한번 해보고 싶어요."', level: 'beginner', link: '초급 과정 추천 →' },
  { emoji: '🎓', title: '영어 면접을 준비하는 분', text: '"점수는 있는데 말로 풀어내질 못해요."', level: 'intermediate', link: '중급 과정 추천 →' },
  { emoji: '🌱', title: '영어를 다시 시작하는 분', text: '"학교 졸업 후 10년 만에 다시 해보려고요."', level: 'beginner', link: '초급 과정 추천 →' },
];

const STEPS = [
  { title: '강의 시청', text: '5분 핵심 강의로 오늘의 상황과 표현을 익혀요.' },
  { title: '쉐도잉', text: '원어민 음성을 따라 하며 발음과 리듬을 몸에 익혀요.' },
  { title: '녹음 제출', text: '오늘 배운 표현으로 직접 말하고 녹음해서 제출해요.' },
  { title: '튜터 피드백', text: '전담 튜터가 발음·표현을 교정해 72시간 내에 돌려드려요.' },
];

export default function Home() {
  return (
    <main>
      <PageMeta
        title="SpeakUp English | 매일 20분 실전 영어 회화"
        description="문법 암기 대신 상황 중심 회화 훈련. 하루 20분, 12주 만에 말이 트이는 SpeakUp 영어 회화 강의."
      />

      {/* 히어로 */}
      <section className="hero">
        <div className="container hero__inner">
          <Reveal className="hero__text">
            <p className="badge">🎉 2026 겨울 특강 · 얼리버드 30% 할인 중</p>
            <h1>영어, 이제 <span className="highlight">말</span>로 하세요</h1>
            <p className="hero__desc">
              문법 암기는 그만! 매일 20분, 실제 상황 중심의 회화 훈련으로<br />{' '}
              12주 만에 자신 있게 말하는 영어를 완성합니다.
            </p>
            <div className="hero__buttons">
              <Link to="/apply" className="btn">1주 무료 체험</Link>
              <Link to="/curriculum" className="btn btn--outline">커리큘럼 보기</Link>
            </div>
            <ul className="stats">
              <li><CountUp target={stats.students} /><span>누적 수강생</span></li>
              <li><CountUp target={stats.satisfaction} /><span>만족도 (%)</span></li>
              <li><CountUp target={stats.videos} /><span>강의 영상</span></li>
            </ul>
          </Reveal>
          <Reveal className="hero__card">
            <div className="chat">
              <div className="chat__bubble chat__bubble--left">Hi! How was your weekend? 😊</div>
              <div className="chat__bubble chat__bubble--right">It was great! I went hiking with my friends.</div>
              <div className="chat__bubble chat__bubble--left">Sounds fun! Where did you go?</div>
              <div className="chat__typing"><span></span><span></span><span></span></div>
            </div>
            <p className="hero__card-caption">이런 대화, 12주 후엔 자연스럽게!</p>
          </Reveal>
        </div>
      </section>

      {/* 강의 특징 */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title={<>왜 <span className="highlight">SpeakUp</span>일까요?</>}
            subtitle="수강생들이 실제로 말문이 트이는 4가지 이유"
          />
          <div className="features">
            {FEATURES.map(f => (
              <Reveal as="article" className="feature" key={f.title}>
                <div className="feature__icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 이런 분께 추천 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="이런 분께 추천해요" subtitle="혹시 내 이야기 같다면, SpeakUp이 딱 맞아요" />
          <div className="personas">
            {PERSONAS.map(p => (
              <Reveal as="article" className="persona" key={p.title}>
                <div className="persona__emoji">{p.emoji}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Link to={`/curriculum#${p.level}`}>{p.link}</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 학습 진행 방식 */}
      <section className="section">
        <div className="container">
          <SectionHeading title="학습은 이렇게 진행돼요" subtitle="듣고, 따라 하고, 말하고, 피드백 받는 4단계 루틴" />
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" className="step" key={s.title}>
                <span className="step__num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 레벨별 과정 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="레벨별 과정" subtitle="내 수준에 맞는 12주 과정을 골라보세요" />
          <div className="level-cards">
            {levels.map(l => (
              <Reveal as={Link} to={`/curriculum#${l.id}`} className="level-card" key={l.id}>
                <div className="level-card__icon">{l.icon}</div>
                <p className="level-card__en">{l.en}</p>
                <h3>{l.name}</h3>
                <p>{l.summary}</p>
                <ul className="level-card__meta">
                  <li>🎯 {l.goal}</li>
                  <li>🎬 강의 {l.lectures}개</li>
                </ul>
                <span className="level-card__link">커리큘럼 보기 →</span>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="center-link">내 레벨을 모르겠다면? <Link to="/curriculum">레벨 진단 해보기 →</Link></Reveal>
        </div>
      </section>

      {/* 후기 미리보기 */}
      <section className="section">
        <div className="container">
          <SectionHeading title="수강생 후기" subtitle="먼저 경험한 분들의 이야기" />
          <ReviewSlider />
          <p className="center-link"><Link to="/reviews">후기 전체 보기 →</Link></p>
        </div>
      </section>

      {/* 신청 안내 */}
      <section className="cta-band">
        <Reveal className="container cta-band__inner">
          <h2>첫 1주는 무료예요</h2>
          <p>결제 정보 없이 이름과 이메일만으로 바로 시작할 수 있어요.</p>
          <div className="hero__buttons">
            <Link to="/apply" className="btn btn--light">무료 체험 신청하기</Link>
            <Link to="/pricing" className="btn btn--ghost">수강료 보기</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

// 화면에 보이면 0부터 target까지 올라가는 숫자
function CountUp({ target }) {
  const [ref, inView] = useInView();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let frame;
    const step = now => {
      const p = Math.min(Math.max(now - start, 0) / 1500, 1);
      setProgress(p);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  const value = Math.floor(target * (1 - Math.pow(1 - progress, 3)));
  const suffix = progress === 1 && target >= 1000 ? '+' : '';
  return <strong ref={ref}>{value.toLocaleString() + suffix}</strong>;
}

const SLIDES = reviews.filter(r => r.featured);

function ReviewSlider() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const move = step => setCurrent(c => (c + step + SLIDES.length) % SLIDES.length);

  // 5초마다 자동 넘김 (직접 넘기면 다시 5초부터)
  useEffect(() => {
    const timer = setTimeout(() => move(1), 5000);
    return () => clearTimeout(timer);
  }, [current]);

  const handleTouchEnd = e => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) move(diff < 0 ? 1 : -1);
  };

  return (
    <>
      <Reveal className="slider">
        <button type="button" className="slider__btn" aria-label="이전 후기" onClick={() => move(-1)}>‹</button>
        <div className="slider__viewport">
          <div
            className="slider__track"
            style={{ transform: `translateX(-${current * 100}%)` }}
            onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={handleTouchEnd}
          >
            {SLIDES.map(r => (
              <blockquote className="review" key={r.name}>
                <Stars rating={r.rating} />
                <p>"{r.text}"</p>
                <cite>— {r.name} 님, {r.job} ({r.level}반)</cite>
              </blockquote>
            ))}
          </div>
        </div>
        <button type="button" className="slider__btn" aria-label="다음 후기" onClick={() => move(1)}>›</button>
      </Reveal>
      <div className="slider__dots">
        {SLIDES.map((r, i) => (
          <button
            key={r.name}
            type="button"
            className={i === current ? 'active' : ''}
            aria-label={`${i + 1}번째 후기`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </>
  );
}
