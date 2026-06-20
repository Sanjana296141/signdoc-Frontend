import Draggable from "react-draggable";

function SignatureCanvas({ onSave }) {
  return (
    <div className="relative border bg-white w-[600px] h-[800px]">

      {/* PDF PLACEHOLDER */}
      <p className="text-black p-4">PDF Preview Area</p>

      {/* DRAGGABLE SIGNATURE */}
      <Draggable>
        <div className="absolute bg-blue-500 text-white px-4 py-2 rounded cursor-move">
          SIGN HERE
        </div>
      </Draggable>

    </div>
  );
}

export default SignatureCanvas;