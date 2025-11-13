/*
 * import Gallery from './Gallery.js';
 *
 * 파일 확장자 떼고
 * import Gallary from './Gallary'; 처럼 쓸 수도 있지만,
 * `.js`까지 붙이는게 표준에 가깝다!
 */

import { Profile } from "./Gallary";
// `named export`는 반드시 export한 이름 그대로 사용해야 한다!

export default function App() {
  return (
    <Profile />
  );
}
