import { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";
import { FaUsers, FaMoneyBillWave, FaBuilding } from "react-icons/fa";

function Dashboard() {
    const [stats, setStats] = useState({ totalCount: 0, totalPayroll: 0, deptsCount: 0 });

    useEffect(() => {
        EmployeeService.getAllEmployees().then((res) => {
            const data = res.data;
            const departments = new Set(data.map(emp => emp.department));
            const payroll = data.reduce((acc, emp) => {
                return acc + (emp.basicSalary + emp.hra + emp.bonus - emp.deductions);
            }, 0);

            setStats({
                totalCount: data.length,
                totalPayroll: payroll,
                deptsCount: departments.size
            });
        }).catch(err => console.error("Could not fetch metrics", err));
    }, []);

    return (
        <div>
            <h2 className="mb-4 fw-bold">Welcome back!</h2>
            <div className="row g-4 mb-4">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-4 d-flex flex-row align-items-center justify-content-between">
                        <div>
                            <p className="text-muted mb-1 text-uppercase fw-semibold small">Active Staff</p>
                            <h3 className="mb-0 fw-bold">{stats.totalCount}</h3>
                        </div>
                        <div className="bg-primary-subtle text-primary p-3 rounded-circle fs-3 d-flex align-items-center justify-content-center" style={{ width: "60px", height: "60px" }}>
                            <FaUsers />
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-4 d-flex flex-row align-items-center justify-content-between">
                        <div>
                            <p className="text-muted mb-1 text-uppercase fw-semibold small">Total Payroll</p>
                            <h3 className="mb-0 fw-bold">₹{stats.totalPayroll.toLocaleString()}</h3>
                        </div>
                        <div className="bg-success-subtle text-success p-3 rounded-circle fs-3 d-flex align-items-center justify-content-center" style={{ width: "60px", height: "60px" }}>
                            <FaMoneyBillWave />
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-4 d-flex flex-row align-items-center justify-content-between">
                        <div>
                            <p className="text-muted mb-1 text-uppercase fw-semibold small">Departments</p>
                            <h3 className="mb-0 fw-bold">{stats.deptsCount}</h3>
                        </div>
                        <div className="bg-warning-subtle text-warning p-3 rounded-circle fs-3 d-flex align-items-center justify-content-center" style={{ width: "60px", height: "60px" }}>
                            <FaBuilding />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;