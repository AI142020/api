import { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const user = {
      email,
      password,
    };
  }

  return (
    <form className="p-4 grid gap-2" onSubmit={handleSubmit}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        name="email"
        className="border border-gray-500 px-2 py-1"
      />
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        name="password"
        className="border border-gray-500 px-2 py-1"
      />
      <input
        type="submit"
        value="Register"
        className="border border-gray-500 px-2 py-1 bg-slate-800 text-white"
      />
    </form>
  );
}

export default Register;
