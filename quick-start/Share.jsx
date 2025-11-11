import { useState } from 'react';

export default function MyApp() {
  const [count, setCount] = useState(0); // `use`로 시작하는 함수를 `훅`이라고 부름. `useState`는 리액트에서 제공하는 훅
  // 훅은 컴포넌트 상단에서 호출해야한다는 제한이 있음!
  // 여러 컴포넌트에서 state를 공유해야 한다면 state를 부모 컴포넌트로 올려서 관리해야 한다!!

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}

function MyButton({ count, onClick }) { // MyButton 컴포넌트에서 state와 업데이트 함수를 파라미터로 받아 처리하도록 수정
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}
