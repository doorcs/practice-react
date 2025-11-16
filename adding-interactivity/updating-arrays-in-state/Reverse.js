import { useState } from 'react';

const initialList = [
  { id: 0, title: 'Big Bellies' },
  { id: 1, title: 'Lunar Landscape' },
  { id: 2, title: 'Terracotta Army' },
];

export default function List() {
  const [list, setList] = useState(initialList);

  function handleClick() {
    const nextList = [...list];
    nextList.reverse(); // JS의 `reverse()` 메서드는 원본 배열을 변경시키기 때문에 그대로 사용할 수 없다!
    setList(nextList);
  } // spread 문법을 통해 원본 배열을 복사해두고(Deep Copy), 이를 변경한 다음 세터에 넘겨주면 된다

  return (
    <>
      <button onClick={handleClick}>
        Reverse
      </button>
      <ul>
        {list.map(artwork => (
          <li key={artwork.id}>{artwork.title}</li>
        ))}
      </ul>
    </>
  );
}
