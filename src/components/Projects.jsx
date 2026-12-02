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

            <div className="projects-list">

                {/* FinTrack */}
                <div className="project-card">
                    <div className="project-preview">
                        <img
                            src="/screenshots/dashboard.png"
                            alt="FinTrack Dashboard"
                        />
                    </div>

                    <div className="project-info">
                        <span className="project-label">
                            01 / FULL-STACK WEB APPLICATION
                        </span>

                        <h3>FinTrack – Expense Tracker</h3>

                        <p>
                            A full-stack expense tracker to manage daily
                            expenses and monitor spending through analytics.
                        </p>

                        <div className="project-tech">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>PostgreSQL</span>
                        </div>

                        <div className="project-buttons">
                            <a
                                href="https://fin-track-abc-f83d.vercel.app"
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

                {/* Replyo */}
                <div className="project-card">
                    <div className="project-preview">
                        <img
                            src="/screenshots/Replyo.png"
                            alt="Replyo AI Chatbot"
                        />
                    </div>

                    <div className="project-info">
                        <span className="project-label">
                            02 / AI-POWERED WEB APPLICATION
                        </span>

                        <h3>Replyo – AI Customer Support</h3>

                        <p>
                            An AI-powered chatbot that helps businesses
                            automate customer support directly on their websites.
                        </p>

                        <div className="project-tech">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>Gemini API</span>
                        </div>

                        <div className="project-buttons">
                            <a
                                href="https://replyo-ai-chatbot.vercel.app/"
                                target="_blank"
                                rel="noreferrer"
                                className="project-live"
                            >
                                Live Demo ↗
                            </a>

                            <a
                                href="https://github.com/nikhil476/Replyo-AI-Chatbot"
                                target="_blank"
                                rel="noreferrer"
                                className="project-github"
                            >
                                GitHub ↗
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Projects;