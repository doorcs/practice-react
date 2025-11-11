function Conditional1() {
  let content;
  if (isLoggedIn) {
    content = <AdminPanel />;
  } else {
    content = <LoginForm />;
  }

  return (
    <div>
      {content}
    </div>
  );
}

function Conditional2() {
  return (
    <div>
      {isLoggedIn ? (
        <AdminPanel />
      ) : (
        <LoginForm />
      )}
    </div>
  )
}

function WithoutElse() {
  return (
    <div>
      {isLoggedIn && <AdminPanel />}
    </div>
  )
}
