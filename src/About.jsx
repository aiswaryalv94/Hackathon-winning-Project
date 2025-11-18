import { Container, Row, Col, Card } from "react-bootstrap";
import aboutImg from "./assets/VR-background-edited.jpg";

const AboutPage = () => {
  return (
    <div className="about-page text-white py-5">
      <Container>
        {/* Hero Section */}
        <Row className="align-items-center mb-5">
          <Col md={6} className="mb-4 mb-md-0">
            <h1 className="fw-bold text-gradient mb-3">About VR Learn</h1>
            <p className="lead">
              VR Learn is an immersive, gamified learning platform designed to
              make education engaging, inclusive, and future-ready.
            </p>
            <p>
              By blending virtual reality and interactive technology, we empower
              students—especially in underserved regions—to explore, practice,
              and master real-world skills in a safe, hands-on virtual
              environment. Our mission is to bridge the gap between traditional
              learning and the digital future through fun, exploration, and
              collaboration.
            </p>
          </Col>
          <Col md={6} className="text-center">
            <img
              src={aboutImg}
              alt="VR Learning Experience"
              className="img-fluid rounded-4 shadow-lg"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {/* Mission, Vision, Values Section */}
        <Row className="g-4 text-dark">
          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4">
              <Card.Body>
                <h4 className="fw-bold text-gradient mb-3">🎯 Our Mission</h4>
                <p>
                  To make learning accessible, engaging, and empowering through
                  immersive virtual experiences that encourage creativity and
                  confidence in every learner.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4">
              <Card.Body>
                <h4 className="fw-bold text-gradient mb-3">🌍 Our Vision</h4>
                <p>
                  To become a global leader in VR-based education, helping every
                  child—regardless of background—learn with curiosity and joy.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4">
              <Card.Body>
                <h4 className="fw-bold text-gradient mb-3">💡 Our Values</h4>
                <p>
                  Innovation, inclusivity, and integrity guide every experience
                  we build. We believe in learning that inspires, connects, and
                  transforms.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutPage;
