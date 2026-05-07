import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Page from "./components/page";
import Contact from "./components/contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
