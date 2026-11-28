import "./About.css";

function About() {
    return (
        <section className="about" id="about">

            <div className="about-heading">
                <p className="section-tag">GET TO KNOW ME</p>
                <h2>About <span>Me.</span></h2>
            </div>

            <div className="about-content">

                <div className="about-text">
                    <h3>Turning ideas into functional digital experiences.</h3>

                    <p>
                        I'm a developer passionate about building web
                        applications that are practical, intuitive and
                        visually clean.
                    </p>

                    <p>
                        I work across the frontend and backend, using
                        modern web technologies to create responsive
                        interfaces, build APIs and work with databases.
                    </p>

                    <p>
                        I enjoy solving problems, learning through
                        building real projects, and continuously
                        improving the way I develop.
                    </p>
                </div>

                <div className="about-highlights">

                    <div className="highlight-card">
                        <span>01</span>
                        <h3>Frontend Development</h3>
                        <p>Building responsive and intuitive user interfaces.</p>
                    </div>

                    <div className="highlight-card">
                        <span>02</span>
                        <h3>Backend Development</h3>
                        <p>Creating APIs, authentication systems and database solutions.</p>
                    </div>

                    <div className="highlight-card">
                        <span>03</span>
                        <h3>Problem Solving</h3>
                        <p>Turning requirements into practical working solutions.</p>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default About;