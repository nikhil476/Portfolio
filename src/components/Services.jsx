import "./Services.css";

const services = [
    {
        number: "01",
        icon: "💻",
        title: "Website Development",
        description: "Building clean, modern and responsive websites that provide a smooth experience across desktop, tablet and mobile devices."
    },
    {
        number: "02",
        icon: "⚙️",
        title: "Full-Stack Development",
        description: "Developing functional web applications with frontend interfaces, backend logic, user authentication and database integration."
    },
    {
        number: "03",
        icon: "🔗",
        title: "API & Database Integration",
        description: "Creating REST APIs, connecting frontend applications with backend services and managing structured database operations."
    }
];

function Services() {
    return (
        <section className="services" id="services">

            <div className="services-heading">
                <p className="section-tag">WHAT I CAN DO</p>
                <h2>My <span>Services.</span></h2>
                <p className="services-subtitle">
                    Practical development solutions for your ideas and business needs.
                </p>
            </div>

            <div className="services-grid">
                {services.map((service) => (
                    <div className="service-card" key={service.number}>
                        <span className="service-number">{service.number}</span>

                        <div className="service-icon">{service.icon}</div>

                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                        <a href="#contact">Discuss a project ↗</a>
                    </div>
                ))}
            </div>

        </section>
    );
}

export default Services;