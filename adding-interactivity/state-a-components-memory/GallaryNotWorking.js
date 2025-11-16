import { sculptureList } from './data.js';

export default function GalleryNotWorking() {
  let index = 0;
  // 이런 지역변수는..
  // 1. 리랜더링 시 값이 유지되지 않는다
  // 2. 값이 변경되더라도 리액트의 리랜더링을 유발하지 않는다

  function handleClick() {
    index = index + 1;
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button onClick={handleClick}>
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <img
        src={sculpture.url}
        alt={sculpture.alt}
      />
      <p>
        {sculpture.description}
      </p>
    </>
  );
}
