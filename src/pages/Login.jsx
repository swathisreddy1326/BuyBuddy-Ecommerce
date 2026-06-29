import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (item) =>
        item.email === email &&
        item.password === password
    );

    if (!user) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    alert("Login Successful");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-md mx-auto py-16 px-6">
        <div className="bg-zinc-900 rounded-xl p-8 shadow-xl">

          <h1 className="text-4xl font-bold text-center text-orange-500">
            Login
          </h1>

          <p className="text-center text-gray-400 mt-2">
            Welcome Back
          </p>

          <form onSubmit={handleLogin} className="space-y-5 mt-8">

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-bold"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-6 text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-orange-500 hover:underline"
            >
              Register
            </Link>
          </p>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Login;