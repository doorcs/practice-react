export default function Button() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}

/* 핸들러 함수를 JSX 내의 JS 블럭 안에서 인라인으로 정의할 수도 있다!

<button onClick={
  function handleClick() {
    alert('You clicked me!');
  }
}>

화살표 함수를 활용하면 조금 더 간결하게 표현할 수도 있다:

<button onClick={() => {
  alert('You clicked me!');
}}>

이때 핸들러 함수를 호출하는게 아니라 `전달`해줘야 한다!! 아래처럼 쓰면 안된다!!!!!

<button onClick={alert('You clicked me!')}></button>

이렇게 짜면 alert()가 버튼을 클릭할때가 아니라 컴포넌트가 랜더링될때마다 실행됨..

*/
