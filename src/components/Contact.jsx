import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../assets/img/contact-img.svg";
import "animate.css";
import TrackVisibility from "react-on-screen";

import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const Contact = () => {
  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center mb-5">
          <Col>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <h2>About Me</h2>
                  <h3>
                    Hello! I'm Ahmed Mahmoud, a passionate developer with
                    expertise in building modern, responsive web applications
                    and mobile applications. I enjoy solving challenging
                    problems and creating intuitive designs. Feel free to reach
                    out if you have any questions or opportunities to
                    collaborate!
                  </h3>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>

        <Row className="align-items-center">
          <Col size={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => (
                <img
                  className={
                    isVisible ? "animate__animated animate__zoomIn" : ""
                  }
                  src={contactImg}
                  alt="Contact Us"
                />
              )}
            </TrackVisibility>
          </Col>

          <Col size={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <h2>Get In Touch</h2>

                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=ahmedmahmoudsalam12@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="contact-gmail-btn">
                      Contact me on Gmail
                    </button>
                  </a>

                  <h2>My CV</h2>
                  <a
                    href="https://drive.google.com/file/d/1oBNWbSbg1IcsWhBYQC-75YwA9UvR4RMa/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="contact-gmail-btn">Click Here</button>
                  </a>

                  <div className="social-icon mt-4">
                    <a
                      href="https://www.linkedin.com/in/ahmed-mahmoud-07625b306?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={navIcon1} alt="LinkedIn" />
                    </a>

                    <a
                      href="https://github.com/ahmedpopa1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
                        alt="GitHub"
                        className="github-icon"
                      />
                    </a>

                    <a
                      href="https://www.facebook.com/ahmed.popa.142?mibextid=ZbWKwL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={navIcon2} alt="Facebook" />
                    </a>

                    <a
                      href="https://www.instagram.com/ahmedpopa_/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={navIcon3} alt="Instagram" />
                    </a>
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
