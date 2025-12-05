import { useState } from "react";

export default function App() {
  const [showB, setShowB] = useState(true);

  return (
    <div>
      <Counter />
      {showB && <Counter />}
      {/* 여기서 두번째 Counter 컴포넌트는 `showB` 값을 통해 조건부 렌더링된다 */}
      <label>
        <input
          type="checkbox"
          checked={showB}
          onChange={(e) => { // 이 체크박스의 체크 상태에 따라 `showB` state가 변경됨
            setShowB(e.target.checked);
          }} // `showB`가 false가 되어 두번째 Counter 컴포넌트를 렌더링하지 않게 되는 순간, 리액트는 컴포넌트가 갖고 있던 state를 버린다!!!
        />
        Render the second counter
      </label>
    </div>
  );
}

function Counter() {
  const [score, setScore] = useState(0);
  const [hover, setHover] = useState(false);

  let className = "counter";
  if (hover) {
    className += " hover";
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
