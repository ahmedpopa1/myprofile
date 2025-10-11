import { Container, Row, Col } from "react-bootstrap";
import "animate.css";
import TrackVisibility from "react-on-screen";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export const Certificates = () => {
  const certificates = [
    {
      title: "Elevvo Pathway Web Development Internship Certificate",
      link: "https://drive.google.com/file/d/1rreojE0IBxnT5Qt56KDqNm4uQ0u7HzCY/view?usp=sharing",
    },
    {
      title: "MAHARA-TECH Course Completion Certificate in React JS",
      link: "https://drive.google.com/file/d/1318aDVCT0t_vl84JZ8YroFlgLKG27Myg/view?usp=sharing",
    },
    {
      title:
        "MAHARA-TECH Course Completion Certificate in UX Design Fundamentals",
      link: "https://drive.google.com/file/d/1uJMgi4P2qJR6LYGvSRn74NDy0mwyobvl/view?usp=sharing",
    },
    {
      title: "MAHARA-TECH Course Completion Certificate in Python Basics",
      link: "https://drive.google.com/file/d/1TJyYUNJk6juTxONeghIlHdjiDx-Cp-Ve/view?usp=sharing",
    },
  ];

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 3 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  return (
    <section className="experience" id="experience">
      <Container>
        <Row className="align-items-center">
          <Col>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <h2>Certificates</h2>
                  <Carousel
                    responsive={responsive}
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={2000}
                    className="certificate-slider"
                  >
                    {certificates.map((cert, index) => (
                      <div className="certificate-item" key={index}>
                        <h4>{cert.title}</h4>
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <button className="certificate-btn">
                            View Certificate
                          </button>
                        </a>
                      </div>
                    ))}
                  </Carousel>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
