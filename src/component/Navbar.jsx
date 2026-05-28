export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">

      <div className="container">

        <a href="#" className="navbar-brand fw-bold">
          SewerFix
        </a>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">

          <ul className="navbar-nav ms-auto gap-3">

            <li className="nav-item">
              <a href="#services" className="nav-link">
                Services
              </a>
            </li>

            <li className="nav-item">
              <a href="#contact" className="nav-link">
                Contact
              </a>
            </li>

            <li className="nav-item">
              <button className="btn btn-warning rounded-pill">
                Book Now
              </button>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

