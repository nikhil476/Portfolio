import "./Services.css";

const services = [
    {
        number: "01",
        icon: "UI",
        title: "Website Development",
        description:
            "Responsive, accessible websites with clear layouts and consistent experiences across desktop, tablet and mobile."
    },
    {
        number: "02",
        icon: "API",
        title: "Full-Stack Applications",
        description:
            "Frontend and backend development, including application logic, REST APIs, authentication and database integration."
    },
    {
        number: "03",
        icon: "DB",
        title: "API & Database Work",
        description:
            "Connecting services, designing structured data flows and building practical integrations with relational databases."
    }
];

function Services() {
    return (
        <section className="services" id="services">
            <div className="services-heading">
                <p className="section-tag">HOW I CAN CONTRIBUTE</p>
                <h2>What I <span>work on.</span></h2>
                <p className="services-subtitle">
                    Development support for websites, web applications and backend functionality.
                </p>
            </div>

            <div className="services-grid">
                {services.map((service) => (
                    <article className="service-card" key={service.number}>
                        <span className="service-number">{service.number}</span>
                        <div className="service-icon" aria-hidden="true">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <a href="#contact">Discuss a project <span aria-hidden="true">↗</span></a>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Services;