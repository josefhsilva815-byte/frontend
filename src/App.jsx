import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";

import Dashboard from "./pages/Dashboard";
import CupboardOne from "./pages/CupboardOne";
import CupboardTwo from "./pages/CupboardTwo";
import Instructors from "./pages/Instructors";
import MaterialsUsed from "./pages/MaterialsUsed";

export default function App() {

  return (

    <div className="app">

      <Sidebar />

      <main className="main-content">

        <Navbar />

        <div className="container-fluid p-4">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/cupboard-one"
              element={<CupboardOne />}
            />

            <Route
              path="/cupboard-two"
              element={<CupboardTwo />}
            />

            <Route
              path="/instructors"
              element={<Instructors />}
            />

            <Route
              path="/materials-used"
              element={<MaterialsUsed />}
            />

          </Routes>

        </div>

      </main>

    </div>

  );

}