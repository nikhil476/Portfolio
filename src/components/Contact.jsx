import { useState } from "react";
import "./Contact.css";

function Contact() {
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.target;
        setStatus("sending");

        try {
            const response = await fetch("https://formspree.io/f/mwlozggv", {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <section className="contact" id="contact">

            <div className="contact-heading">
                <p className="section-tag">GET IN TOUCH</p>
                <h2>Let's Build Something <span>Together.</span></h2>
                <p>
                    Have a project in mind? I'd love to hear about it.
                    Let's discuss how we can bring your ideas to life.
                </p>
            </div>

            <div className="contact-container">

                <div className="contact-info">
                    <h3>Let's talk about your project.</h3>
                    <p>
                        I'm currently open to freelance opportunities
                        and collaborations.
                    </p>

                    <div className="contact-detail">
                        <span>EMAIL</span>
                        <a href="mailto:nikhilbhagat476@gmail.com">
                            nikhilbhagat476@gmail.com
                        </a>
                    </div>

                    <div className="contact-detail">
                        <span>GITHUB</span>
                        <a href="https://github.com/nikhil476" target="_blank" rel="noreferrer">
                            github.com/nikhil476 ↗
                        </a>
                    </div>

                    <div className="contact-detail">
                        <span>LINKEDIN</span>
                        <a href="https://www.linkedin.com/in/nikhil-bhagat-b99455223" target="_blank" rel="noreferrer">
                            Connect with me ↗
                        </a>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit} aria-label="Send Nikhil a project enquiry">
                    <input type="text" name="name" placeholder="Your Name" aria-label="Your name" autoComplete="name" required />

                    <input type="email" name="email" placeholder="Your Email" aria-label="Your email address" autoComplete="email" required />

                    <input type="text" name="subject" placeholder="Subject" aria-label="Message subject" required />

                    <textarea name="message" placeholder="Tell me about your project..." aria-label="Your message" rows="5" required />

                    <button type="submit" disabled={status === "sending"}>
                        {status === "sending" ? "Sending..." : "Send Message ↗"}
                    </button>

                    {status === "success" && (
                        <p className="form-success" role="status">
                            Message sent successfully! I'll get back to you soon.
                        </p>
                    )}

                    {status === "error" && (
                        <p className="form-error" role="alert">
                            Something went wrong. Please try again.
                        </p>
                    )}
                </form>

            </div>
        </section>
    );
}

export default Contact;