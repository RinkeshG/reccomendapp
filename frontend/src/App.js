import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WaitlistPage from "./components/WaitlistPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WaitlistPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;