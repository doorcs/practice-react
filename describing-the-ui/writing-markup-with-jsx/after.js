export default function App() {
  return (
    <>
      <h1>Hedy Lamarr's Todos</h1>
      <img
        src="https://i.imgur.com/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        className="photo"
      />
      <ul>
          <li>Invent new traffic lights</li>
          <li>Rehearse a movie scene</li>
          <li>Improve the spectrum technology</li>
      </ul>
    </>
  );
}

/*
 * JSX: JS에서 HTML을 다루기 위한 문법
 *
 * 1. 루트 엘리먼트 하나만 return해야 함
 *   - 여러 엘리먼트를 return하려면 <div></div> 이나 <></> 처럼 부모 태그로 감싸줘야 한다!
 * 2. 모든 태그를 명시적으로 닫아줘야 함
 *   - HTML에서는 `<li>내용` 처럼 쓸 수 있지만, JSX에서는 `<li>내용</li>` 처럼 반드시 닫아줘야 한다!!
 * 3. 프로퍼티(props)는 camelCase로 써야한다!
 *   - HTML: <img class="photo">
 *   - JSX : <img className="photo" />
 */
