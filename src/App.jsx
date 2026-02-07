import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../Navbar";
import "./App.css";
import Dashboard from "./Dashboard";
import Users from "../user";
import Settings from "./Settings";
export default function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <div className="main">
          <Navbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
