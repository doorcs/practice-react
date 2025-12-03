import { useState } from "react";

const initialItems = [
  { title: "pretzels", id: 0 },
  { title: "crispy seaweed", id: 1 },
  { title: "granola bar", id: 2 },
];

export default function Menu() {
  const [items, setItems] = useState(initialItems);
  /*
   * `selectedItem`을 이렇게 따로 저징할 경우 `items` 배열 안의 항목과 중복이 발생하고, 동기화 문제가 생길 수 있다!
   *
   * const [selectedItem, setSelectedItem] = useState(
   *   items[0]
   * );
   */
  const [selectedId, setSelectedId] = useState(0);

  // 대신 선택된 항목의 id를 state에 저장하고, `selectedItem`은 state 없이 렌더링 시에 계산되도록 할 수 있다:
  const selectedItem = items.find((item) => item.id === selectedId);

  function handleItemChange(id, e) {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            title: e.target.value,
          };
        } else {
          return item;
        }
      })
    );
  }

  return (
    <>
      <h2>What's your travel snack?</h2>
      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            <input
              value={item.title}
              onChange={(e) => {
                handleItemChange(item.id, e);
              }}
            />{" "}
            <button
              onClick={() => {
                setSelectedId(item.id);
              }}
            >
              Choose
            </button>
          </li>
        ))}
      </ul>
      <p>You picked {selectedItem.title}.</p>
    </>
  );
}
