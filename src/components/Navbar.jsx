function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          React Learning Hub
        </a>

        <div className="navbar-nav ms-auto">
          <a className="nav-link" href="#home">
            Home
          </a>
          <a className="nav-link" href="#learners">
            Learners
          </a>
          <a className="nav-link" href="#topics">
            Topics
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;