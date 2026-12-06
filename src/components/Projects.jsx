import "./Projects.css";

const projects = [
    {
        number: "01",
        category: "FULL-STACK WEB APPLICATION",
        name: "FinTrack",
        subtitle: "Personal finance & expense tracking",
        description:
            "A full-stack expense tracker built to help users record daily spending and understand their finances through a clear dashboard and analytics.",
        image: "/screenshots/dashboard.png",
        imageAlt: "FinTrack expense tracking dashboard",
        technologies: ["React", "Node.js", "Express", "PostgreSQL"],
        live: "https://fin-track-abc-f83d.vercel.app",
        github: "https://github.com/nikhil476/FinTrack"
    },
    {
        number: "02",
        category: "AI-POWERED WEB APPLICATION",
        name: "Replyo",
        subtitle: "AI customer support assistant",
        description:
            "An AI-powered website chatbot designed to help businesses answer customer questions and provide a more responsive support experience.",
        image: "/screenshots/Replyo.png",
        imageAlt: "Replyo AI customer support website",
        technologies: ["React", "Node.js", "Express", "Gemini API"],
        live: "https://replyo-ai-chatbot.vercel.app/",
        github: "https://github.com/nikhil476/Replyo-AI-Chatbot"
    }
];

function Projects() {
    return (
        <section className="projects" id="projects">
            <div className="projects-heading">
                <p className="section-tag">SELECTED WORK</p>
                <h2>Projects I've <span>built.</span></h2>
                <p className="projects-subtitle">
                    A selection of applications where I've put my skills into practice.
                </p>
            </div>

            <div className="projects-list">
                {projects.map((project) => (
                    <article className="project-card" key={project.number}>
                        <div className="project-preview">
                            <img src={project.image} alt={project.imageAlt} loading="lazy" />
                        </div>

                        <div className="project-info">
                            <span className="project-label">
                                {project.number} / {project.category}
                            </span>

                            <h3>{project.name}</h3>
                            <p className="project-subtitle">{project.subtitle}</p>
                            <p>{project.description}</p>

                            <div className="project-tech" aria-label={`${project.name} technologies`}>
                                {project.technologies.map((technology) => (
                                    <span key={technology}>{technology}</span>
                                ))}
                            </div>

                            <div className="project-buttons">
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-live"
                                >
                                    Live project <span aria-hidden="true">↗</span>
                                </a>

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-github"
                                >
                                    Source code <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects;