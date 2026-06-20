import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;


function PDFEditor() {

  const navigate = useNavigate();

  const [pdfFile, setPdfFile] = useState("");

const [numPages, setNumPages] =
  useState(null);

  const [signature, setSignature] =
    useState(null);

  const [pdfSignature, setPdfSignature] =
    useState(null);

  const [placedSignature, setPlacedSignature] =
    useState(false);

    const [placedSignatureData,
  setPlacedSignatureData] =
  useState(null);

  const [selected, setSelected] =
    useState(false);

    const [selectedDate, setSelectedDate] =
  useState(null);


  const [showPlaceOn, setShowPlaceOn] =
    useState(false);

  const [placeOption, setPlaceOption] =
    useState("only");


const [pdfDate, setPdfDate] =
  useState(false);

  const [position, setPosition] =
    useState({
      x: 250,
      y: 250
    });

    const [currentDate] = useState(
  new Date().toLocaleDateString()
);


const [placedDate, setPlacedDate] =
  useState(false);

const [datePosition, setDatePosition] =
  useState({
    x: 200,
    y: 200
  });

const [pdfText, setPdfText] =
  useState(false);

const [placedText, setPlacedText] =
  useState(false);

const [customText, setCustomText] =
  useState("Type Here");

const [showStampPopup, setShowStampPopup] =
  useState(false);

const [stampImage, setStampImage] =
  useState(null);

const [pdfStamp, setPdfStamp] =
  useState(false);

const [stampFields, setStampFields] =
  useState([]);

const [selectedStamp, setSelectedStamp] =
  useState(null);


  const [textPosition, setTextPosition] =
  useState({
    x: 300,
    y: 300
  });

  const [textFields, setTextFields] = useState([]);

  const [dateFields, setDateFields] =
  useState([]);

  const [pdfInitial, setPdfInitial] =
  useState(false);

const [initialFields, setInitialFields] =
  useState([]);

const [selectedInitial, setSelectedInitial] =
  useState(null);

const [selectedText, setSelectedText] =
  useState(null);

  useEffect(() => {


  const savedSignature =
  localStorage.getItem(
    "selectedSignature"
  );

if (savedSignature) {

  const sig =
    JSON.parse(savedSignature);

  if (!sig.initials) {

    sig.initials =
      sig.name
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase();

  }

  setSignature(sig);

}

  const uploadedPdf =
  localStorage.getItem(
    "uploadedPdf"
  );

if (uploadedPdf) {

  setPdfFile(uploadedPdf);

}

}, []);

console.log("Date Fields:", dateFields);

const downloadSignedPDF = async () => {

  console.log(
  "PLACED SIGNATURE FULL:",
  placedSignatureData
);

console.log(
  "NAME:",
  placedSignatureData?.name
);



  try {

    const existingPdfBytes =
      await fetch(pdfFile).then(res => res.arrayBuffer());

    const pdfDoc =
      await PDFDocument.load(existingPdfBytes);

    const pages = pdfDoc.getPages();

    const firstPage = pages[0];

    const targetPages = [];

if (placeOption === "only") {

  targetPages.push(pages[0]);

}

else if (placeOption === "all") {

  targetPages.push(...pages);

}

else if (placeOption === "last") {

  targetPages.push(
    pages[pages.length - 1]
  );

}

else if (
  placeOption === "all_except_last"
) {

  targetPages.push(
    ...pages.slice(0, -1)
  );

}

    const font =
      await pdfDoc.embedFont(
        StandardFonts.Helvetica
      );

   if (
  placedSignature &&
  placedSignatureData &&
  placeOption === "only"

) {

  firstPage.drawText(
    placedSignatureData.name,
    {
      x:
        (position.x / 800) *
        firstPage.getWidth(),

      y:
        firstPage.getHeight() -
        ((position.y / 1130) *
        firstPage.getHeight()),

      size: 24,
      font
    }
  );

}

if (
  placedSignature &&
  placedSignatureData &&
  placeOption !== "only"
) {

  targetPages.forEach((page) => {

    page.drawText(
      placedSignatureData.name,
      {
        x:
          (position.x / 800) *
          page.getWidth(),

        y:
          page.getHeight() -
          ((position.y / 1130) *
          page.getHeight()),

        size: 24,

        font
      }
    );

  });

}
    // Date

    dateFields.forEach((field) => {

      firstPage.drawText(
        field.date,
        {
          x: field.x,
          y:
            firstPage.getHeight() -
            field.y,
          size: 12,
          font
        }
      );

    });

    // Text Fields

    textFields.forEach((field) => {

      firstPage.drawText(
        field.text,
        {
          x: field.x,
          y:
            firstPage.getHeight() -
            field.y,
          size: 14,
          font
        }
      );

    });

    initialFields.forEach((field) => {

  firstPage.drawText(
    field.initials,
    {
      x: field.x,
      y: firstPage.getHeight() - field.y,
      size: 20,
      font
    }
  );

});

// Stamp Fields

for (const field of stampFields) {

  const imageBytes =
    await fetch(field.image)
      .then(res => res.arrayBuffer());

  let image;

  try {

    image =
      await pdfDoc.embedPng(imageBytes);

  } catch {

    image =
      await pdfDoc.embedJpg(imageBytes);

  }

  firstPage.drawImage(
    image,
    {
      x: field.x,

      y:
        firstPage.getHeight() -
        field.y -
        80,

      width: 120,

      height: 80
    }
  );

}

    const pdfBytes =
      await pdfDoc.save();

    const blob =
      new Blob(
        [pdfBytes],
        {
          type: "application/pdf"
        }
      );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "signed-document.pdf";

    link.click();

  } catch (error) {

    console.log(error);

  }

};

  return (

    <div

  className="min-h-screen bg-black flex"

  onClick={() => {

    setSelected(false);

    setSelectedDate(null);

    setSelectedText(null);

    setSelectedStamp(null);

  }}

>

      {/* LEFT SIDEBAR */}

<div className="w-80 bg-slate-900 p-5 border-r border-slate-700 overflow-y-auto">

  <h2 className="text-white text-3xl font-bold mb-6">
    Required Fields
  </h2>

  {signature && (

    <div className="bg-white rounded-xl p-4 mb-6">

      <p className="text-gray-500 text-sm mb-2">
        Signature
      </p>

      <div

        draggable

        onDragStart={() => {

  console.log(
    "SIGNATURE DRAG START"
  );

  setPdfSignature(signature);

}}

        style={{
          color: signature.color,
          fontFamily: signature.font
        }}

        className="text-5xl cursor-grab"

      >
        {signature.name}
      </div>

    </div>

    
  )}

  <h2 className="text-white text-2xl font-bold mt-8 mb-4">
  Optional Fields
</h2>

    <div

  draggable

  onDragStart={() =>
    setPdfInitial(true)
  }

  className="bg-black rounded-xl p-4 mb-4 cursor-grab"

>

  ✍ Initials

  <div
    className="text-2xl font-bold mt-2"
  >
    {signature?.initials}
  </div>

</div>


<div
  draggable
  onDragStart={() =>
    setPdfDate(true)
  }
  className="bg-black rounded-xl p-4 mb-4 cursor-grab flex items-center gap-3"
>
  <span>📅</span>
  <span>Date</span>
</div>

<div
  draggable
  onDragStart={() =>


    setPdfText(true)
  }
  className="bg-black rounded-xl p-4 mb-4 cursor-grab flex items-center gap-3"
>
  <span>📝</span>
  <span>Text</span>

</div>

<div

  draggable

  onDragStart={() => {

    if (stampImage) {

      setPdfStamp(true);

    }

  }}

  onClick={() =>
    setShowStampPopup(true)
  }

  className="bg-black rounded-xl p-4 mb-4 cursor-pointer"

>

  🏢 Stamp

</div>

  <div className="mt-10 space-y-3">



<div className="flex gap-4">

  <button

  onClick={() => {

    navigate("/dashboard");

  }}

  className="bg-gray-600 text-white px-6 py-3 rounded-xl hover:bg-gray-700"

>

  Cancel

</button>

  <button

  onClick={downloadSignedPDF}

  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"

>
    Download PDF

  </button>

</div>

</div>

</div>

      


      {/* PDF AREA */}

      <div className="flex-1 flex justify-center p-10 bg-black overflow-auto">

        <div

          className="relative bg-white w-[850px] h-[1000px] rounded-xl shadow-2xl"

          onDragOver={(e) =>
            e.preventDefault()
          }

          onDrop={(e) => {

             console.log("DROP EVENT");

  console.log(
    "pdfSignature:",
    pdfSignature
  );

  const rect =
    e.currentTarget.getBoundingClientRect();

  const x =
    e.clientX - rect.left;

  const y =
    e.clientY - rect.top;

  if (pdfSignature) {

  setPosition({ x, y });

  setPlacedSignature(true);

   setPlacedSignatureData(pdfSignature);

 
}

  if (pdfDate) {

  setDateFields([
    ...dateFields,
    {
      id: Date.now(),
      x,
      y,
      date: new Date().toLocaleDateString()
    }
  ]);

  setPdfDate(false);

}

  if (pdfInitial) {

  setInitialFields([

    ...initialFields,

    {

      id: Date.now(),

      x,

      y,

      initials:
        signature?.initials

    }

  ]);

}

  if (pdfText) {

  setTextFields([
    ...textFields,
    {
      id: Date.now(),
      x,
      y,
      text: "Text"
    }
  ]);

  setPdfText(false);

}

if (pdfStamp) {

  setStampFields([
    ...stampFields,
    {
      id: Date.now(),
      x,
      y,
      image: stampImage
    }
  ]);

  setPdfStamp(false);

}

}}
        >

          <Document
  file={pdfFile}

  onLoadSuccess={({ numPages }) => {

    console.log(
      "PDF Loaded",
      numPages
    );

    setNumPages(numPages);

  }}

  onLoadError={(error) => {

    console.log(
      "PDF ERROR",
      error
    );

  }}
>

  {Array.from(
    new Array(numPages),
    (el, index) => (

      <Page
        key={index}
        pageNumber={index + 1}
        width={800}
      />

    )
  )}

</Document>

{initialFields.map((field) => (

  <div

    key={field.id}

    draggable

    onClick={() =>
      setSelectedInitial(field.id)
    }

    onDragEnd={(e) => {

      const rect =
        e.currentTarget.parentElement.getBoundingClientRect();

      const newX =
        e.clientX - rect.left;

      const newY =
        e.clientY - rect.top;

      setInitialFields(

        initialFields.map((f) =>

          f.id === field.id

            ? {
                ...f,
                x: newX,
                y: newY
              }

            : f

        )

      );

    }}

    style={{
      position: "absolute",
      left: field.x,
      top: field.y,
      zIndex: 999
    }}

  >

    <div className="relative font-bold text-3xl">

      {field.initials}

      {selectedInitial === field.id && (

        <button

          onClick={() => {

            setInitialFields(

              initialFields.filter(
                (f) => f.id !== field.id
              )

            );

          }}

          className="absolute -top-3 -right-3 bg-black-500 text-white w-6 h-6 rounded-full"

        >

          ✕

        </button>

      )}

    </div>

  </div>

))}


{textFields.map((field) => (

  <div

  key={field.id}

  onClick={() => {

  console.log("TEXT CLICKED", field.id);

  setSelectedText(field.id);

}
  }

  draggable
    onDragEnd={(e) => {

      const rect =
        e.currentTarget.parentElement.getBoundingClientRect();

      const newX =
        e.clientX - rect.left;

      const newY =
        e.clientY - rect.top;

      setTextFields(

        textFields.map((f) =>

          f.id === field.id

            ? {
                ...f,
                x: newX,
                y: newY
              }

            : f

        )

      );

    }}

    style={{
      position: "absolute",
      left: field.x,
      top: field.y,
      zIndex: 999
    }}

  >

    <div className="relative overflow-visible border border-red-300 bg-white px-3 py-2 min-w-[200px]">
      <input

        value={field.text}

        onClick={() =>
    setSelectedText(field.id)
  }

        onChange={(e) => {

          setTextFields(

            textFields.map((f) =>

              f.id === field.id

                ? {
                    ...f,
                    text: e.target.value
                  }

                : f

            )

          );

        }}

           className="outline-none bg-transparent text-black text-lg"
      />

      {true && (

  <button

    onClick={() => {

      setTextFields(

        textFields.filter(
          (f) => f.id !== field.id
        )

      );

    }}

    className="absolute top-0 right-0 bg-red-500 text-white w-8 h-8 rounded-full z-[99999]"

  >

    ✕

  </button>

)}


    </div>

  </div>

))}


      {dateFields.map((field) => (

  <div

    key={field.id}

    draggable

    onDragEnd={(e) => {

      const rect =
        e.currentTarget.parentElement.getBoundingClientRect();

      const newX =
        e.clientX - rect.left;

      const newY =
        e.clientY - rect.top;

      setDateFields(

        dateFields.map((f) =>

          f.id === field.id

            ? {
                ...f,
                x: newX,
                y: newY
              }

            : f

        )

      );

    }}

    style={{
      position: "absolute",
      left: field.x,
      top: field.y,
      zIndex: 999
    }}

  >

    <div className="relative border border-blue-300 bg-white px-3 py-2 rounded">

      <span
  className="font-semibold text-black text-xl"
>
  {field.date}
</span>

      <button

        onClick={() => {

          setDateFields(

            dateFields.filter(
              (f) => f.id !== field.id
            )

          );

        }}

        className="absolute -top-3 -right-3 bg-red-500 text-black w-6 h-6 rounded-full"

      >

        ✕

      </button>

    </div>

  </div>

))}

{stampFields.map((field) => (

  <div

    key={field.id}

    draggable

    onClick={() =>
      setSelectedStamp(field.id)
    }

    onDragEnd={(e) => {

      const rect =
        e.currentTarget.parentElement.getBoundingClientRect();

      const newX =
        e.clientX - rect.left;

      const newY =
        e.clientY - rect.top;

      setStampFields(

        stampFields.map((f) =>

          f.id === field.id

            ? {
                ...f,
                x: newX,
                y: newY
              }

            : f

        )

      );

    }}

    style={{
      position: "absolute",
      left: field.x,
      top: field.y,
      zIndex: 999
    }}

  >

    <div className="relative">

      <img

        src={field.image}

        alt="stamp"

        className="w-[120px]"

      />

      {selectedStamp === field.id && (

        <button

          onClick={() => {

            setStampFields(

              stampFields.filter(
                (f) => f.id !== field.id
              )

            );

          }}

          className="absolute -top-3 -right-3 bg-red-500 text-white w-6 h-6 rounded-full"

        >

          ✕

        </button>

      )}

    </div>

  </div>

))}

{stampImage && (

<img
  src={stampImage}
  alt="stamp"
  style={{
    position: "absolute",
    left: 450,
    top: 450,
    width: "120px",
    zIndex: 999
  }}
/>

)}

          {placedSignature && (

            <div

  draggable

  onDragEnd={(e) => {

    const rect =
      e.currentTarget.parentElement.getBoundingClientRect();

    setPosition({

      x: e.clientX - rect.left,

      y: e.clientY - rect.top

    });

  }}

  onClick={(e) => {

    e.stopPropagation();

    setSelected(true);

  }}

  style={{
  position: "absolute",
  left: `${position.x}px`,
  top: `${position.y}px`,
  color: pdfSignature.color || "black",
  fontFamily: pdfSignature.font || "cursive",
  zIndex: 9999
}}

  className="text-5xl cursor-move"

>

              {pdfSignature.name || "Signature"}

              {selected && (

                <div className="absolute -top-14 left-0 flex gap-2 z-[99999]">

                  <button

                    onClick={(e) => {

                      e.stopPropagation();

                      setPlacedSignature(false);

                      setSelected(false);

                    }}

                    className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    ✕ Remove
                  </button>

                  <button

                    onClick={(e) => {

                      e.stopPropagation();

                      setShowPlaceOn(true);

                    }}

                    className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    📄 Place On
                  </button>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

      {/* PLACE ON POPUP */}

      {showPlaceOn && (

        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999999]">
          <div className="bg-white text-black p-8 rounded-xl w-[500px]">

            <h2 className="text-2xl font-bold mb-6">
              Place On
            </h2>

            <div className="space-y-4">

              <label className="block">
                <input
                  type="radio"
                  name="place"
                  value="only"
                  checked={placeOption === "only"}
                  onChange={(e) =>
                    setPlaceOption(
                      e.target.value
                    )
                  }

                />
                {" "}Only this page
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="place"
                  value="all"
                  onChange={(e) =>
                    setPlaceOption(
                      e.target.value
                    )
                  }
                />
                {" "}All pages
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="place"
                  value="all_except_last"
                  onChange={(e) =>
                    setPlaceOption(
                      e.target.value
                    )
                  }
                />
                {" "}All pages but last
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="place"
                  value="last"
                  onChange={(e) =>
                    setPlaceOption(
                      e.target.value
                    )
                  }
                />
                {" "}Last page
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="place"
                  value="custom"
                  onChange={(e) =>
                    setPlaceOption(
                      e.target.value
                    )
                  }
                />
                {" "}Custom pages
              </label>

            </div>

            <div className="mt-6 text-gray-600">

              Create a linked copy on every page
              of the document.

            </div>

            <div className="mt-6">

              <p className="font-semibold">
                Current document:
              </p>

              <p>
                Uploaded PDF
              </p>

            </div>

            <div className="flex justify-end gap-4 mt-8">

              <button

                onClick={() =>
                  setShowPlaceOn(false)
                }

                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button

                onClick={() =>
                  setShowPlaceOn(false)
                }

                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Apply
              </button>



            </div>

          </div>

        </div>

      )}

      {showStampPopup && (

<div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

  <div className="bg-white p-8 rounded-xl text-black">

    <h2 className="text-2xl font-bold">
      Upload Company Stamp
    </h2>

    <p className="text-gray-500 mt-2">
      Accepted Formats:
      JPG, PNG, SVG
    </p>

    <input
      type="file"
      accept=".jpg,.jpeg,.png,.svg"
      className="mt-4"
      onChange={(e) => {

        const file = e.target.files[0];

        if(file){

  const imageUrl =
    URL.createObjectURL(file);

  setStampImage(imageUrl);

}

      }}
    />

    <div className="flex gap-3 mt-4">

  <button

    onClick={() =>
      setShowStampPopup(false)
    }

    className="border px-4 py-2 rounded"

  >

    Cancel

  </button>

  <button

    onClick={() =>
      setShowStampPopup(false)
    }

    className="bg-blue-600 text-white px-4 py-2 rounded"

  >

    Upload

  </button>

</div>
  </div>

</div>

)}

    </div>

  );
}

export default PDFEditor;