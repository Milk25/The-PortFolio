import { NavLink } from "react-router-dom";
import "../navBar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My PortFolio</h2>
        <ul className="nav-links">
            <li><NavLink to="/" end>Main</NavLink></li>
            <li><NavLink to="/skills">Skills</NavLink></li>
            <li><NavLink to="/skills2">Skills2</NavLink></li> 
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
                 
        </ul>

    </nav>
  );
}

export default NavBar;


