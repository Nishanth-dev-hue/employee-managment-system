import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import { FaSearch, FaTrash, FaEdit } from "react-icons/fa";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDept, setSelectedDept] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = () => {
        EmployeeService.getAllEmployees()
            .then(res => setEmployees(res.data))
            .catch(err => console.error(err));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            EmployeeService.deleteEmployee(id).then(() => loadEmployees());
        }
    };

    const uniqueDepartments = [...new Set(employees.map(emp => emp.department))];

    const filteredEmployees = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = selectedDept === "" || emp.department === selectedDept;
        return matchesSearch && matchesDept;
    });

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold m-0">Employees Directory</h2>
                <Link to="/add" className="btn btn-primary px-4 py-2">Add Employee</Link>
            </div>

            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <div className="input-group">
                                <span className="input-group-text bg-white border-end-0 text-muted"><FaSearch /></span>
                                <input
                                    type="text"
                                    className="form-control border-start-0"
                                    placeholder="Search by name or email..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <select
                                className="form-select"
                                value={selectedDept}
                                onChange={(e) => setSelectedDept(e.target.value)}
                            >
                                <option value="">All Departments</option>
                                {uniqueDepartments.map((dept, idx) => (
                                    <option key={idx} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light text-uppercase fs-7 text-secondary">
                        <tr>
                            <th className="px-4 py-3">ID</th>
                            <th className="py-3">Name</th>
                            <th className="py-3">Department</th>
                            <th className="py-3">Designation</th>
                            <th className="py-3">Email</th>
                            <th className="py-3">Net Salary</th>
                            <th className="px-4 py-3 text-end">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredEmployees.length > 0 ? (
                            filteredEmployees.map((emp) => (
                                <tr key={emp.id}>
                                    <td className="px-4 py-3 fw-semibold text-secondary">#{emp.id}</td>
                                    <td className="py-3 fw-semibold">{emp.name}</td>
                                    <td className="py-3"><span className="badge bg-light text-dark px-2.5 py-2">{emp.department}</span></td>
                                    <td className="py-3 text-muted">{emp.designation}</td>
                                    <td className="py-3 text-muted">{emp.email}</td>
                                    <td className="py-3 fw-semibold text-success">
                                        ₹{(emp.basicSalary + emp.hra + emp.bonus - emp.deductions).toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3 text-end">
                                        <Link to={`/edit/${emp.id}`} className="btn btn-outline-secondary btn-sm me-2">
                                            <FaEdit />
                                        </Link>
                                        <button onClick={() => handleDelete(emp.id)} className="btn btn-outline-danger btn-sm">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="text-center py-5 text-muted">No employees found.</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default EmployeeList;