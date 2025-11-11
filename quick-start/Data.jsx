const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

export default function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar" // JSX에서는 JS 안에 마크업(HTML)을 넣을 수 있는데,
        src={user.imageUrl} // {}를 쓰면 다시 JS로 이스케이핑할 수 있다
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }} // 바깥쪽 {}는 JS 이스케이핑, 안쪽 {}는 JS 객체를 감싸는것
      />
    </>
  );
}
