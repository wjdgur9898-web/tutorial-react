import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Accordion from '../components/Accordion';
import PageHero from '../components/PageHero';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { levels, quiz } from '../data/siteData';

const ROUTINE = [
  { minutes: 5, title: '표현 익히기', text: '상황 영상과 함께 오늘의 핵심 표현 5~7개를 배워요.' },
  { minutes: 10, title: '쉐도잉 훈련', text: '원어민 음성을 구간 반복하며 발음·억양·속도를 따라 해요.' },
  { minutes: 5, title: '말하기 녹음', text: '오늘 표현으로 나만의 문장을 만들어 녹음하고 제출해요.' },
];

export default function Curriculum() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const levelsRef = useRef(null);

  // 선택된 탭은 주소의 #beginner / #intermediate / #advanced 로 결정됩니다.
  const hashLevel = levels.find(l => `#${l.id}` === hash);
  const activeId = (hashLevel ?? levels[0]).id;

  const selectLevel = id => navigate({ hash: id }, { replace: true, preventScrollReset: true });
  const scrollToLevels = () => levelsRef.current.scrollIntoView({ behavior: 'smooth' });

  // 레벨이 지정된 주소로 들어오면 상세 과정 위치로 이동 (처음 한 번만)
  const openedWithLevel = useRef(Boolean(hashLevel));
  useEffect(() => {
    if (!openedWithLevel.current) return;
    const timer = setTimeout(scrollToLevels, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <PageMeta
        title="커리큘럼 | SpeakUp English"
        description="초급·중급·고급 12주 과정의 주차별 커리큘럼과 나에게 맞는 레벨 진단."
      />
      <PageHero crumb="커리큘럼" desc="레벨별 12주 과정, 매주 무엇을 배우는지 한눈에 확인하세요." />

      {/* 레벨 진단 */}
      <section className="section">
        <div className="container container--narrow">
          <SectionHeading title="나에게 맞는 레벨 찾기" subtitle="지금 할 수 있는 것에 모두 체크해 보세요 (1분 소요)" />
          <LevelQuiz onShowLevel={id => { selectLevel(id); scrollToLevels(); }} />
        </div>
      </section>

      {/* 레벨별 커리큘럼 */}
      <section className="section section--gray" id="levels" ref={levelsRef}>
        <div className="container">
          <SectionHeading title="레벨별 상세 과정" subtitle="주차를 누르면 강의 목록을 볼 수 있어요" />
          <div className="tabs" role="tablist">
            {levels.map(l => (
              <button
                key={l.id}
                type="button"
                role="tab"
                id={`tab-${l.id}`}
                aria-selected={l.id === activeId}
                aria-controls={`panel-${l.id}`}
                className={`tab${l.id === activeId ? ' active' : ''}`}
                onClick={() => selectLevel(l.id)}
              >
                {l.icon} {l.name}
              </button>
            ))}
          </div>
          {levels.map(l => <LevelPanel key={l.id} level={l} active={l.id === activeId} />)}
        </div>
      </section>

      {/* 하루 20분 구성 */}
      <section className="section">
        <div className="container container--narrow">
          <SectionHeading title="하루 20분, 이렇게 구성돼요" subtitle="모든 레벨이 같은 루틴으로 진행됩니다" />
          <Reveal className="routine">
            <div className="routine__bar">
              {ROUTINE.map((r, i) => (
                <div className={`routine__seg routine__seg--${i + 1}`} style={{ flex: r.minutes }} key={r.title}>{r.minutes}분</div>
              ))}
            </div>
            <div className="routine__legend">
              {ROUTINE.map((r, i) => (
                <div key={r.title}><i className={`dot dot--${i + 1}`}></i><b>{r.title}</b><p>{r.text}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function LevelPanel({ level, active }) {
  return (
    <div
      className={`tab-panel${active ? ' active' : ''}`}
      id={`panel-${level.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${level.id}`}
    >
      <div className="overview">
        <div className="overview__item"><span>추천 대상</span><strong>{level.target}</strong></div>
        <div className="overview__item"><span>학습 목표</span><strong>{level.goal}</strong></div>
        <div className="overview__item"><span>강의 구성</span><strong>12주 · 강의 {level.lectures}개</strong></div>
        <div className="overview__item"><span>학습 시간</span><strong>하루 20분 · 주 5일</strong></div>
      </div>

      <h3 className="sub-title">주차별 상세 커리큘럼</h3>
      <Accordion
        items={level.weeks.map(w => ({
          id: w.week,
          header: (
            <span className="week-head">
              <span className="week">{w.week}</span>
              <span><b>{w.title}</b><small>{w.desc}</small></span>
            </span>
          ),
          body: (
            <ol className="lecture-list">
              {w.lectures.map((t, i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>)}
            </ol>
          ),
        }))}
      />

      <h3 className="sub-title">수료하면 이렇게 달라져요</h3>
      <ul className="outcomes">
        {level.outcomes.map(o => <li key={o}>{o}</li>)}
      </ul>
    </div>
  );
}

const UNCHECKED = quiz.map(() => false);

function LevelQuiz({ onShowLevel }) {
  const [checked, setChecked] = useState(UNCHECKED);
  const [result, setResult] = useState(null); // { count, level }

  const toggle = i => setChecked(list => list.map((v, idx) => (idx === i ? !v : v)));

  const handleSubmit = e => {
    e.preventDefault();
    const count = checked.filter(Boolean).length;
    const level = count <= 2 ? levels[0] : count <= 5 ? levels[1] : levels[2];
    setResult({ count, level });
  };

  const handleReset = () => {
    setChecked(UNCHECKED);
    setResult(null);
  };

  return (
    <Reveal as="form" className="quiz" onSubmit={handleSubmit}>
      <div className="quiz__list">
        {quiz.map((q, i) => (
          <label className="quiz__item" key={q}>
            <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
            <span className="quiz__check"></span>
            <span>{q}</span>
          </label>
        ))}
      </div>
      <div className="quiz__actions">
        <button type="button" className="btn btn--outline" onClick={handleReset}>다시 하기</button>
        <button type="submit" className="btn">결과 보기</button>
      </div>
      <div className={`quiz__result${result ? ' show' : ''}`} aria-live="polite">
        {result && (
          <>
            <div className="quiz__result-icon">{result.level.icon}</div>
            <p>{quiz.length}개 중 <b>{result.count}개</b>에 체크하셨어요.</p>
            <h3>추천 과정은 <span className="highlight">{result.level.name}</span>입니다</h3>
            <p className="muted">{result.level.summary}</p>
            <button type="button" className="btn" onClick={() => onShowLevel(result.level.id)}>{result.level.name} 커리큘럼 보기</button>
          </>
        )}
      </div>
    </Reveal>
  );
}
