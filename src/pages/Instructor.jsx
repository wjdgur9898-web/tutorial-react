import PageHero from '../components/PageHero';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { timeline, tutors } from '../data/siteData';

const PHILOSOPHY = [
  { title: '01. 문법보다 상황', text: '규칙을 먼저 외우기보다, 실제 상황 속에서 표현을 익히면 문법은 자연스럽게 따라옵니다.' },
  { title: '02. 완벽보다 꾸준함', text: '하루 2시간 한 번보다 하루 20분 매일이 훨씬 강력합니다. 그래서 모든 강의를 20분 안에 끝냅니다.' },
  { title: '03. 듣기보다 말하기', text: '강의를 보는 것만으로는 말이 늘지 않아요. 모든 강의는 직접 말하고 녹음하는 것으로 끝납니다.' },
];

const MEDIA = [
  { type: 'book', icon: '📘', label: 'BOOK · 2023', title: '『하루 20분 영어 루틴』', text: 'SpeakUp 학습법의 토대가 된 책. 교육 분야 베스트셀러에 올랐습니다.' },
  { type: 'video', icon: '▶', label: 'YOUTUBE', title: '진짜 쓰는 영어 채널', text: '구독자 35만 명. 매주 화·금 원어민이 실제로 쓰는 표현을 소개합니다.' },
  { type: 'podcast', icon: '🎙️', label: 'PODCAST', title: '출근길 영어 5분', text: '출퇴근 시간에 듣기 좋은 짧은 회화 에피소드를 매일 업로드합니다.' },
];

const INTERVIEW = [
  { q: 'Q. 왜 문법보다 회화부터 시작하나요?', a: '아이들이 모국어를 배울 때 문법책부터 보지 않잖아요. 상황 속에서 문장을 통째로 익히면, 문법은 나중에 "아, 그래서 그랬구나" 하고 정리되는 경우가 훨씬 많습니다.' },
  { q: 'Q. 하루 20분으로 정말 실력이 느나요?', a: "핵심은 '매일'입니다. 20분은 바쁜 날에도 빠지지 않을 수 있는 최소한의 시간이에요. 실제로 완주율이 높은 수강생일수록 성장 폭이 컸습니다." },
  { q: 'Q. 발음이 안 좋아서 말하기가 부끄러워요.', a: '발음보다 중요한 건 리듬과 강세예요. 쉐도잉으로 리듬부터 잡으면 발음이 완벽하지 않아도 훨씬 잘 알아듣습니다. 녹음 피드백은 튜터만 들으니 걱정하지 마세요.' },
  { q: 'Q. 어떤 수강생이 가장 기억에 남나요?', a: '60대에 처음 영어를 시작하신 분이 손주와 영어로 영상 통화를 했다며 녹음 파일을 보내주셨을 때요. 늦은 시작은 없다는 걸 다시 배웠습니다.' },
];

export default function Instructor() {
  return (
    <main>
      <PageMeta
        title="강사 소개 | SpeakUp English"
        description="영어교육 12년차 Jenny Kim 강사와 발음·비즈니스 전담 튜터 팀을 소개합니다."
      />
      <PageHero crumb="강사 소개" desc="교과서 영어와 실제 영어 사이의 간극을 메우는 사람들" />

      {/* 프로필 */}
      <section className="section">
        <div className="container instructor">
          <Reveal className="instructor__photo">
            <div className="avatar">J</div>
          </Reveal>
          <Reveal className="instructor__info">
            <p className="label">INSTRUCTOR</p>
            <h2>Jenny Kim</h2>
            <p className="instructor__role">SpeakUp 대표 강사 · 영어교육 12년차</p>
            <p>
              미국에서 10년간 생활하며 직접 부딪히고 깨달은 '진짜 쓰는 영어'를 전합니다.
              교과서 영어와 실제 영어 사이의 간극을 메우는 것이 저의 목표입니다.
            </p>
            <ul className="career">
              <li>✔ TESOL 국제 영어교사 자격증</li>
              <li>✔ 前 대형 어학원 회화 대표 강사</li>
              <li>✔ 유튜브 영어 채널 구독자 35만</li>
              <li>✔ 베스트셀러 『하루 20분 영어 루틴』 저자</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 교육 철학 */}
      <section className="section section--gray">
        <div className="container container--narrow">
          <Reveal as="blockquote" className="quote">
            <p>"영어는 공부가 아니라 <span className="highlight">습관</span>입니다.<br />매일 조금씩, 입으로 직접 말해 본 문장만이 내 것이 됩니다."</p>
            <cite>— Jenny Kim</cite>
          </Reveal>
          <div className="philosophy">
            {PHILOSOPHY.map(p => (
              <Reveal className="philosophy__item" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 경력 타임라인 */}
      <section className="section">
        <div className="container container--narrow">
          <SectionHeading title="걸어온 길" subtitle="현장에서 쌓은 12년의 경험" />
          <ol className="timeline">
            {timeline.map(t => (
              <Reveal as="li" className="timeline__item" key={t.year}>
                <span className="timeline__year">{t.year}</span>
                <div><h4>{t.title}</h4><p>{t.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 저서 & 미디어 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="저서 & 미디어" subtitle="강의 밖에서도 만날 수 있어요" />
          <div className="media">
            {MEDIA.map(m => (
              <Reveal as="article" className="media__card" key={m.type}>
                <div className={`media__cover media__cover--${m.type}`}>{m.icon}</div>
                <div>
                  <p className="label">{m.label}</p>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 인터뷰 */}
      <section className="section">
        <div className="container container--narrow">
          <SectionHeading title="강사에게 물었습니다" subtitle="수강생들이 가장 많이 궁금해한 질문" />
          <div className="interview">
            {INTERVIEW.map(({ q, a }) => (
              <Reveal className="interview__item" key={q}>
                <p className="interview__q">{q}</p>
                <p className="interview__a">{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 튜터 팀 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="전담 튜터 팀" subtitle="발음 피드백과 질문 답변은 이분들이 꼼꼼히 챙겨 드려요" />
          <div className="tutors">
            {tutors.map(t => (
              <Reveal as="article" className="tutor" key={t.name}>
                <div className="tutor__avatar">{t.initial}</div>
                <h4>{t.name}</h4>
                <p className="tutor__role">{t.role}</p>
                <p>{t.intro}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
