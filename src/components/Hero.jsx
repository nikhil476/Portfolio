import "./Hero.css";

function Hero() {

    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <p className="hero-tag">
                    HELLO, I'M NIKHIL 👋
                </p>

                <h1>
                    Building Digital
                    <span> Experiences.</span>
                </h1>

                <p className="hero-description">
                    I'm a Full-Stack Web Developer focused on building
                    clean, responsive and functional web applications.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="primary-btn">
                        View My Work ↗
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Let's Talk
                    </a>
                </div>
            </div>

            <div className="hero-card">
                <div className="card-top">
                    <span className="status-dot"></span>
                    Available for freelance work
                </div>

                <div className="card-main">
                    <p className="card-label">MY FOCUS</p>
                    <h2>Full-Stack<br />Development</h2>

                    <div className="tech-stack">
                        <span>React</span>
                        <span>JavaScript</span>
                        <span>Node.js</span>
                        <span>PostgreSQL</span>
                    </div>
                </div>

                <div className="card-bottom">
                    <span>Based in India</span>
                    <span>● Open to work</span>
                </div>
            </div>

        </section>
    )
}

export default Hero;