export default function TodoList() {
  return (
    <ul style={{
      backgroundColor: 'black',
      // HTML에서는 배경색을 `background-color`로 설정하지만, JSX에서는 camelCase를 활용하기 때문에 `backgroundColor`가 된다
      color: 'pink'
    }}>
      <li>Improve the videophone</li>
      <li>Prepare aeronautics lectures</li>
      <li>Work on the alcohol-fuelled engine</li>
    </ul>
  );
}


/* 첫번째 {}에서 JS로 이스케이프
 * 두번째 {}는 JS 객체를 나타내는 문법

JSX:
<ul style={
  { backgroundColor: 'black', color: 'pink' }
}>
</ul>


HTML:
<ul style="background-color: black; color: pink">
</ul>

*/
