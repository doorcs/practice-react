import { useState } from "react";

export default function App() {
  const [isFancy, setIsFancy] = useState(false);
  return (
    <div>
      {isFancy ? (
        <div>
          <Counter isFancy={true} />
        </div>
      ) : (
        <section>
          <Counter isFancy={false} />
        </section>
      )}
      {/*
        * `PreserveState.js`에서와 거의 동일한 코드지만,
        * 여기서는 `isFancy` state에 따라 Counter 컴포넌트의 부모 엘리먼트가 <div>이 되거나 <section>이 된다.
        * 리액트는 렌더 트리의 일부분이 제거될 때 `그 아래 전체 트리`를 같이 제거하기 때문에,
        * <div>가 제거되거나 <section>이 제거될때마다 그 아래에 있는 `Counter 컴포넌트와 컴포넌트의 state`가 모두 제거된다.
        * => 따라서 Counter의 state가 매번 초기화된다 (state가 유지되지 않는다)
        */}
      <label>
        <input
          type="checkbox"
          checked={isFancy}
          onChange={(e) => {
            setIsFancy(e.target.checked);
          }}
        />
        Use fancy styling
      </label>
    </div>
  );
}

function Counter({ isFancy }) {
  const [score, setScore] = useState(0);
  const [hover, setHover] = useState(false);

  let className = "counter";
  if (hover) {
    className += " hover";
  }
  if (isFancy) {
    className += " fancy";
  }

  return (
    <div
      className={className}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <h1>{score}</h1>
      <button onClick={() => setScore(score + 1)}>Add one</button>
    </div>
  );
}
