import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <main>
      <PageMeta title="페이지를 찾을 수 없어요 | SpeakUp English" />
      <PageHero crumb="404" title="페이지를 찾을 수 없어요" desc="주소가 바뀌었거나 없는 페이지입니다." />
      <section className="section">
        <p className="center-link"><Link to="/">홈으로 돌아가기 →</Link></p>
      </section>
    </main>
  );
}
