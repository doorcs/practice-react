import { useState } from "react";

function Panel({ title, children }) {
  const [isActive, setIsActive] = useState(false); // 활성화 여부가 컴포넌트의 자체 state인 `isActive`로 관리된다

  return (
    <section className="panel">
      <h3>{title}</h3>
      {isActive ? ( // 이 `isActive` state는 당연히 각각의 Panel 컴포넌트간에 공유되지 않는다
        <p>{children}</p>
      ) : (
        <button onClick={() => setIsActive(true)}>Show</button>
      )}
    </section>
  );
} // 이렇게 컴포넌트의 주요 정보를 자체 state로 관리하는 컴포넌트를 비제어(uncontrolled) 컴포넌트라고 부른다

export default function Accordion() {
  return (
    <>
      <h2>Almaty, Kazakhstan</h2>
      <Panel title="About">
        With a population of about 2 million, Almaty is Kazakhstan's largest
        city. From 1929 to 1997, it was its capital city.
      </Panel>
      <Panel title="Etymology">
        The name comes from <span lang="kk-KZ">алма</span>, the Kazakh word for
        "apple" and is often translated as "full of apples". In fact, the region
        surrounding Almaty is thought to be the ancestral home of the apple, and
        the wild <i lang="la">Malus sieversii</i> is considered a likely
        candidate for the ancestor of the modern domestic apple.
      </Panel>
    </>
  );
}
