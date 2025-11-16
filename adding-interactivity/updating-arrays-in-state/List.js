import { useState } from 'react';

let nextId = 0;

export default function List() {
  const [name, setName] = useState('');
  const [artists, setArtists] = useState([]);

  return (
    <>
      <h1>Inspiring sculptors:</h1>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={() => {
        setArtists([
          ...artists, // 기존 배열의 요소들을 spread 연산자로 모두 꺼냄 (1차원)
          { id: nextId++, name: name } // 새 artist 객체를 배열 맨 끝에 추가
        ]);
      }}>Add</button>
      <ul>
        {artists.map(artist => (
          <li key={artist.id}>{artist.name}</li>
        ))}
      </ul>
    </>
  );
}

/* 새로 추가하려는 원소를 배열 맨 끝이 아니라 맨 앞에 둘 수도 있다:

setArtists([
  { id: nextId++, name: name },
  ...artists
]);

*/
