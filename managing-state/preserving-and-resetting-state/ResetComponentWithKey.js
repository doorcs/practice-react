import { useState } from "react";

export default function Scoreboard() {
  const [isPlayerA, setIsPlayerA] = useState(true);
  return (
    <div>
      {isPlayerA ? (
        <Counter key="Taylor" person="Taylor" />
        /*
         * 배열 뿐만 아니라, 이렇게 컴포넌트에도 `key` prop을 활용할 수 있다.
         *
         * key prop 또한 리액트 입장에서는 `위치`의 일부분이다.
         * => 렌더 트리에서 `동일한 위치`의 `동일한 컴포넌트`라도, `key` prop이 다르면 리액트는 둘을 다른 위치의 컴포넌트로 취급한다!!
         */
      ) : (
        <Counter key="Sarah" person="Sarah" />
        // 이제 플레이어가 변경되면 Counter 컴포넌트의 `key`가 달라지므로, Counter의 state인 `score`가 올바르게 초기화된다
      )}
      <button
        onClick={() => {
          setIsPlayerA(!isPlayerA);
        }}
      >
        Next player!
      </button>
    </div>
  );
}

function Counter({ person }) {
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
      <h1>
        {person}'s score: {score}
      </h1>
      <button onClick={() => setScore(score + 1)}>Add one</button>
    </div>
  );
}
