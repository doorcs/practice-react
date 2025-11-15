function Cup({ guest }) { // `prop`을 활용하는 순수 함수 컴포넌트로 변경
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaSet() {
  return (
    <>
      <Cup guest={1} />
      <Cup guest={2} />
      <Cup guest={3} />
    </>
  );
}

/*

let guest = 0;

function Cup() {
  guest = guest + 1; // 이렇게 Side-Effect가 있으면 안 된다!!
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaSet() {
  return (
    <>
      <Cup />
      <Cup />
      <Cup />
    </> // 컴포넌트가 순수 함수가 아니기 때문에 버그를 유발할 수 있다
  );
}

*/
