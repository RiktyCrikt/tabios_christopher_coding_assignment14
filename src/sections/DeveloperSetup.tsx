import { Card } from "react-component-library";

function DeveloperSetup() {
  return (
    <section id="setup" className="setup">
      <h2>Developer Setup</h2>

      <Card heading="Visual Studio Code">
        <p>Editor: Visual Studio Code</p>
        <p>Theme: Dark Modern</p>
        <p>Font: Consolas</p>
        <p>Font Size: 14px</p>

        <h4>Extensions</h4>
        <ul>
          <li>Prettier</li>
          <li>ESLint</li>
          <li>PHP Intelephense</li>
          <li>Docker</li>
        </ul>
      </Card>

      <Card heading="Terminal Setup">
        <p>Operating System: Windows</p>
        <p>Terminal: PowerShell</p>
        <p>Version Control: Git</p>
        <p>Package Managers: npm, Composer</p>
      </Card>

      <Card heading="Development Environment">
        <ul>
          <li>Node.js</li>
          <li>XAMPP</li>
          <li>Docker Desktop</li>
          <li>phpMyAdmin</li>
          <li>Chrome DevTools</li>
        </ul>
      </Card>

      <Card heading="Testing and Deployment">
        <ul>
          <li>Vitest</li>
          <li>Playwright</li>
          <li>Storybook</li>
          <li>GitHub Actions</li>
          <li>Docker</li>
        </ul>
      </Card>
    </section>
  );
}

export default DeveloperSetup;