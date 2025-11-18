import { Container, Row, Col, Button } from "react-bootstrap";
import imgHome from "./assets/VR-background-edited.jpg";
const HomePage = () => {
  return (
    <>
      {/* <div className="d-flex flex-row align-items-center justify-content-between text-center text-white py-5">
        <div className="mb-4">
          <p>
            VR Learn is an immersive gamified learning platform that blends
            virtual reality with interactive technology to enhance digital and
            traditional literacy. Designed especially for girls in remote and
            underserved regions, it transforms education into engaging, hands-on
            experiences where learners can explore, collaborate, and practice
            skills in a safe virtual environment. By making learning accessible,
            interactive, and empowering, VR Learn bridges the gap between
            technology and inclusive education.
          </p>
        </div>
        <div>
          <h1>Welcome to VR Learn</h1>
          <p>Your gateway to immersive virtual reality education.</p>
        </div>
      </div> */}
      <div className="home-page text-white py-5 d-flex align-items-center">
        <Container>
          <Row className="align-items-center">
            {/* Left Side - Text Section */}
            <Col md={6} className="mb-4 mb-md-0">
              <h1 className="fw-bold mb-3 text-gradient">
                Welcome to VR Learn
              </h1>
              <p className="lead">
                VR Learn is an immersive gamified learning platform that blends
                virtual reality with interactive technology to enhance digital
                and traditional literacy.
              </p>
              <p>
                Designed especially for girls in remote and underserved regions,
                it transforms education into engaging, hands-on experiences
                where learners can explore, collaborate, and practice skills in
                a safe virtual environment.
              </p>
              <p className="fw-semibold">
                By making learning accessible, interactive, and empowering, VR
                Learn bridges the gap between technology and inclusive
                education.
              </p>

              <Button variant="primary" className="gradient-btn mt-3">
                Get Started
              </Button>
            </Col>

            {/* Right Side - Image Section */}
            <Col md={6} className="text-center">
              <img
                src={imgHome}
                alt="VR Learn"
                className="img-fluid rounded-4 shadow-lg"
                style={{ maxHeight: "600px", objectFit: "cover" }}
              />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomePage;
