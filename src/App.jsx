import React from "react";
import "./App.css";
import Table from "./Table";
import Create from "./create";  
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Table />} />
      <Route path="/create" element={<Create />} />
      <Route path="/edit/:id" element={<Create />} />
    </Routes>
  );
}

export default App;
