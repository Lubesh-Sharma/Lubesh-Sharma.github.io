import React from "react";
import { Container } from "react-bootstrap";

export default function Experience() {
  return (
    <Container className="mt-5" style={{ textAlign: "left" }}>
      <h2 className="purple">Experience</h2>
      <article className="mt-4">
        <h3>Software Engineer Intern · Atlassian</h3>
        <p>Bangalore · May–July 2026</p>
        <h4>Native Bitbucket–Slack Integration</h4>
        <ul>
          <li>Migrated Slack settings from deprecated iframes to a native React and TypeScript UI with custom backend routing and endpoints.</li>
          <li>Added dark mode, internationalization, and mobile responsiveness, with rollout controlled through feature flags.</li>
        </ul>
        <h4>Context Migration Tool · Self-initiative project</h4>
        <p>Built a parser to transfer conversation context across Cursor, Rovo, and Claude through an intermediate format. Integrated Qwen to compress prompts and responses, reducing context size and token usage by approximately 30%.</p>
      </article>
      <article className="mt-4">
        <h3>Autonomous Ground Vehicle Research Group</h3>
        <p>IIT Kharagpur · August 2023–April 2025</p>
        <p>Integrated Dijkstra and RRT path planning in ROS simulators for F1-TENTH vehicles, implemented Automatic Emergency Braking and Pure Pursuit control, and designed a robot chassis in SolidWorks.</p>
      </article>
    </Container>
  );
}
