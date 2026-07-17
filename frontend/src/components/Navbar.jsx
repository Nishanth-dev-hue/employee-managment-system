function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4 py-3">
            <div className="container-fluid p-0">
                <span className="navbar-brand mb-0 h1 fs-5 text-secondary">Dashboard Admin Overview</span>
                <div className="d-flex align-items-center">
                    <div className="text-end me-3">
                        <p className="mb-0 fw-semibold text-dark small">Admin User</p>
                        <p className="mb-0 text-muted" style={{ fontSize: "11px" }}>Manager Access</p>
                    </div>
                    <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
                        className="rounded-circle border"
                        alt="Profile"
                        style={{ width: "40px", height: "40px", objectFit: "cover" }}
                    />
                </div>
            </div>
        </nav>
    );
}

export default Navbar;