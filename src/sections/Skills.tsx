import { Card } from "react-component-library";

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <p>
        Throughout my web development program, I have gained
        experience in front-end development, back-end development,
        databases, and deployment.
      </p>

      <Card heading="Languages and Frameworks">
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>PHP</li>
          <li>SQL</li>
          <li>React</li>
        </ul>
      </Card>

      <Card heading="Development Tools">
        <ul>
          <li>Visual Studio Code</li>
          <li>Git</li>
          <li>GitHub</li>
          <li>Docker</li>
          <li>Storybook</li>
          <li>XAMPP</li>
          <li>phpMyAdmin</li>
          <li>GitHub Actions</li>
        </ul>
      </Card>
    </section>
  );
}

export default Skills;