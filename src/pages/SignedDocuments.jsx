import { useEffect, useState } from "react";

function SignedDocuments() {

  const [documents, setDocuments] =
    useState([]);

  useEffect(() => {

    const pdfUrl =
      localStorage.getItem(
        "uploadedPdf"
      );

    const pdfName =
      localStorage.getItem(
        "uploadedPdfName"
      );

      console.log(
  "PDF URL:",
  pdfUrl
);

    if(pdfUrl){

      console.log(
  "DOCUMENT FOUND",
  pdfName
);

      setDocuments([
        {
          name:
            pdfName ||
            "Document.pdf",

          url:
            pdfUrl
        }
      ]);

    }

  }, []);

  const deleteDocument = () => {

    localStorage.removeItem(
      "uploadedPdf"
    );

    localStorage.removeItem(
      "uploadedPdfName"
    );

    setDocuments([]);

  };

  return (

    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">

        Signed Documents

      </h1>

      {documents.length === 0 ? (

        <div className="bg-slate-900 p-8 rounded-2xl">

          No Documents Found

        </div>

      ) : (

        documents.map((doc, index) => (

          <div

            key={index}

            className="bg-slate-900 p-6 rounded-2xl mb-4 flex justify-between items-center"

          >

            <div>

              <h2 className="text-xl font-semibold">

                {doc.name}

              </h2>

            </div>

            <div className="flex gap-3">

              <button

  onClick={() => {

    const newWindow =
      window.open();

    newWindow.document.write(`

      <html>

      <head>

        <title>${doc.name}</title>

      </head>

      <body style="margin:0">

        <embed

          src="${doc.url}"

          type="application/pdf"

          width="100%"

          height="100%"

        />

      </body>

      </html>

    `);

  }}

  className="bg-cyan-500 px-4 py-2 rounded-xl"

>

  Open

</button>
              <button

                onClick={
                  deleteDocument
                }

                className="bg-red-500 px-4 py-2 rounded-xl"

              >

                Delete

              </button>

            </div>

          </div>

        ))

      )}

    </div>

  );

}

export default SignedDocuments;