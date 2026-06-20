import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

const navigate = useNavigate();

const [userData, setUserData] = useState({
name: "User",
total_documents: 0,
signed_documents: 0,
pending_documents: 0
});

useEffect(() => {


const fetchDashboard = async () => {

  try {

    const token = localStorage.getItem("token");

    const response = await axios.get(
      "http://127.0.0.1:8000/dashboard",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log(
  "Dashboard Data:",
  response.data
);

    setUserData(response.data);

  } catch (error) {

    console.log(error);

  }

};

fetchDashboard();


}, []);

return (

<div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-8">

  {/* Header */}

<div className="mb-10 flex justify-between items-start">

  <div>

    <h1 className="text-5xl font-bold">
      Welcome,
      <span className="text-cyan-400">
        {" "}{userData.name}
      </span>
    </h1>

    <p className="text-gray-400 mt-3">
      Manage your documents and signatures
    </p>

  </div>

  <button

    onClick={() => {

      localStorage.clear();

      navigate("/login");

    }}

    className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl font-semibold"

  >
    Logout
  </button>

</div>

  {/* Stats */}

  <div className="grid md:grid-cols-3 gap-6 mb-10">

    <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 transition">

      <h3 className="text-gray-300">
        Total Documents
      </h3>

      <p className="text-4xl font-bold mt-2">
            {userData.total_documents || 0}
      </p>

    </div>

    <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 transition">

      <h3 className="text-gray-300">
        Signed
      </h3>

      <p className="text-4xl font-bold mt-2 text-green-400">
       {userData.signed_documents || 0}
      </p>

    </div>

    <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 transition">

      <h3 className="text-gray-300">
        Pending
      </h3>

      <p className="text-4xl font-bold mt-2 text-yellow-400">
        {userData.pending_documents || 0}
      </p>

    </div>

  </div>

  {/* Action Cards */}

  <div className="grid md:grid-cols-2 gap-8">

    {/* Upload PDF */}

    <Link to="/upload">

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-8 rounded-3xl shadow-2xl hover:scale-105 transition duration-300">

        <div className="text-5xl mb-3">
          📄
        </div>

        <h2 className="text-3xl font-bold">
          Upload PDF
        </h2>

        <p className="mt-2">
          Upload documents for signature.
        </p>

      </div>

    </Link>

    {/* Several People */}

    <Link to="/invite-signers">

      <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-8 rounded-3xl shadow-2xl hover:scale-105 transition duration-300">

        <div className="text-5xl mb-3">
          👥
        </div>

        <h2 className="text-3xl font-bold">
          Several People
        </h2>

        <p className="mt-2">
          Invite others to sign documents.
        </p>

      </div>

    </Link>


    {/* Signed Documents */}

    <Link to="/signed-documents">

      <div className="bg-gradient-to-r from-purple-500 to-purple-700 p-8 rounded-3xl shadow-2xl hover:scale-105 transition duration-300">

        <div className="text-5xl mb-3">
          ✅
        </div>

        <h2 className="text-3xl font-bold">
          Signed Documents
        </h2>

        <p className="mt-2">
          View completed documents.
        </p>

      </div>

    </Link>

  </div>

  {/* Recent Activity */}

  <div className="mt-12">

    <h2 className="text-2xl font-bold mb-4">
      Recent Activity
    </h2>

    <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-6">

      <p className="text-gray-300">
        No recent activity yet.
      </p>

    </div>

  </div>

</div>


);

}

export default Dashboard;
