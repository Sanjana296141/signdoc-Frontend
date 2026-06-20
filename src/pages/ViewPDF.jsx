import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ViewPDF() {

  const { id } = useParams();

  const [pdfUrl, setPdfUrl] = useState("");

  useEffect(() => {

    const fetchPdf = async () => {

      try {

        const token =
          localStorage.getItem("token");

        const response = await axios.get(
          `http://127.0.0.1:8000/documents/view/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            },
            responseType: "blob"
          }
        );

        const file =
          new Blob(
            [response.data],
            {
              type: "application/pdf"
            }
          );

        const fileURL =
          URL.createObjectURL(file);

        setPdfUrl(fileURL);

      } catch (error) {

        console.log(error);

      }
    };

    fetchPdf();

  }, [id]);

  return (

    <div className="h-screen bg-slate-950">

      {
        pdfUrl && (

          <iframe
            src={pdfUrl}
            title="PDF Viewer"
            className="w-full h-full"
          />

        )
      }

    </div>

  );
}

export default ViewPDF;