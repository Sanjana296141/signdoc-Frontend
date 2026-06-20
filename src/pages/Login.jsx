import { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert("Login Successful");

      window.location.href = "/dashboard";

    } catch (error) {

      alert("Login Failed");

    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900">

      <div className="bg-white w-96 p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-6">
          Welcome Back
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          onClick={loginUser}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>

      </div>

    </div>

  );
}

export default Login;