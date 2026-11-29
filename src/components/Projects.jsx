import "./Projects.css";

function Projects() {
    return (
        <section className="projects" id="projects">

            <div className="projects-heading">
                <p className="section-tag">MY RECENT WORK</p>
                <h2>Featured <span>Projects.</span></h2>
                <p className="projects-subtitle">
                    A look at what I've been building.
                </p>
            </div>

            <div className="project-card">

                <div className="project-preview">
                    <img
                        src="/screenshots/dashboard.png"
                        alt="FinTrack Expense Tracker Dashboard"
                    />
                </div>

                <div className="project-info">
                    <span className="project-label">
                        01 / FULL-STACK WEB APPLICATION
                    </span>

                    <h3>FinTrack – Expense Tracker</h3>

                    <p>
                        A full-stack expense tracking application designed
                        to help users manage their daily expenses, monitor
                        spending patterns and understand where their money
                        goes through interactive analytics.
                    </p>

                    <div className="project-features">
                        <span>✓ User Authentication</span>
                        <span>✓ Expense Management</span>
                        <span>✓ Interactive Analytics</span>
                        <span>✓ Responsive Dashboard</span>
                    </div>

                    <div className="project-tech">
                        <span>React</span>
                        <span>Node.js</span>
                        <span>Express</span>
                        <span>PostgreSQL</span>
                    </div>

                    <div className="demo-credentials">
                        <h4>Try the Live Demo</h4>
                        <p>
                            <span>Email:</span> demo@fintrack.app
                        </p>
                        <p>
                            <span>Password:</span> FinTrackDemo123
                        </p>
                    </div>

                    <div className="project-buttons">
                        <a
                            href="/^https:\/\/fin-track-[a-z0-9]+-abc-f83d\.vercel\.app$/"
                            target="_blank"
                            rel="noreferrer"
                            className="project-live"
                        >
                            Live Demo ↗
                        </a>

                        <a
                            href="https://github.com/nikhil476/FinTrack"
                            target="_blank"
                            rel="noreferrer"
                            className="project-github"
                        >
                            GitHub ↗
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Projects;