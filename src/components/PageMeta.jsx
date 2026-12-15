// React 19는 컴포넌트 안의 <title>·<meta>를 자동으로 <head>에 넣어 줍니다.
export default function PageMeta({ title, description }) {
  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
    </>
  );
}
