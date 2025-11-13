// function Profile({ person, size, isSepia, thickBorder }) {
//   return (
//     <div className="card">
//       <Avatar
//         person={person}
//         size={size}
//         isSepia={isSepia}
//         thickBorder={thickBorder}
//       />
//     </div>
//   );
// }

function Profile(props) {
  return (
    <div className="card">
      <Avatar {...props} />
    </div> // `...` JS 스프레드 문법을 통해 간결하게 작성할 수 있다
  );
}
