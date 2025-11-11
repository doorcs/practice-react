function MyButton() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  ); // `onClick`을 통해 이벤트 핸들러 함수를 등록할 수 있다. 함수 이름을 넘겨주기만 하면 됨!
}
