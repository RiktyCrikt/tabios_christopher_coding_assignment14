import { Card } from "react-component-library";

function Resources() {
  return (
    <section id="resources" className="resources">
      <h2>Resources</h2>

      <Card heading="MDN Web Docs">
        <img src="/images/mdn.png" alt="MDN logo" />

        <p>
          A useful resource for learning HTML, CSS, and JavaScript.
        </p>

        <a href="https://developer.mozilla.org/">
          Visit Website
        </a>
      </Card>

      <Card heading="React Documentation">
        <img src="/images/react-logo.png" alt="React logo" />

        <p>
          Official documentation for learning React, components,
          hooks, and state management.
        </p>

        <a href="https://react.dev/">
          Visit Website
        </a>
      </Card>

      <Card heading="Test Automation University">
        <img src="/images/tau.png" alt="TAU logo" />

        <p>
          A resource that explains testing in software developement, and 
          how to automate tests. Also has a great section that explains Docker. 
        </p>

        <a href="htthttps://testautomationu.applitools.com/">
          Visit Website
        </a>
      </Card>

            <Card heading="LinkedIn Learning">
        <img src="/images/LinkedIn_Learning_logo.png" alt="LinkedIn Learning logo" />

        <p>
          A great resource for all things in developement, from DevOps, HTML, CSS, Communications, 
          Gathering Business requirements. I have personally used many of these courses. 
        </p>

        <a href="https://www.linkedin.com/learning/?u=75841506">
          Visit Website
        </a>
      </Card>
    </section>
  );
}

export default Resources;