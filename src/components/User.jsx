function User({ user }) {
  return (
    <div className="p-2 grid gap-2 bg-amber-300-600 rounded ">
      <span>useId: {user.id} </span>
      <p>user name: {user.name}</p>
      <p>user email {user.email}</p>
      <p>user isActive: {user.isActive}</p>
    </div>
  );
}

export default User;
