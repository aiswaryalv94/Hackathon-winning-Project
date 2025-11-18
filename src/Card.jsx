import { Card, Button, Row, Col, Container } from "react-bootstrap";
import science from "./assets/science.jpg";
import math from "./assets/math.jpg";
import english from "./assets/English.jpeg";

function CourseCards() {
  const courses = [
    {
      id: 1,
      title: "English",
      text: "A fun VR world where little children learn simple English words by playing and exploring.",
      img: english,
    },
    {
      id: 2,
      title: "Mathematics",
      text: "Master Python, Machine Learning, and AI fundamentals.",
      img: math,
    },
    {
      id: 3,
      title: "Science",
      text: "Design beautiful and user-friendly interfaces using Figma.",
      img: science,
    },
  ];

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 fw-bold text-gradient">Our Courses</h2>
      <Row xs={1} md={3} className="g-4">
        {courses.map((course) => (
          <Col key={course.id}>
            <Card className="custom-card h-100 shadow-lg">
              <Card.Img
                variant="top"
                src={course.img}
                alt={course.title}
                className="card-img-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">{course.title}</Card.Title>
                <Card.Text>{course.text}</Card.Text>
                <Button variant="primary" className="gradient-btn">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CourseCards;
