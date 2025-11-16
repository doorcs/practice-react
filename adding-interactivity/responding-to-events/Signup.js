export default function Signup() {
  return (
    <form onSubmit={e => {
      e.preventDefault(); // 브라우저의 기본 이벤트를 막아주는 함수
      alert('Submitting!');
    }}>
      <input />
      <button>Send</button>
    </form>
  );
}

/* 아래처럼 `preventDefault()`가 없으면 폼 제출시 페이지 전체가 새로고침된다!

export default function Signup() {
  return (
    <form onSubmit={e => {
      e.preventDefault();
      alert('Submitting!');
    }}>
      <input />
      <button>Send</button>
    </form>
  );
}

*/
