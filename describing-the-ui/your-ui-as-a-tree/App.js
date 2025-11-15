import FancyText from './FancyText';
import InspirationGenerator from './InspirationGenerator';
import Copyright from './Copyright';

export default function App() {
  return (
    <>
      <FancyText title text="Get Inspired App" />
      <InspirationGenerator>
        <Copyright year={2004} />
      </InspirationGenerator>
    </> // App이라는 부모 컴포넌트(최상위 컴포넌트, 루트 컴포넌트)에서 자식 컴포넌트들을 렌더링
  );
}
