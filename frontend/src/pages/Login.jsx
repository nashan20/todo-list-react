import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      window.location.href = "/"; 
    }
  }, []);

  // Login function
  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      localStorage.removeItem("token");

      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);

      alert("Login successful..!");

      window.location.href = "/";

    } catch (error) {
      alert(error.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">

        {/* TITLE */}
        <div className="text-center">
          <h2 className="mt-4 text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
            Sign in to your account
          </h2>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="mt-6 space-y-5">

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-orange-500 hover:opacity-90 transition"
          >
            Sign in
          </button>

        </form>

        {/* FOOTER */}
        <p className="mt-6 text-center text-gray-600">
          Not a member?{" "}
          <Link
            to="/register"
            className="font-semibold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent"
          >
            Register here
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;