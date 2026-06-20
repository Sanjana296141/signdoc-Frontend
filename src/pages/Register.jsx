import { useState } from "react";
import axios from "axios";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/auth/register",
        {
          name,
          email,
          password
        }
      );

      alert(response.data.message);

    } catch(error){

  console.log("FULL ERROR:", error);

  console.log(
    "BACKEND RESPONSE:",
    error.response?.data
  );

}
  };

  return (
    <div className="min-h-screen flex justify-center items-center">

      <div className="bg-white p-8 rounded-3xl shadow-xl w-[400px]">

        <h2 className="text-3xl font-bold text-center mb-6">
          Register
        </h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 rounded mb-4 text-black"
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded mb-4 text-black"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={registerUser}
          className="w-full bg-purple-600 text-black p-3 rounded-lg hover:bg-purple-700"
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;