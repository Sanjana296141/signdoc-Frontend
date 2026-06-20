import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateSignature() {

  const navigate = useNavigate();

  const [signatureName, setSignatureName] =
    useState("");

  const [initials, setInitials] =
    useState("");

  const [selectedColor, setSelectedColor] =
    useState("#2563eb");

  const [selectedFont, setSelectedFont] =
    useState("cursive");

  const applySignature = () => {

    if (!signatureName.trim()) {
      alert("Please enter signature name");
      return;
    }

    const signatureData = {
      name: signatureName,
      initials: initials,
      color: selectedColor,
      font: selectedFont
    };

    localStorage.setItem(
      "selectedSignature",
      JSON.stringify(signatureData)
    );

    navigate("/pdf-editor");
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Create Signature
      </h1>

      <div className="max-w-3xl mx-auto">

        {/* Full Name */}

        <input
          type="text"
          placeholder="Enter Full Signature"
          value={signatureName}
          onChange={(e) =>
            setSignatureName(e.target.value)
          }
          className="w-full p-3 rounded-lg text-black mb-4"
        />

        {/* Initials */}

        <input
          type="text"
          placeholder="Enter Initials"
          value={initials}
          onChange={(e) =>
            setInitials(e.target.value)
          }
          className="w-full p-3 rounded-lg text-black mb-6"
        />

        {/* Color Picker */}

        <h3 className="mb-3 font-semibold">
          Choose Color
        </h3>

        <div className="flex gap-3 mb-8">

          <button
            type="button"
            className="w-10 h-10 rounded-full bg-black border-2"
            onClick={() =>
              setSelectedColor("#000000")
            }
          />

          <button
            type="button"
            className="w-10 h-10 rounded-full bg-blue-500"
            onClick={() =>
              setSelectedColor("#2563eb")
            }
          />

          <button
            type="button"
            className="w-10 h-10 rounded-full bg-red-500"
            onClick={() =>
              setSelectedColor("#ef4444")
            }
          />

          <button
            type="button"
            className="w-10 h-10 rounded-full bg-green-500"
            onClick={() =>
              setSelectedColor("#22c55e")
            }
          />

        </div>

        {/* Font Selection */}

        <h3 className="mb-4 font-semibold">
          Choose Font
        </h3>

        <div className="space-y-4">

          <div
            onClick={() =>
              setSelectedFont("'Brush Script MT', cursive")
            }
            className={`bg-white p-4 rounded-lg cursor-pointer border-4 ${
              selectedFont === "cursive"
                ? "border-blue-500"
                : "border-transparent"
            }`}
            style={{
              color: selectedColor,
              fontFamily: "'Brush Script MT', cursive"
            }}
          >
            <span className="text-5xl">
              {signatureName || "Signature"}
            </span>
          </div>

          <div
            onClick={() =>
              setSelectedFont("'Times New Roman', serif")
            }
            className={`bg-white p-4 rounded-lg cursor-pointer border-4 ${
              selectedFont === "serif"
                ? "border-blue-500"
                : "border-transparent"
            }`}
            style={{
              color: selectedColor,
              fontFamily: "'Times New Roman', serif"
            }}
          >
            <span className="text-5xl">
              {signatureName || "Signature"}
            </span>
          </div>

          <div
            onClick={() =>
              setSelectedFont("'Courier New', monospace")
            }
            className={`bg-white p-4 rounded-lg cursor-pointer border-4 ${
              selectedFont === "monospace"
                ? "border-blue-500"
                : "border-transparent"
            }`}
            style={{
              color: selectedColor,
              fontFamily: "'Courier New', monospace"
            }}
          >
            <span className="text-5xl">
              {signatureName || "Signature"}
            </span>
          </div>

        </div>

        {/* Apply Button */}

        <button
          onClick={applySignature}
          className="mt-8 bg-green-500 hover:bg-green-600 px-8 py-3 rounded-xl"
        >
          Apply Signature
        </button>

      </div>

    </div>
  );
}

export default CreateSignature;