const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
]; // 리스트의 특정 항목을 JSX 컴포넌트의 key로 등록해두면 리스트 내용이 바뀔 때(요소 삽입, 삭제, 재정렬 등) 렌더링되는 횟수를 줄일 수 있다!

export default function ShoppingList() {
  const listItems = products.map(product =>
    <li
      key={product.id} // 이 key속성은 리액트 내부적으로만 사용되는 값! 랜더링되는 실제 페이지에는 안 남는다
      style={{
        color: product.isFruit ? 'magenta' : 'darkgreen'
      }}
    >
      {product.title}
    </li>
  );

  return (
    <ul>{listItems}</ul>
  );
}
