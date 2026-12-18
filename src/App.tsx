import Navbar from "./sections/Navbar";
import About from "./sections/About";
import Work from "./sections/Work";
import Skills from "./sections/Skills";
import Resources from "./sections/Resources";
import DeveloperSetup from "./sections/DeveloperSetup";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />

      <main>
        <About />
        <Work />
        <Skills />
        <Resources />
        <DeveloperSetup />
      </main>
    </div>
  );
}

export default App;