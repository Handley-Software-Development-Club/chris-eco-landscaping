import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className={`navbar ${isOpen ? 'open' : ''}`}>
            <p className="business-name">Chris Eco Landscaping</p>

            <div className="hamburger" onClick={toggleMenu}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <a href="#home" draggable="false" onClick={() => setIsOpen(false)}>
                Home
            </a>
            <a href="#about" draggable="false" onClick={() => setIsOpen(false)}>
                About
            </a>
            <a
                href="#services"
                draggable="false"
                onClick={() => setIsOpen(false)}
            >
                Services
            </a>
            <a
                href="#projects"
                draggable="false"
                onClick={() => setIsOpen(false)}
            >
                Projects
            </a>
            <a
                href="#contact"
                draggable="false"
                onClick={() => setIsOpen(false)}
            >
                Contact
            </a>
        </nav>
    );
}
