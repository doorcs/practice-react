export default function FancyText({title, text}) {
  return title
    ? <h1 className='fancy title'>{text}</h1>
    : <h3 className='fancy cursive'>{text}</h3>
} // `title` prop에 따라 h1 또는 h3 엘리먼트를 return하는 컴포넌트
