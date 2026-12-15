import { useState } from 'react';
import { Link } from 'react-router-dom';
import Chips from '../components/Chips';
import FaqAccordion from '../components/FaqAccordion';
import PageHero from '../components/PageHero';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { compare, faq, plans } from '../data/siteData';
import { won } from '../utils/format';

const DISCOUNTS = [
  { rate: '30%', title: '얼리버드 할인', text: '2026 겨울 특강 오픈 기념, 12월 31일까지 신청 시 자동 적용' },
  { rate: '20%', title: '재수강 할인', text: '이전 과정을 수료한 분이 다음 레벨을 신청하면 추가 할인' },
  { rate: '10%', title: '친구 추천 할인', text: '추천 코드로 가입한 친구와 나, 두 사람 모두에게 적용' },
];

const REFUNDS = [
  ['수강 시작 7일 이내 · 진도율 10% 미만', '전액 환불'],
  ['수강 기간 1/3 경과 전', '수강료의 2/3 환불'],
  ['수강 기간 1/2 경과 전', '수강료의 1/2 환불'],
  ['수강 기간 1/2 경과 후', '환불 불가'],
];

export default function Pricing() {
  return (
    <main>
      <PageMeta
        title="수강료 · FAQ | SpeakUp English"
        description="SpeakUp 요금제 비교, 할인 혜택, 결제·환불 안내와 자주 묻는 질문."
      />
      <PageHero crumb="수강료 · FAQ" desc="지금 신청하면 얼리버드 30% 할인이 적용됩니다." />

      {/* 요금제 카드 */}
      <section className="section">
        <div className="container">
          <SectionHeading title="요금제 선택" subtitle="모든 요금제는 1주 무료 체험 후 결제할 수 있어요" />
          <div className="pricing">
            {plans.map(p => <PlanCard key={p.id} plan={p} />)}
          </div>
        </div>
      </section>

      {/* 비교표 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="요금제 한눈에 비교" subtitle="어떤 혜택이 포함되는지 자세히 확인하세요" />
          <Reveal className="table-wrap">
            <CompareTable />
          </Reveal>
        </div>
      </section>

      {/* 할인 혜택 */}
      <section className="section">
        <div className="container">
          <SectionHeading title="할인 혜택" subtitle="조건에 맞으면 중복 적용도 가능해요 (최대 40%)" />
          <div className="discounts">
            {DISCOUNTS.map(d => (
              <Reveal as="article" className="discount" key={d.title}>
                <span className="discount__rate">{d.rate}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 결제 & 환불 */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading title="결제 & 환불 안내" />
          <div className="info-grid">
            <Reveal className="info-card">
              <h3>💳 결제 방법</h3>
              <ul>
                <li>신용카드 · 체크카드</li>
                <li>계좌이체 (무통장 입금)</li>
                <li>카카오페이 · 네이버페이 · 토스페이</li>
                <li>5만 원 이상 결제 시 최대 6개월 무이자 할부</li>
              </ul>
            </Reveal>
            <Reveal className="info-card">
              <h3>↩️ 환불 규정</h3>
              <table className="refund">
                <tbody>
                  {REFUNDS.map(([when, amount]) => <tr key={when}><th>{when}</th><td>{amount}</td></tr>)}
                </tbody>
              </table>
              <p className="muted small">※ 프리미엄 요금제의 화상 코칭을 이용한 경우 해당 금액을 제외하고 환불됩니다.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 기업 문의 */}
      <section className="section">
        <div className="container">
          <Reveal className="corp">
            <div>
              <p className="label">FOR BUSINESS</p>
              <h2>단체 · 기업 수강을 찾으시나요?</h2>
              <p>5인 이상 단체 수강 시 별도 할인, 임직원 학습 리포트, 맞춤 커리큘럼을 제공합니다.</p>
              <ul className="corp__list">
                <li>✔ 인원별 단체 할인</li>
                <li>✔ 월간 학습 현황 리포트</li>
                <li>✔ 직무 맞춤 표현 커리큘럼</li>
              </ul>
            </div>
            <a href="mailto:business@speakup.example" className="btn">기업 수강 문의하기</a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--gray" id="faq">
        <div className="container container--narrow">
          <SectionHeading title="자주 묻는 질문" subtitle="찾는 내용이 없다면 hello@speakup.example 으로 문의해 주세요" />
          <FaqSearch />
        </div>
      </section>
    </main>
  );
}

function PlanCard({ plan: p }) {
  const off = Math.round((1 - p.price / p.original) * 100);
  return (
    <Reveal className={`plan${p.popular ? ' plan--popular' : ''}`}>
      {p.popular && <span className="plan__tag">BEST</span>}
      <h3>{p.name}</h3>
      <p className="plan__desc">{p.desc}</p>
      <p className="plan__price"><del>{won(p.original)}</del><strong>{won(p.price)}</strong><em>{off}% 할인</em></p>
      <p className="plan__period">{p.period}</p>
      <ul>
        {p.features.map(f => <li key={f.text} className={f.on ? undefined : 'disabled'}>{f.text}</li>)}
      </ul>
      <Link to={`/apply?plan=${p.id}`} className={`btn ${p.popular ? '' : 'btn--outline '}btn--block`}>이 요금제로 체험하기</Link>
    </Reveal>
  );
}

function CompareTable() {
  const hl = plan => (plan.popular ? 'hl' : undefined); // 인기 요금제 열 강조
  return (
    <table className="compare">
      <thead>
        <tr><th>항목</th>{plans.map(p => <th key={p.id} className={hl(p)}>{p.name}</th>)}</tr>
      </thead>
      <tbody>
        {compare.map(row => (
          <tr key={row.label}>
            <th>{row.label}</th>
            {plans.map((p, i) => <td key={p.id} className={hl(p)}><CompareValue value={row.values[i]} /></td>)}
          </tr>
        ))}
        <tr className="price-row">
          <th>수강료</th>
          {plans.map(p => <td key={p.id} className={hl(p)}><b>{won(p.price)}</b></td>)}
        </tr>
      </tbody>
    </table>
  );
}

function CompareValue({ value }) {
  if (value === true) return <span className="yes">●</span>;
  if (value === false) return <span className="no">—</span>;
  return value;
}

const ALL = '전체';
const FAQ_CATEGORIES = [ALL, ...new Set(faq.map(f => f.category))];

function FaqSearch() {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');

  const keyword = query.trim().toLowerCase();
  const items = faq.filter(f =>
    (category === ALL || f.category === category) &&
    (f.q + f.a).toLowerCase().includes(keyword));

  return (
    <>
      <Reveal className="faq-tools">
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="자주 묻는 질문 검색"
          placeholder="🔍 궁금한 내용을 검색해 보세요 (예: 환불, 모바일)"
        />
        <Chips options={FAQ_CATEGORIES} value={category} onChange={setCategory} />
      </Reveal>
      {/* key가 바뀌면 새로 그려지므로, 검색 조건을 바꾸면 열린 항목이 닫힙니다. */}
      {items.length > 0
        ? <FaqAccordion key={`${category}/${keyword}`} items={items} />
        : <p className="empty">검색 결과가 없어요. 다른 단어로 찾아보세요.</p>}
    </>
  );
}
