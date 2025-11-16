import { useState } from 'react';

export default function CounterWithUpdateFunction() {
  const [number, setNumber] = useState(0);

  return (
    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setNumber(n => n + 1); // setNumber(n+1) 처럼 state의 다음 값을 전달하는 대신,
        setNumber(n => n + 1); // setNumber(n => n+1) 처럼 state의 현재 값을 활용하는 업데이트 함수를 전달해줄 수 있다!
        setNumber(n => n + 1); // 이렇게 짜면 세 번의 `n => n+1`이 state 업데이트 큐에 들어가고, 최종적으로 state가 3 증가하게 된다
      }}>+3</button>
    </>
  )
} // 업데이트는 바로 실행되는게 아니라 업데이트 큐에 들어가게 되고, 이벤트 핸들러 실행이 끝날 때 한번에 처리된다 (배치 처리)

/*

<button onClick={() => {
  setNumber(number + 5);
  setNumber(n => n + 1);
  setNumber(42); // 최종적으로는 얘가 처리되면서 업데이트 큐 앞에 있는 다른 state들은 무시된다
}}>

*/

/* 업데이트 함수 인수 네이밍 국룰: state의 약자 사용하기 (enabled라면 e)
 * setEnabled(e => !e);
 * setLastName(ln => ln.toUpperCase());
 * setFriendCount(fc => fc * 2);
 *
 * 코드를 좀 더 자세히 적는걸 선호한다면:
 *
 * 1. 전체 state 이름을 그대로 사용
 *
 * setEnabled(enabled => !enabled);
 *
 * 2. 전체 state의 이름 앞에 의미있는 prefix를 붙여서 사용
 *
 * setEnabled(prevEnabled => !prevEnabled);
*/
