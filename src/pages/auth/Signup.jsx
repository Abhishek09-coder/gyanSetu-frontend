import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      navigate("/login");
    } else {
      const data = await res.json();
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
      Create Account
    </h2>

    <input
      name="name"
      className="w-full border p-3 mb-3 rounded"
      placeholder="Full Name"
      onChange={handleChange}
    />

    <input
      name="email"
      className="w-full border p-3 mb-3 rounded"
      placeholder="Email"
      onChange={handleChange}
    />

    <input
      type="password"
      name="password"
      className="w-full border p-3 mb-3 rounded"
      placeholder="Password"
      onChange={handleChange}
    />

    <select
      name="role"
      className="w-full border p-3 mb-4 rounded"
      onChange={handleChange}
    >
      <option value="student">Student</option>
      <option value="instructor">Instructor</option>
    </select>

    <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
      Sign Up
    </button>
  </div>
</form>

  );
};

export default Signup;
