function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
} // 순수 함수 컴포넌트!

export default function TeaGathering() {
  const cups = []; // 컴포넌트 내부 변수
  for (let i = 1; i <= 12; i++) {
    cups.push(<Cup key={i} guest={i} />); // 랜더링되는 동안 내부 변수를 변경하는건 괜찮다 (지역 변경)
  }

  return cups;
}
