import "./About.css";

function About() {
    return (
        <section className="about" id="about">
            <div className="about-heading">
                <p className="section-tag">A LITTLE ABOUT ME</p>
                <h2>Developer with a <span>builder's mindset.</span></h2>
            </div>

            <div className="about-content">
                <div className="about-text">
                    <h3>I enjoy taking an idea and making it work end to end.</h3>

                    <p>
                        I'm a full-stack web developer focused on the PERN
                        stack. I work across the frontend, backend and database
                        to build applications that are useful, responsive and
                        straightforward to use.
                    </p>

                    <p>
                        My approach is hands-on: understand the problem, build
                        a practical solution, test the details and keep
                        improving it. Projects like FinTrack and Replyo have
                        helped me apply these skills to real product ideas.
                    </p>

                    <p>
                        I'm always learning, improving my engineering
                        fundamentals and looking for opportunities to
                        contribute to meaningful web projects.
                    </p>
                </div>

                <div className="about-highlights">
                    <div className="highlight-card">
                        <span>01 / FRONTEND</span>
                        <h3>Thoughtful user experiences</h3>
                        <p>Responsive interfaces built with React, JavaScript and modern CSS.</p>
                    </div>

                    <div className="highlight-card">
                        <span>02 / BACKEND</span>
                        <h3>Reliable application logic</h3>
                        <p>REST APIs, authentication flows and server-side application logic.</p>
                    </div>

                    <div className="highlight-card">
                        <span>03 / DATA</span>
                        <h3>Structured data solutions</h3>
                        <p>Relational database design and PostgreSQL queries.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;