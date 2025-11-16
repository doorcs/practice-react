import Image from './Image.js';
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root')) // createRoot로 시작점이 되는 노드를 선택한 다음,
root.render(<Image />); // render() 메서드를 통해 컴포넌트들의 초기 렌더링이 트리거된다

/* 리액트의 렌더링 트리거는 딱 두가지밖에 없다!
 *
 * 1. 초기 렌더링
 * 2. 컴포넌트의 state 변경 (setXX 함수 호출로 인한 `리랜더링`)
 */

/* 이후 초기 렌더링인지 리랜더링인지에 따라 동작 방식이 달라진다:
 *
 * 1. 초기 렌더링일 경우, 리액트는 `appendChild()` API를 활용해 컴포넌트들이 만들어낸 DOM을 화면에 표시함
 * 2. 리렌더링의 경우, 변경해야 할 최소한의 DOM을 리액트에서 내부적으로 계산한 다음 이것만 적용함 (이걸 Virtual DOM이라 부른다!!)
 */
