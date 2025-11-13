import { getImageUrl } from './utils.js';

// function Avatar(props) {
//   let person = props.person;
//   let size = props.size;
export function Avatar({ person, size }) { // props를 `구조 분해 할당` 문법으로 파싱하는것!
  return (
    <img
      className="avatar"
      src={getImageUrl(person)} // import해온 getImageUrl() 함수를 사용
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <div>
      <Avatar
        size={100}
        person={{
          name: 'Katsuko Saruhashi',
          imageId: 'YfeOqp2'
        }}
      />
      <Avatar
        size={80}
        person={{
          name: 'Aklilu Lemma',
          imageId: 'OKS67lh'
        }}
      />
      <Avatar
        size={50}
        person={{
          name: 'Lin Lanying',
          imageId: '1bX5QH6'
        }}
      />
    </div>
  );
}
