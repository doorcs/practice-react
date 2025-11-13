function Item1({ name, isPacked }) {
  // `isPacked` prop의 값에 따라 return하는 JSX 엘리먼트 형태가 달라짐
  if (isPacked) {
    return <li className="item">{name} ✅</li>; // `isPacked`가 true라면 체크박스를 붙여줌
  }
  return <li className="item">{name}</li>;
}

function Item2({ name, isPacked }) {
  if (isPacked) {
    return null; // `null`이나 `false`를 return하면 아무것도 렌더링되지 않지만, 이런 방식은 권장되지 않음 (직관적이지 않다)
  }
  return <li className="item">{name}</li>;
}

function Item3({ name, isPacked }) {
  return (
    <li className="item">
      {isPacked ? name + ' ✅' : name}
    </li> // 3항 연산자를 통해 `isPacked`가 true라면 `이름+체크박스`를, false라면 `이름`을 return
  );
}

function Item4({ name, isPacked }) {
  return (
    <li className="item">
      {isPacked ? (
        <del>
          {name + ' ✅'}
        </del>
      ) : (
        name
      )}
    </li> // { 조건 : () : () } 형태
  );
}

function Item5({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked && '✅'}
    </li> // JS의 논리 And 연산(&&)은 왼쪽 조건이 true일 경우 오른쪽을 return!!
  );
}

function Item({ name, isPacked }) {
  let itemContent = name;
  if (isPacked) {
    itemContent = (
      <del>
        {name + " ✅"}
      </del>
    );
  }

  return (
    <li className="item">
      {itemContent}
    </li>
  );
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          isPacked={true}
          name="Space suit"
        />
        <Item
          isPacked={true}
          name="Helmet with a golden leaf"
        />
        <Item
          isPacked={false}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}
