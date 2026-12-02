import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

const skills = [
  ["Languages", "C/C++, JavaScript, TypeScript, SQL, Bash, Python, Verilog, MIPS"],
  ["Software Engineering", "React, Node.js, Express, PostgreSQL, object-oriented design, database management"],
  ["Systems & Networks", "Systems programming, socket programming, operating systems, Pthreads, shared memory, synchronization"],
  ["Compilers & Architecture", "Flex, Bison, intermediate code, symbol tables, RTL, processor design"],
  ["Tools", "Linux, Git, Docker, C++ STL, Puppeteer"],
  ["Foundations", "Data structures, algorithms, computer networks, computer organization and architecture"],
];

export default function TechnicalSkill() {
  return (
    <Container className="mt-5">
      <Link className="btn btn-primary me-3" to="/technicalskill">Technical Skills</Link>
      <Link className="btn btn-primary" to="/toolkit">Toolkit</Link>
      <h1 className="mt-4">Software &amp; Systems Skills</h1>
      <Row className="g-4 mt-3" style={{ textAlign: "left" }}>
        {skills.map(([title, description]) => (
          <Col md={6} key={title}>
            <h3 className="purple">{title}</h3>
            <p>{description}</p>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
