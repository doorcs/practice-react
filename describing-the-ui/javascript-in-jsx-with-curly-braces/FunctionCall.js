const today = new Date();

function formatDate(date) {
  return new Intl.DateTimeFormat(
    'en-US',
    { weekday: 'long' }
  ).format(date);
}

export default function FunctionCall() {
  return (
    <h1>To Do List for {formatDate(today)}</h1>
    // {} 블럭은 JS로 이스케이프하는 것
    // 단순히 JS 변수 값을 사용하는 대신, 이렇게 함수를 호출하고 return값을 활용할 수도 있다!!!
  );
}
