import { useState } from "react";

export default function App() {
  const [isFancy, setIsFancy] = useState(false);
  return (
    <div>
      {isFancy ? (
        <Counter isFancy={true} />
       ) : (
        <Counter isFancy={false} />
      )}
      {/*
        * isFancy가 true일때와 isFancy가 false일 때 각각 다른 Counter가 렌더링된다고 오해할 수도 있지만
        * 렌더 트리의 동일한 위치(App 컴포넌트가 return하는 <div>의 첫번째 자식)에 있는 Counter 컴포넌트이므로,
        * 리액트 입장에서는 `동일한 위치`의 `동일한 컴포넌트`라고 본다.
        * => 따라서 컴포넌트의 state가 유지된다!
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
