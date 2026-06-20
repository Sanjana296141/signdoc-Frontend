import { useState } from "react";
import axios from "axios";

function GenerateLink() {

  const [documentId, setDocumentId] = useState("");
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");

  const generateLink = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://127.0.0.1:8000/signatures/generate-link",
        {
          document_id: Number(documentId),
          signer_email: email
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLink(response.data.signing_link);

    } catch (error) {

      alert("Failed");

    }
  };

  return (
    <div>

      <h2>Generate Link</h2>

      <input
        type="number"
        placeholder="Document ID"
        onChange={(e) => setDocumentId(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Signer Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={generateLink}>
        Generate
      </button>

      <br /><br />

      <p>{link}</p>

    </div>
  );
}

export default GenerateLink;