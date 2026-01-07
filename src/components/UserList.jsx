import axios from "axios";
import { useEffect, useState } from "react";

function UserList() {
  const [users, setUSers] = useState([]);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/users")
      .then((res) => setUSers(res.data.results))
      .catch(console.error);
  }, []);

  return (
    <div className="grid grid-cols-3 p-4 gap-4">
      {users.map((user) => (
        <User key={user.id} user={user} isActive={isActive} />
      ))}
    </div>
  );
}

function User({ user }) {
  console.log(user.isActive);

  return (
    <li className="p-2 grid gap-2 bg-slate-600 rounded ">
      <span>useId: {user.id} </span>
      <p>user email: {user.email}</p>
      <p>isActive: {user.isActive}</p>
    </li>
  );
}

export default UserList;
