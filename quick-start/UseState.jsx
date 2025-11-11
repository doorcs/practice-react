import { useState } from 'react';

export default function MyApp() {
  return (
    <div>
      <h1>Counters that update separately</h1>
      <MyButton />
      <MyButton />
    </div> // 동일한 컴포넌트를 여러 번 렌더링하더라도, 컴포넌트 인스턴스별로 각각 state를 따로 관리한다!!!!
  );
}

function MyButton() {
  const [count, setCount] = useState(0);
  // const [value, setValue] = useState(initValue)
  // 상태를 관리하고자 하는 `변수`와 `변수의 상태를 변경하는 함수`를 useState()에서 가져옴. 변수의 초기값도 설정 가능
  // 이름은 아무렇게나 지을 수 있지만 [something, setSomething]처럼 짓는게 국룰

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
