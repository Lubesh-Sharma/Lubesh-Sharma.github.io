import React from "react";
import {
  SiLeetcode,
  SiCodechef,
  SiCodeforces,
} from "react-icons/si";
import { Container, Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import atcoder from "../../../images/atcoder.png";

export default function Ranking() {
  return (
    <div className="mt-4">
      <h1>Competitive Programming</h1>
      <p>Codeforces Expert · Peak rating 1772 | LeetCode Knight · Peak rating 1998 (CV snapshot)</p>
      <Container className="mt-5">
        <Row className="g-5">
          <Col md={3}>
            <a
              href="https://leetcode.com/u/Lubesh/"
              target="_blank"
              rel="noreferrer"
              className="icon-colour  home-social-icons"
            >
              <SiLeetcode />
            </a>
          </Col>
          <Col md={3}>
            <a
              href="https://www.codechef.com/users/lubesh"
              target="_blank"
              rel="noreferrer"
              className="icon-colour  home-social-icons"
            >
              <SiCodechef />
            </a>
          </Col>
          <Col md={3}>
            <a
              href="https://codeforces.com/profile/Lubesh"
              target="_blank"
              rel="noreferrer"
              className="icon-colour  home-social-icons"
            >
              <SiCodeforces />
            </a>
          </Col>
          <Col md={3}>
            <a
              href="https://atcoder.jp/users/Lubesh"
              target="_blank"
              rel="noreferrer"
              className="icon-colour home-social-icons"
            >
              <img
                src={atcoder}
                alt="AtCoder"
                style={{
                  width: "85%",
                  height: "85%"
                }}
              />
            </a>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
