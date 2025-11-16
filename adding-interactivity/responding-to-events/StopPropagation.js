function Button({ onClick, children }) {
  return (
    <button onClick={e => {
      e.stopPropagation(); // 이벤트 전파를 멈춰주는 함수
      onClick();
    }}>
      {children}
    </button>
  );
} // 이 컴포넌트에서 발생한 이벤트가 더 이상 부모 컴포넌트로 전파되지 않는다 (버블링이 멈춘다)

export default function Toolbar() {
  return (
    <div className="Toolbar" onClick={() => {
      alert('You clicked on the toolbar!');
    }}>
      <Button onClick={() => alert('Playing!')}>
        Play Movie
      </Button>
      <Button onClick={() => alert('Uploading!')}>
        Upload Image
      </Button>
    </div>
  );
}
