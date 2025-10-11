import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Experience } from "./components/Experience";
import { Certificates } from "./components/Certificates";


function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <Projects />
      <Experience/>
      <Certificates/>
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
