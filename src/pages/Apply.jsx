import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import PageHero from '../components/PageHero';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { faq, levels, plans } from '../data/siteData';
import { won } from '../utils/format';

const FLOW = [
  { title: '체험 신청', text: '지금 이 페이지' },
  { title: '레벨 테스트', text: '메일로 5분 테스트 안내' },
  { title: '1주 무료 수강', text: '전체 기능 그대로 체험' },
  { title: '결제 & 정식 수강', text: '원할 때만, 자동 결제 없음' },
];
const LEVEL_OPTIONS = [...levels.map(l => l.name), '잘 모르겠어요 (레벨 테스트)'];
const GOALS = ['업무 · 회의', '여행', '취업 · 면접', '자기계발', '기타'];
const TIMES = [
  { value: '아침', label: '🌅 아침 (6–9시)' },
  { value: '점심', label: '☀️ 점심 (12–14시)' },
  { value: '저녁', label: '🌆 저녁 (18–21시)' },
  { value: '밤', label: '🌙 밤 (21시 이후)' },
];
const APPLY_FAQ = faq.filter(f => f.category === '신청');

const EMPTY_FORM = { name: '', email: '', level: '', plan: 'standard', goal: GOALS[0], times: [], message: '', agree: false };

// 주소에서 요금제·레벨 읽기 (예: /apply?plan=premium&level=advanced)
function initialForm(params) {
  const plan = plans.find(p => p.id === params.get('plan'));
  const level = levels.find(l => l.id === params.get('level'));
  return { ...EMPTY_FORM, plan: plan?.id ?? EMPTY_FORM.plan, level: level?.name ?? '' };
}

// 문제가 있는 항목만 { 항목: 메시지 } 로 돌려줍니다.
function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = '이름을 2자 이상 입력해 주세요.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = '올바른 이메일 주소를 입력해 주세요.';
  if (!form.level) errors.level = '희망 레벨을 선택해 주세요.';
  if (!form.times.length) errors.times = '학습 가능한 시간대를 하나 이상 골라 주세요.';
  if (!form.agree) errors.agree = '개인정보 수집에 동의해 주세요.';
  return errors;
}

