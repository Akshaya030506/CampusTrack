
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import DSATracker from "./pages/DSATracker";
import StudyTracker from "./pages/StudyTracker";
import PlacementTracker from "./pages/PlacementTracker";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <div className="app-container">

        <Sidebar />

        <main className="main-section">

          <Navbar />

          <div className="page-content">
            <Routes>

              <Route path="/" element={<Dashboard />} />

              <Route path="/tasks" element={<Tasks />} />

              <Route path="/dsa" element={<DSATracker />} />

              <Route path="/study" element={<StudyTracker />} />

              <Route path="/placements" element={<PlacementTracker />} />

            </Routes>
          </div>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
