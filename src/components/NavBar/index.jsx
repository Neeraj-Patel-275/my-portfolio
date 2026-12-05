import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
function Navbar() {
    return(
        <>
        <nav className='navbar-container'>
        <h1>ArtOfNeeraj.com</h1>
            <ul className='navbar-menu'>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/Contact">Contact</Link></li>
                <li><Link to="/About">About</Link></li>
                <li><Link to="/Skills">Skills</Link></li>
                <li><Link to="/Qualification">Qualification</Link></li>
            </ul>
        </nav>
        </>
    )
}
export default Navbar;