import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

function AddEmployee() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [employee, setEmployee] = useState({
        name: "", department: "", email: "", designation: "",
        basicSalary: 0, hra: 0, bonus: 0, deductions: 0
    });

    useEffect(() => {
        if (id) {
            EmployeeService.getEmployeeById(id)
                .then(res => setEmployee(res.data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee({
            ...employee,
            [name]: name.includes("Salary") || name === "hra" || name === "bonus" || name === "deductions"
                ? parseFloat(value) || 0
                : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const apiCall = id
            ? EmployeeService.updateEmployee(id, employee)
            : EmployeeService.addEmployee(employee);

        apiCall.then(() => navigate("/employees"))
            .catch(err => alert("Operation failed: " + err.message));
    };

    return (
        <div className="card border-0 shadow-sm max-width-md mx-auto" style={{ maxWidth: "800px" }}>
            <div className="card-body p-5">
                <h3 className="fw-bold mb-4">{id ? "Edit Employee Information" : "Register New Employee"}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="row g-3 mb-4">
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-muted">Full Name</label>
                            <input required type="text" name="name" className="form-control" value={employee.name} onChange={handleChange} />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-muted">Email Address</label>
                            <input required type="email" name="email" className="form-control" value={employee.email} onChange={handleChange} />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-muted">Department</label>
                            <input required type="text" name="department" className="form-control" value={employee.department} onChange={handleChange} />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-muted">Designation</label>
                            <input required type="text" name="designation" className="form-control" value={employee.designation} onChange={handleChange} />
                        </div>
                    </div>

                    <h5 className="fw-bold mb-3 border-bottom pb-2 text-secondary">Salary Breakdown</h5>
                    <div className="row g-3 mb-4">
                        <div className="col-md-3">
                            <label className="form-label fw-semibold text-muted">Basic Salary</label>
                            <input type="number" name="basicSalary" className="form-control" value={employee.basicSalary} onChange={handleChange} />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label fw-semibold text-muted">HRA</label>
                            <input type="number" name="hra" className="form-control" value={employee.hra} onChange={handleChange} />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label fw-semibold text-muted">Bonus Pay</label>
                            <input type="number" name="bonus" className="form-control" value={employee.bonus} onChange={handleChange} />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label fw-semibold text-muted">Deductions</label>
                            <input type="number" name="deductions" className="form-control" value={employee.deductions} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="d-flex gap-2 justify-content-end">
                        <Link to="/employees" className="btn btn-light px-4">Cancel</Link>
                        <button type="submit" className="btn btn-primary px-4">Save Profile</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddEmployee;