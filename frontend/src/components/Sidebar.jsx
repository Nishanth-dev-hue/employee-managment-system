import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaUserPlus } from "react-icons/fa";

function Sidebar() {
    const location = useLocation();

    const isActive = (path) =>
        location.pathname === path ? "bg-primary text-white" : "text-dark";

    return (
        <div className="bg-white border-end vh-100 p-3 position-sticky top-0" style={{ width: "260px" }}>
            <div className="d-flex align-items-center mb-4 px-2">
                <span className="fs-4 fw-bold text-primary">EMS Portal</span>
            </div>

            <ul className="nav flex-column gap-2">
                <li className="nav-item">
                    <Link className={`nav-link rounded px-3 py-2.5 d-flex align-items-center ${isActive("/")}`} to="/">
                        <FaTachometerAlt className="me-3" /> Dashboard
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link rounded px-3 py-2.5 d-flex align-items-center ${isActive("/employees")}`} to="/employees">
                        <FaUsers className="me-3" /> Employees List
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link rounded px-3 py-2.5 d-flex align-items-center ${isActive("/add")}`} to="/add">
                        <FaUserPlus className="me-3" /> Add Employee
                    </Link>
                </li>
            </ul>
        </div>
    );
}

export default Sidebar;