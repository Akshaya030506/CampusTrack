
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app-container">

      <Sidebar />

      <main className="main-section">
        <Navbar />
        <Dashboard />
      </main>

    </div>
  );
}

export default App;
