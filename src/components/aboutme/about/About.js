import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const About = () => {
  return (
    <div>
      <Container>
        <Row className="mt-5">
          <Col md={5}>
            <lottie-player
              src="https://assets5.lottiefiles.com/packages/lf20_iv4dsx3q.json"
              background="transparent"
              speed="1"
              style={{ width: "100%", height: "90%" }}
              loop
              autoplay
            ></lottie-player>
          </Col>

          <Col md={7}>
            <p className="home-about-body">
              My name is <b className="purple">Lubesh Kumar Sharma </b>
              and I am a <b className="purple">Computer Science dual-degree student </b>
              at <b className="purple">IIT Kharagpur</b>.
              <br />
              <br />
              My focus is on &nbsp;
              <b className="purple">
                software engineering, systems programming, computer networks, and full-stack development.
              </b>
              <br />
              <br />
              I am proficient in various programming languages such as &nbsp;
              <b className="purple">
                C/C++, JavaScript, TypeScript, SQL, Bash, Python, and Verilog
              </b>
              <br />
              <br />
              I also have experience working with frameworks and libraries such as &nbsp;
              <b className="purple">
                React, Node.js, Express, PostgreSQL, Docker, Git, and Linux
              </b>
              <br />
              <br />
              In my free time, I enjoy learning new technologies and &nbsp;
              <b className="purple">building reliable backend services, transport protocols, compilers, and processor designs.</b>
              <br />
              <br />
              I interned as a <b className="purple">Software Engineer at Atlassian</b> in Bangalore
              from May to July 2026, working on native Bitbucket–Slack integration.
              <br /><br />
              I am pursuing a B.Tech. (Hons.) and M.Tech. in Computer Science and Engineering,
              graduating in 2027, with a CGPA of 8.88/10.
              <br /><br />
              Reach me at: <a href="mailto:lubeshkumarsharma@gmail.com" className="purple"><b>lubeshkumarsharma@gmail.com</b></a>

            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
