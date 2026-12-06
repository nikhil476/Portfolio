import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <p className="hero-tag">
                    <span className="hero-status-dot" aria-hidden="true"></span>
                    FULL-STACK DEVELOPER · OPEN TO OPPORTUNITIES
                </p>

                <h1>
                    I build web products
                    <span> from idea to launch.</span>
                </h1>

                <p className="hero-description">
                    I'm Nikhil, a full-stack developer working with React,
                    Node.js, Express and PostgreSQL. I build responsive
                    interfaces, practical backend systems and web applications
                    designed to solve real problems.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="primary-btn">
                        Explore my work <span aria-hidden="true">↗</span>
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Get in touch
                    </a>
                </div>
            </div>

            <aside className="hero-card" aria-label="Development focus and technologies">
                <div className="card-top">
                    <span className="status-dot" aria-hidden="true"></span>
                    Building and improving real projects
                </div>

                <div className="card-main">
                    <p className="card-label">MY DEVELOPMENT STACK</p>
                    <h2>From the user interface to the database.</h2>

                    <div className="tech-stack" aria-label="Technologies">
                        <span>React</span>
                        <span>JavaScript</span>
                        <span>Node.js</span>
                        <span>Express</span>
                        <span>PostgreSQL</span>
                    </div>
                </div>

                <div className="card-bottom">
                    <span>Based in India</span>
                    <span>Open to work ↗</span>
                </div>
            </aside>
        </section>
    );
}

export default Hero;