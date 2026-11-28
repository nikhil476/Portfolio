import "./Skills.css";

const skillGroups = [
    {
        title: "Frontend Development",
        number: "01",
        skills: ["HTML5", "CSS3", "JavaScript", "React.js", "React Router", "Responsive Design"]
    },
    {
        title: "Backend Development",
        number: "02",
        skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "CRUD Operations"]
    },
    {
        title: "Database",
        number: "03",
        skills: ["PostgreSQL", "SQL", "Database Design", "Parameterized Queries"]
    },
    {
        title: "Tools & Technologies",
        number: "04",
        skills: ["Git", "GitHub", "Postman", "VS Code", "Vite"]
    },
    {
        title: "Development Practices",
        number: "05",
        skills: ["Problem Solving", "Debugging", "API Integration", "Frontend-Backend Integration", "Analytical Thinking"]
    }
];

function Skills() {
    return (
        <section className="skills" id="skills">

            <div className="skills-heading">
                <p className="section-tag">MY TECHNICAL TOOLKIT</p>
                <h2>Skills & <span>Expertise.</span></h2>
                <p className="skills-subtitle">
                    Technologies and practices I use to build web applications.
                </p>
            </div>

            <div className="skills-grid">
                {skillGroups.map((group) => (
                    <div className="skill-card" key={group.number}>
                        <span className="skill-number">{group.number}</span>

                        <h3>{group.title}</h3>

                        <div className="skill-tags">
                            {group.skills.map((skill) => (
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
}

export default Skills;