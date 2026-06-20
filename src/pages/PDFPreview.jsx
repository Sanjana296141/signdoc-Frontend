import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import axios from "axios";

// PDF worker setup
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function PDFPreview() {
  const [fileUrl, setFileUrl] = useState("");
  const [numPages, setNumPages] = useState(null);
  const [token, setToken] = useState("");

  useEffect(() => {
    // token URL se lena hai
    const urlToken = window.location.pathname.split("/").pop();
    setToken(urlToken);
  }, []);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  // click on PDF → signature position save
  const handleClick = async (e) => {
    const rect = e.target.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    try {
      await axios.put(
        `http://127.0.0.1:8000/signatures/place-signature/${token}`,
        {
          x_position: Math.round(x),
          y_position: Math.round(y),
          page_number: 1,
        }
      );

      alert("Signature position saved!");
    } catch (err) {
      console.log(err);
      alert("Error saving position");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-6">

      <h1 className="text-2xl font-bold mb-4">
        Click on PDF to Place Signature
      </h1>

      <div onClick={handleClick} className="border rounded shadow-lg bg-white">

        <Document
          file={fileUrl || "/sample.pdf"}
          onLoadSuccess={onDocumentLoadSuccess}
        >
          {Array.from(new Array(numPages), (el, index) => (
            <Page key={index} pageNumber={index + 1} />
          ))}
        </Document>

      </div>

    </div>
  );
}

export default PDFPreview;