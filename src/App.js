import React from "react";
import './App.css'
import Navbar from "./components/NavBar/index.jsx";
import Home from "./page/Home/index.jsx"
import About from "./page/About/index.jsx";
import Qualification from "./page/Qulification/index.jsx";
import Skills from "./page/Skills/index.jsx";
import Knowledge from "./page/Skills/Konwledge/index.jsx";
import Projects from "./page/Skills/projects/index.jsx";
import Contact from "./page/Contact/index.jsx";
import {
  BrowserRouter as Router,
  Route,
  Routes,
} from 'react-router-dom';
import Footer from "./components/Footer/index.jsx";

function App() {
  return(
    <div>
    <Router>
      <Navbar />
      <Routes>
        <Route exact path='/' element={<Home />} />
        <Route exact path='/About' element={<About />} />
        <Route exact path='/Contact' element={<Contact />} />
        <Route exact path='/Qualification' element={<Qualification />} />
        <Route exact path="/Skills" element={<Skills />} />
        <Route exact path="/Knowledge" element={<Knowledge />} />
        <Route exact path="/Projects" element={<Projects />} />
      </Routes>
      <Footer/>
    </Router>
    </div>
  )
}
export default App