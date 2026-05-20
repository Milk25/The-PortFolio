import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Main from "./components/Main";
import About from "./components/About";
import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Skills2 from "./components/Skills2";
import "./App.css";
import "./about.css"
import "./main.css"
import "./skills2.css"
import "./skills.css"
// import image from '../img/image.png';

function App() {
  return (
    <Router>
      <NavBar />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills2" element={<Skills2 />} />
      </Routes>
    </Router>
  );
}

export default App;
