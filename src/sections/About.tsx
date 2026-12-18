import { Button } from "react-component-library";

function About() {
  return (
    <section id="about" className="about">
      <p className="subtitle">Hello, my name is</p>

      <h1>Christopher Tabios</h1>

      <h2>Web Development Student</h2>

      <p className="about-description">
        I am an aspiring full-stack developer based in Winnipeg,
        Manitoba. I enjoy building web applications, learning new
        technologies, and improving my development skills.
        This portfolio showcases the projects and skills I have
        developed throughout my program.
      </p>

      <Button
        label="View My Work"
        onClick={() =>
          document.getElementById("work")?.scrollIntoView({
            behavior: "smooth"
          })
        }
      />
    </section>
  );
}

export default About;