function Profile() {
  return (
    <img
      src="https://i.imgur.com/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
} // 리액트 컴포넌트는 대문자로 시작해야 하고, 반드시 최상위 레벨에서 정의되어야 한다

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section> // 컴포넌트 안에서 컴포넌트를 중첩 렌더링할 수 있다. 하지만 컴포넌트 정의는 중첩하면 안된다!!!
  );
}

/* 실제로 브라우저에 렌더링되는 HTML:

<section>
  <h1>Amazing scientists</h1>
  <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Katherine Johnson" />
  <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Katherine Johnson" />
  <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Katherine Johnson" />
</section>

*/
