import { useState } from 'react';

export default function Counter() {
  const [number, setNumber] = useState(0);

  return (
    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setNumber(number + 1); // state 변경은 다음 렌더링에만 반영되기 때문에
        setNumber(number + 1); // setNumber(number + 1)이 한번 호출된 뒤에도 여전히 값이 바뀌지 않은 상태다
        setNumber(number + 1); // 그래서 마지막까지 state를 (number + 1)로 변경할 준비를 하는 셈! 세 번 증가하지 않는다!!!!!
      }}>+3</button>
    </>
  )
}
