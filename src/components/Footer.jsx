import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">
                    NIKHIL<span>.</span>
                </div>

                <p>Building digital experiences, one project at a time.</p>

                <div className="footer-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Nikhil. All rights reserved.</p>
                <a href="#home">Back to top ↑</a>
            </div>
        </footer>
    );
}

export default Footer;