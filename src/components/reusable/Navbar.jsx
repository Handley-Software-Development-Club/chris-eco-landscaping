import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <p className="business-name">RTA Landscapign</p>
            <a href="#home" draggable="false">
                Home
            </a>
            <a href="#about" draggable="false">
                About
            </a>
            <a href="#services" draggable="false">
                Services
            </a>
            <a href="#projects" draggable="false">
                Projects
            </a>
            <a href="#contact" draggable="false">
                Contact
            </a>
        </nav>
    );
}
