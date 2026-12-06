import { useState } from "react";
import "./Navbar.css";

const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Services", "#services"],
    ["Contact", "#contact"]
];

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="navbar" aria-label="Main navigation">
            <a className="nav-logo" href="#home" onClick={closeMenu} aria-label="Nikhil home">
                NIKHIL<span>.</span>
            </a>

            <button
                className="nav-menu-toggle"
                type="button"
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="primary-navigation"
                onClick={() => setIsMenuOpen((open) => !open)}
            >
                <span></span>
                <span></span>
            </button>

            <div
                className={`nav-links${isMenuOpen ? " is-open" : ""}`}
                id="primary-navigation"
            >
                {links.map(([label, href]) => (
                    <a key={href} href={href} onClick={closeMenu}>
                        {label}
                    </a>
                ))}
            </div>

            <a href="#contact" className="nav-button">
                Let's Talk <span aria-hidden="true">↗</span>
            </a>
        </nav>
    );
}

export default Navbar;