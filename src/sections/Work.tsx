import { Card } from "react-component-library";

function Work() {
  return (
    <section id="work" className="work">
      <h2>My Work</h2>

      <Card heading="Boxing Database">
        <img src="/images/boxing.png" alt="Boxing Database" />

        <p>
          A database-driven website that allows users to browse
          and manage boxer profiles.
        </p>

        <p><strong>Technologies:</strong> PHP, SQL, HTML, CSS</p>

        <a href="PROJECT_LINK">View Project</a>
      </Card>

      <Card heading="Yu-Gi-Oh! Card Search">
        <img src="/images/yugioh.png" alt="Yu-Gi-Oh Card Search" />

        <p>
          A React application that retrieves and displays card
          information using an external API.
        </p>

        <p><strong>Technologies:</strong> React, JavaScript, REST API</p>

        <a href="https://3mpn5d.csb.app/">View Project</a>
      </Card>
    </section>
  );
}

export default Work;