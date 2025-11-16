import Gallery from './Gallery.js';

export default function Page() {
  return (
    <div className="Page">
      <Gallery />
      <Gallery />
    </div>
  );
} // 두 Gallary 컴포넌트가 각각 별도의 state를 가지고 관리한다. state 변경은 다른 컴포넌트에 영향을 주지 않는다!!