export default function Apply() {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => initialForm(params));
  const [errors, setErrors] = useState({});
  const [modal, setModal] = useState({ open: false, text: '' });

  const plan = plans.find(p => p.id === form.plan);
  const update = (key, value) => setForm(f => ({ ...f, [key]: value }));
  const toggleTime = value => update('times', form.times.includes(value)
    ? form.times.filter(t => t !== value)
    : [...form.times, value]);

  // 입력칸 공통 속성 (id·값·변경 처리·오류 표시)
  const field = key => ({
    id: key,
    value: form[key],
    onChange: e => update(key, e.target.value),
    className: errors[key] ? 'invalid' : undefined,
    'aria-invalid': Boolean(errors[key]),
  });

  // 제출 후 오류가 있으면 첫 번째 오류 항목으로 이동
  useEffect(() => {
    document.querySelector('#applyForm .invalid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [errors]);

  const handleSubmit = e => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setModal({
      open: true,
      text: `${form.name.trim()}님, ${form.level} · ${plan.name} 과정 무료 체험 안내를 ${form.email.trim()}(으)로 보내드릴게요.`,
    });
    setForm({ ...EMPTY_FORM, plan: form.plan });
  };

  return (
    <>
      <main>
        <PageMeta
          title="무료 체험 신청 | SpeakUp English"
          description="결제 정보 없이 SpeakUp 영어 회화 강의 1주 무료 체험을 신청하세요."
        />
        <PageHero crumb="무료 체험 신청" title="1주 무료 체험 신청" desc="결제 정보 없이, 이름과 이메일만으로 바로 시작하세요." />

        {/* 진행 순서 */}
        <section className="section section--tight">
          <div className="container">
            <Reveal as="ol" className="flow">
              {FLOW.map((f, i) => (
                <li className={`flow__item${i === 0 ? ' flow__item--current' : ''}`} key={f.title}>
                  <span>{i + 1}</span><b>{f.title}</b><small>{f.text}</small>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* 신청 폼 + 요약 */}
        <section className="section section--gray">
          <div className="container apply-layout">
            <Reveal as="form" className="form" id="applyForm" onSubmit={handleSubmit} noValidate>
              <h2 className="form__title">신청 정보</h2>

              <div className="form__grid">
                <div className="form__row">
                  <label htmlFor="name">이름 <em>*</em></label>
                  <input type="text" placeholder="홍길동" autoComplete="name" {...field('name')} />
                  <small className="error">{errors.name}</small>
                </div>
                <div className="form__row">
                  <label htmlFor="email">이메일 <em>*</em></label>
                  <input type="email" placeholder="example@email.com" autoComplete="email" {...field('email')} />
                  <small className="error">{errors.email}</small>
                </div>
                <div className="form__row">
                  <label htmlFor="level">희망 레벨 <em>*</em></label>
                  <select {...field('level')}>
                    <option value="">선택해 주세요</option>
                    {LEVEL_OPTIONS.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <small className="error">{errors.level}</small>
                </div>
                <div className="form__row">
                  <label htmlFor="plan">관심 요금제</label>
                  <select {...field('plan')}>
                    {plans.map(p => <option key={p.id} value={p.id}>{`${p.name} (${won(p.price)})`}</option>)}
                  </select>
                  <small className="error"></small>
                </div>
              </div>

              <div className="form__row">
                <label htmlFor="goal">학습 목표</label>
                <select {...field('goal')}>
                  {GOALS.map(g => <option key={g}>{g}</option>)}
                </select>
                <small className="error"></small>
              </div>

              <div className="form__row">
                <label id="timesLabel">학습 가능한 시간대 <em>*</em> <span className="hint">(복수 선택 가능)</span></label>
                <div className={`option-group${errors.times ? ' invalid' : ''}`} role="group" aria-labelledby="timesLabel">
                  {TIMES.map(t => (
                    <label className="option" key={t.value}>
                      <input type="checkbox" checked={form.times.includes(t.value)} onChange={() => toggleTime(t.value)} />
                      <span>{t.label}</span>
                    </label>
                  ))}
                </div>
                <small className="error">{errors.times}</small>
              </div>

              <div className="form__row">
                <label htmlFor="message">하고 싶은 말 <span className="hint">(선택)</span></label>
                <textarea rows="3" placeholder="영어 학습 고민이나 튜터에게 바라는 점을 자유롭게 적어 주세요." {...field('message')} />
              </div>

              <div className="form__row">
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={form.agree}
                    onChange={e => update('agree', e.target.checked)}
                    className={errors.agree ? 'invalid' : undefined}
                  />
                  개인정보 수집 및 이용에 동의합니다. <em>*</em>
                </label>
                <small className="error">{errors.agree}</small>
              </div>

              <button type="submit" className="btn btn--block">무료 체험 시작하기</button>
            </Reveal>

            <Summary plan={plan} level={form.level} />
          </div>
        </section>

        {/* 신청 FAQ */}
        <section className="section">
          <div className="container container--narrow">
            <SectionHeading
              title="신청 전에 궁금한 점"
              subtitle={<>더 많은 질문은 <Link to="/pricing#faq" className="text-link">FAQ 전체 보기</Link>에서 확인하세요</>}
            />
            <Reveal><FaqAccordion items={APPLY_FAQ} /></Reveal>
          </div>
        </section>
      </main>

      <CompleteModal open={modal.open} text={modal.text} onClose={() => setModal(m => ({ ...m, open: false }))} />
    </>
  );
}

function Summary({ plan, level }) {
  return (
    <Reveal as="aside" className="summary">
      <h3>선택 요약</h3>
      <dl>
        <div><dt>요금제</dt><dd>{plan.name}</dd></div>
        <div><dt>희망 레벨</dt><dd>{level || '선택 전'}</dd></div>
        <div><dt>수강 구성</dt><dd>{plan.period}</dd></div>
      </dl>
      <ul className="summary__features">
        {plan.features.filter(f => f.on).map(f => <li key={f.text}>{f.text}</li>)}
      </ul>
      <div className="summary__price">
        <span>체험 후 정식 수강료</span>
        <del>{won(plan.original)}</del>
        <strong>{won(plan.price)}</strong>
      </div>
      <div className="summary__free">
        <b>🎁 무료 체험 혜택</b>
        <ul>
          <li>1주 차 강의 전체 수강</li>
          <li>발음 피드백 1회 체험</li>
          <li>레벨 테스트 & 맞춤 학습 플랜</li>
          <li>체험 후 7일간 얼리버드 가격 유지</li>
        </ul>
      </div>
      <Link to="/pricing" className="summary__link">요금제 자세히 비교하기 →</Link>
    </Reveal>
  );
}

// 신청 완료 모달 (확인 버튼 · 바깥 클릭 · Esc로 닫기)
function CompleteModal({ open, text, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <div
      className={`modal${open ? ' show' : ''}`}
      aria-hidden={!open}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal__content" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal__icon">🎉</div>
        <h3 id="modalTitle">신청이 완료되었습니다!</h3>
        <p>{text}</p>
        <button type="button" className="btn" onClick={onClose}>확인</button>
      </div>
    </div>
  );
}
