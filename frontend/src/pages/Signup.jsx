import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    // simulate signup success WITHOUT logging in
    setSuccess(true);
  };

  // Redirect to login after 2 seconds if signup successful
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 2000); // 2 seconds delay
      return () => clearTimeout(timer);
    }
  }, [success, navigate]);

  return (
    <div className="flex h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="space-y-4 p-6 shadow rounded-xl">
        <h2 className="text-xl font-bold">Signup</h2>

        {success && <p className="text-green-500">Signup successful! Redirecting to login...</p>}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border p-2 rounded w-full"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border p-2 rounded w-full"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white rounded p-2"
        >
          Signup
        </button>
      </form>
    </div>
  );
}
