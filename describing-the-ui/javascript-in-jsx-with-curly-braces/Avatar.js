export default function Avatar() {
  const avatar = 'https://i.imgur.com/7vQD0fPs.jpg'; // JS 변수
  const description = 'Gregorio Y. Zara';

  return (
    <img
      className="avatar"
      src={avatar} // 고정된 값 대신 `avatar` JS 변수의 값 사용!
      alt={description}
    />
  );
}
