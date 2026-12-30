import { useState } from "react";
import { supabase } from "../supabase";

const inputClass =
  "w-full rounded-lg bg-white/10 border border-white/20 p-3 text-white outline-none focus:border-violet-400";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setError(error.message);
  }

  return (
    <form onSubmit={handleLogin} className="mx-auto flex max-w-sm flex-col gap-4 p-6 text-white">
      <h1 className="text-3xl font-bold">Login</h1>

      <input className={inputClass} type="email" placeholder="Email"
        value={email} onChange={(e) => setEmail(e.target.value)} required />

      <input className={inputClass} type="password" placeholder="Password"
        value={password} onChange={(e) => setPassword(e.target.value)} required />

      {error && <p className="text-red-400">{error}</p>}

      <button type="submit" className="rounded-lg bg-violet-500 p-3 font-bold hover:bg-violet-600">
        Login
      </button>
    </form>
  );
}

export default Login;