import { Avatar } from './Profile.js';

function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

export default function Profile() {
  return (
    <>
      <Card>
        <Avatar
          size={100}
          person={{
            name: 'Katsuko Saruhashi',
            imageId: 'YfeOqp2'
          }}
        />
      </Card>
      <Card>
        일반적인 텍스트도 children prop에 들어갈 수 있다!!
      </Card>
    </>
  );
}
