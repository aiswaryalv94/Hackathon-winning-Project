import Logo from "./assets/logo.png";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const NavBar = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* <div className="navbar background-gradient py-3 px-4 d-flex align-items-center justify-content-between">
      
        <div className="d-flex align-items-center">
          <img
            src={Logo}
            alt="Logo"
            className="nav-logo me-3"
            style={{ width: "60px", height: "60px", borderRadius: "8px" }}
          />
          <h2 className="text-white fw-bold mb-0">VR Learn</h2>
        </div>

     
        <nav className="b">
          <ul className="d-flex list-unstyled mb-0">
            <li className="nav-item me-4 text-white">Home</li>
            <li className="nav-item me-4 text-white">Courses</li>
            <li className="nav-item me-4 text-white">About</li>
            <li className="nav-item text-white">Contact</li>
          </ul>
        </nav>
      </div> */}
      {/* <nav class="navbar navbar-expand-lg background-gradient shadow-lg px-4 py-3">
        <div class="container-fluid">
          <a
            class="navbar-brand d-flex align-items-center text-white fw-bold"
            href="#"
          >
            <img
              src="./assets/logo.png"
              alt="Logo"
              class="me-2"
              style="width: 40px; height: 40px; border-radius: 8px;"
            />
            MyBrand
          </a>

          <button
            class="navbar-toggler bg-light"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div
            class="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul class="navbar-nav">
              <li class="nav-item me-3">
                <a class="nav-link text-white fw-semibold" href="#">
                  Home
                </a>
              </li>
              <li class="nav-item me-3">
                <a class="nav-link text-white fw-semibold" href="#">
                  Courses
                </a>
              </li>
              <li class="nav-item me-3">
                <a class="nav-link text-white fw-semibold" href="#">
                  About
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link text-white fw-semibold" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav> */}
      <Navbar
        expand="lg"
        className="background-gradient shadow-lg py-3"
        sticky="top"
      >
        <Container>
          {/* Brand / Logo */}
          <Navbar.Brand
            href="#"
            className="d-flex align-items-center text-white fw-bold"
          >
            <img
              src={Logo}
              alt="Logo"
              width="60"
              height="60"
              className="me-2 rounded-3"
            />
            VR Learn
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className="bg-light"
          />

          <Navbar.Collapse
            id="basic-navbar-nav"
            className="justify-content-end"
          >
            <Nav>
              <Nav.Link href="/" className="text-white fw-semibold me-3">
                Home
              </Nav.Link>
              <Nav.Link href="/courses" className="text-white fw-semibold me-3">
                Courses
              </Nav.Link>
              <Nav.Link href="/about" className="text-white fw-semibold me-3">
                About
              </Nav.Link>
              <Nav.Link href="/contact" className="text-white fw-semibold">
                Contact
              </Nav.Link>
              <Button
                variant="outline-light"
                className="ms-3 me-3"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                variant="outline-light"
                className="ms-3 me-3"
                onClick={() => navigate("/register")}
              >
                Sign Up
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default NavBar;
