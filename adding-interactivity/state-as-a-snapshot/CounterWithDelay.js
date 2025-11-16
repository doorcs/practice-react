import { useState } from 'react';

export default function CounterWithDelay() {
  const [number, setNumber] = useState(0);

  return (
    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setNumber(number + 5);
        setTimeout(() => {
          alert(number);
        }, 3000);
      }}>+5</button>
    </>
  )
} // timeout 설정을 통해 리렌더링이 완료된 이후에 `alert()`가 호출되더라도, 파라미터인 `number` state의 값은 이전 스냅샷의 값이 사용된다
