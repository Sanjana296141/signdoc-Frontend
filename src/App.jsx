import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadPDF from "./pages/UploadPDF";
import GenerateLink from "./pages/GenerateLink";
import MyDocuments from "./pages/MyDocuments";
import ViewPDF from "./pages/ViewPDF";
import CreateSignature from "./pages/CreateSignature";
import PDFEditor from "./pages/PDFEditor";
import InviteSigners from "./pages/InviteSigners";
import SignedDocuments from "./pages/SignedDocuments";



function App() {

  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={
        darkMode
          ? "bg-slate-950 text-white min-h-screen"
          : "bg-gray-100 text-black min-h-screen"
      }
    >
      <BrowserRouter>

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/upload"
            element={<UploadPDF />}
          />

          <Route
            path="/generate-link"
            element={<GenerateLink />}
          />

          <Route
            path="/documents"
            element={<MyDocuments />}
          />

          <Route
            path="/view/:id"
            element={<ViewPDF />}
          />

          <Route
  path="/create-signature"
  element={<CreateSignature />}
/>

        <Route
  path="/pdf-editor"
  element={<PDFEditor />}
/>

     <Route
  path="/invite-signers"
  element={<InviteSigners />}
/>

<Route

  path="/signed-documents"

  element={
    <SignedDocuments />
  }

/>


        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;