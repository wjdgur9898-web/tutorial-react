import { Outlet, ScrollRestoration } from 'react-router-dom';
import Header from './Header';
import NextBand from './NextBand';
import Footer from './Footer';
import ToTop from './ToTop';

// 스크롤 위치를 기억할 때 쓰는 이름. 주소로 직접 들어오면 key가 모두 'default'라서,
// 다른 페이지의 위치가 적용되지 않도록 주소 자체를 이름으로 씁니다.
const scrollKey = ({ key, pathname, search, hash }) =>
  key === 'default' ? pathname + search + hash : key;

// 모든 페이지의 공통 틀. 페이지 내용은 <Outlet /> 자리에 들어갑니다.
export default function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <NextBand />
      <Footer />
      <ToTop />
      {/* 페이지 이동 시 맨 위로, 뒤로 가기 시 이전 위치로, #faq 같은 주소는 해당 위치로 */}
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}
