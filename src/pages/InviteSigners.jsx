import { useState, useEffect } from "react";

function InviteSigners() {

  const [receivers, setReceivers] = useState([
    {
      name: "",
      email: "",
      role: "Signer"
    }
  ]);

  const [signingOrder, setSigningOrder] =
    useState(false);

    const [documentName, setDocumentName] =
  useState("No Document");

  const handleSendRequest = () => {

  const emptyField =
    receivers.some(

      (receiver) =>

        receiver.name.trim() === "" ||

        receiver.email.trim() === ""

    );

  if(emptyField){

    alert(
      "Please fill all recipient details."
    );

    return;

  }

  alert(
    "Request Sent Successfully!"
  );

};

  const addReceiver = () => {

    setReceivers([
      ...receivers,
      {
        name: "",
        email: "",
        role: "Signer"
      }
    ]);

  };

  useEffect(() => {

  const savedName =
    localStorage.getItem(
      "uploadedPdfName"
    );

  if(savedName){

    setDocumentName(
      savedName
    );

  }

}, []);

  return (

    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Create Signature Request
      </h1>

      {/* RECIPIENTS */}

      <div className="bg-slate-900 rounded-2xl p-6">

        <h2 className="text-2xl font-semibold mb-6">
          Who will receive your document?
        </h2>

        {receivers.map((receiver, index) => (

          <div
            key={index}
            className="grid grid-cols-5 gap-4 mb-4"
          >

            {signingOrder && (

              <div className="flex items-center justify-center bg-cyan-600 rounded-xl font-bold">

                {index + 1}

              </div>

            )}

            <input
              value={receiver.name}
              onChange={(e) => {

                const updated = [...receivers];

                updated[index].name =
                  e.target.value;

                setReceivers(updated);

              }}
              placeholder="Name"
              className="bg-slate-800 border border-slate-700 rounded-xl p-3"
            />

            <input
              value={receiver.email}
              onChange={(e) => {

                const updated = [...receivers];

                updated[index].email =
                  e.target.value;

                setReceivers(updated);

              }}
              placeholder="Email"
              className="bg-slate-800 border border-slate-700 rounded-xl p-3"
            />

            <select
              value={receiver.role}
              onChange={(e) => {

                const updated = [...receivers];

                updated[index].role =
                  e.target.value;

                setReceivers(updated);

              }}
              className="bg-slate-800 border border-slate-700 rounded-xl p-3"
            >

              <option>Signer</option>
              <option>Validator</option>
              <option>Witness</option>

            </select>

            <button

              onClick={() => {

                if (receivers.length === 1)
                  return;

                const updated =
                  receivers.filter(
                    (_, i) => i !== index
                  );

                setReceivers(updated);

              }}

              className="bg-red-500 hover:bg-red-600 rounded-xl"

            >

              ✕

            </button>

          </div>

        ))}

        <button

          onClick={addReceiver}

          className="w-full mt-4 border border-cyan-500 text-cyan-400 rounded-xl p-3 hover:bg-cyan-500 hover:text-white transition"

        >

          + Add Receiver

        </button>

      </div>

      {/* SIGNING ORDER */}

      <div className="bg-slate-900 rounded-2xl p-6 mt-8">

        <label className="flex items-center gap-3 text-xl">

          <input
            type="checkbox"
            checked={signingOrder}
            onChange={() =>
              setSigningOrder(
                !signingOrder
              )
            }
            className="w-5 h-5"
          />

          Set order of recipients

        </label>

        <p className="text-gray-400 mt-3">

          A signer won't receive a request until the previous signer has completed the document.

        </p>

      </div>

      {/* EMAIL CUSTOMIZATION */}

      <div className="bg-slate-900 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-semibold mb-6">

          Customize Request Email

        </h2>

        <input
          placeholder="Email Subject"
          defaultValue="Your signature is required"
          className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 mb-4"
        />

        <textarea
          rows="6"
          defaultValue="Please sign the document that I'm sending."
          className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
        />

      </div>

      {/* DOCUMENT */}

      <div className="bg-slate-900 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-semibold mb-4">

          Current Document

        </h2>

        <p className="text-gray-300">

               {documentName}

        </p>
      </div>

      {/* ACTIONS */}

      <div className="flex justify-end gap-4 mt-10">

        <button
          className="border border-gray-500 px-6 py-3 rounded-xl"
        >
          Cancel
        </button>

        <button

  onClick={handleSendRequest}

  className="bg-cyan-500 px-6 py-3 rounded-xl hover:bg-cyan-600"

>

  Send Request

</button>
      </div>

    </div>

  );

}

export default InviteSigners;