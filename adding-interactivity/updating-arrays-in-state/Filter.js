import { useState } from 'react';

let initialArtists = [
  { id: 0, name: 'Marta Colvin Andrade' },
  { id: 1, name: 'Lamidi Olonade Fakeye'},
  { id: 2, name: 'Louise Nevelson'},
];

export default function Filter() {
  const [artists, setArtists] = useState(
    initialArtists
  );

  return (
    <>
      <h1>Inspiring sculptors:</h1>
      <ul>
        {artists.map(artist => (
          <li key={artist.id}>
            {artist.name}{' '}
            <button onClick={() => {
              setArtists(
                artists.filter(a => a.id !== artist.id)
              ); // filter 함수를 통해 현재 아티스트의 id와 일치하는 항목을 제외한 배열을 만들고, 세터에 이걸 넘겨줌 (삭제를 반영)
            }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
