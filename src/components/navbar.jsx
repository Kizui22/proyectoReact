export const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-dark">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarButtonsExample"
            aria-expanded="false"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <a className="navbar-brand" href="#">
            <img
              src="https://static.vecteezy.com/system/resources/previews/019/766/241/non_2x/adidas-logo-adidas-icon-transparent-free-png.png"
              width="50"
              alt="Logo"
            />
          </a>
          <div className="collapse navbar-collapse" id="navbarButtonsExample">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link text-white fs-4" aria-current="page" href="#">
                  Kizui
                </a>
              </li>
            </ul>

            <div className="d-flex align-items-center ms-auto">
              <ul className="navbar-nav d-flex flex-row">
                <li className="nav-item me-3 me-lg-0">
                  <a className="nav-link position-relative" href="#">
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-danger">
                      0
                    </span>
                    <i className="bi bi-cart text-warning"></i>
                  </a>
                </li>
                <li className="nav-item me-3 me-lg-0">
                  <a className="nav-link" href="#">
                    <i className="bi bi-star text-warning"></i>
                  </a>
                </li>
              </ul>
              <div id="action-nav"></div>
              <a className="btn btn-subtle px-3" href="https://github.com/mdbootstrap/mdb-ui-kit" role="button">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="hero"></section>
      
    </>
  );
};
