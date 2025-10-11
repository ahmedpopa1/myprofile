import { Container, Row, Col } from "react-bootstrap";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Experience = () => {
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
                  <h2>Experience</h2>
                  <div className="experience-item">
                    <h3>
                      Elevvo Pathway Web Intern{" "}
                      <span className="date">(Aug 2025 – Oct 2025)</span>
                    </h3>
                    <ul>
                      <li>
                        Contributed to developing and maintaining responsive web
                        interfaces using React and CSS.
                      </li>
                      <li>
                        Collaborated with senior developers to improve code
                        structure, enhance UI components, and ensure
                        accessibility compliance.
                      </li>
                      <li>
                        Participated in weekly sprint meetings, providing input
                        on design and feature implementation.
                      </li>
                      <li>
                        Gained hands-on experience in frontend development
                        workflows, version control with Git, and Agile
                        methodologies.
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
