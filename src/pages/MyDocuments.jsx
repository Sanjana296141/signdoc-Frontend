import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function MyDocuments() {

  const [documents, setDocuments] = useState([]);

  const deleteDocument = async (id) => {

  const confirmDelete = window.confirm(
    "Delete this document?"
  );

  if (!confirmDelete) return;

  try {

    const token =
      localStorage.getItem("token");

    await axios.delete(
      `http://127.0.0.1:8000/documents/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setDocuments(
      documents.filter(
        (doc) => doc.id !== id
      )
    );

  } catch (error) {

    console.log(error);

    alert("Delete Failed");

  }

};

  const fetchDocuments = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await axios.get(
        "http://127.0.0.1:8000/documents/my-documents",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setDocuments(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchDocuments();

  }, []);

  

  return (

    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        My Documents
      </h1>

      <div className="grid gap-5">

        {documents.map((doc) => (

          <div
            key={doc.id}
            className="bg-white/10 p-5 rounded-xl border border-white/20 flex justify-between items-center"
          >

            <div>

              <h2 className="text-xl font-semibold">
                {doc.title}
              </h2>

              <p className="text-gray-400">
                ID: {doc.id}
              </p>

            </div>

            <div className="flex gap-3">

  <Link
    to={`/view/${doc.id}`}
    className="bg-blue-500 px-5 py-2 rounded-lg"
  >
    Open
  </Link>

  <button

    onClick={() =>
      deleteDocument(doc.id)
    }

    className="bg-red-500 px-5 py-2 rounded-lg"
  >
    Delete
  </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default MyDocuments;