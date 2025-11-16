export default function Toolbar() {
  return (
    <div className="Toolbar" onClick={() => {
      alert('You clicked on the toolbar!');
    }}>
      <button onClick={() => alert('Playing!')}>
        Play Movie
      </button>
      <button onClick={() => alert('Uploading!')}>
        Upload Image
      </button>
    </div>
  );
} // 안쪽의 버튼이 클릭되더라도 이벤트 전파가 일어나기 때문에 부모의 onClick 핸들러까지 동작함
