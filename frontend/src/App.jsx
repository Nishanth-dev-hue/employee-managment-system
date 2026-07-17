import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";

function App() {
  return (
      <Router>
        <div className="d-flex bg-light min-vh-100">
          {/* 1. Left Hand Sidebar Navigation Menu */}
          <Sidebar />

          {/* 2. Main Body Wrapper (Topnav + Screen contents) */}
          <div className="flex-grow-1 d-flex flex-column">
            <Navbar />
            <main className="p-4 flex-grow-1">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/employees" element={<EmployeeList />} />
                <Route path="/add" element={<AddEmployee />} />
                <Route path="/edit/:id" element={<AddEmployee />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
  );
}

export default App;