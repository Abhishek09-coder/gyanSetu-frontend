import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      login(data);

      // role-based redirect
      if (data.user.role === "student") navigate("/student");
      else if (data.user.role === "instructor") navigate("/instructor");
    } else {
      alert(data.message);
    }
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100"
>
  <div className="bg-white p-8 rounded-xl shadow-lg w-96">
    <h2 className="text-2xl font-bold text-center mb-6 text-indigo-600">
      Welcome Back
    </h2>

    <input
      className="w-full border p-3 mb-4 rounded focus:outline-indigo-500"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      className="w-full border p-3 mb-6 rounded focus:outline-indigo-500"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
      Login
    </button>

    <p className="text-sm text-center mt-4">
      Don’t have an account?{" "}
      <a href="/signup" className="text-indigo-600 font-medium">
        Sign up
      </a>
    </p>
  </div>
</form>

  );
};

export default Login;
