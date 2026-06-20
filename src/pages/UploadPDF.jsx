import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UploadPDF() {

  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");

  const uploadFile = async () => {

    const formData = new FormData();

    // 🔥 MUST MATCH BACKEND NAMES
    formData.append("title", title);
    formData.append("pdf", file);   // 👈 IMPORTANT FIX

    const token = localStorage.getItem("token");

    try {
  const response = await axios.post(
    "http://127.0.0.1:8000/documents/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log("UPLOAD RESPONSE:");
  console.log(response.data);

  const reader = new FileReader();

reader.readAsDataURL(file);

reader.onload = () => {

  localStorage.setItem(
    "uploadedPdf",
    reader.result
  );

  localStorage.setItem(
  "uploadedPdfName",
  file.name
);

  navigate("/pdf-editor");

};
// Signature page open karo
window.location.href = "/create-signature";

} catch (err) {
      console.log(err.response?.data);
      alert("Upload Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="bg-white/10 p-10 rounded-2xl backdrop-blur-lg border border-white/20">

        <h1 className="text-2xl mb-5 font-bold">Upload PDF</h1>

        {/* TITLE INPUT */}
        <input
          type="text"
          placeholder="Document Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 p-2 text-black"
        />

        {/* FILE INPUT */}
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <button
          onClick={uploadFile}
          className="bg-blue-500 px-6 py-2 rounded-xl hover:scale-105 transition"
        >
          Upload
        </button>

      </div>
    </div>
  );
}

export default UploadPDF;