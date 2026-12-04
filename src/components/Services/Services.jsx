import { useState } from "react";
import "../../styles/services.css";
import {
    FaLaptopCode,
    FaDatabase,
    FaPalette,
    FaBullhorn,
    FaPenNib
} from "react-icons/fa";

function Services() {
    const [error, setError] = useState("");

    const handleHire = (e) => {
        e.preventDefault();
        const service = document.getElementById("service").value;
        const description = document.getElementById("description").value.trim();
        const budget = document.getElementById("budget").value;
        const deadline = document.getElementById("deadline").value;

        if (!service) {
            setError("Please select a service.");
            return;
        }
        if (!description) {
            setError("Please describe your project.");
            return;
        }
        setError("");

        const message = `Hello Bravin, I'm interested in your ${service} service.
Project Description:
${description}
Estimated Budget:
${budget || "Not specified"}
Estimated Deadline:
${deadline || "Not specified"}`;

        window.open(
            `https://wa.me/254745406292?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    return (
        <section className="services" id="services">

            <h2>My Services</h2>
            <div className="services-grid">

                <div className="service-card">
                    <FaLaptopCode />
                    <h3>Web Development</h3>
                    <p>
                        Modern, responsive websites tailored for businesses, portfolios, and custom web applications.
                    </p>
                </div>

                <div className="service-card">
                    <FaDatabase />
                    <h3>Databases & APIs</h3>
                    <p>
                        Structured database management, backend systems, and seamless third-party API integrations.
                    </p>
                </div>

                <div className="service-card">
                    <FaPalette />
                    <h3>Graphic Design</h3>
                    <p>
                        Eye-catching Canva designs including flyers, posters, logos, and social media branding.
                    </p>
                </div>

                <div className="service-card">
                    <FaBullhorn />
                    <h3>Digital Marketing</h3>
                    <p>
                        Full social media account management and end-to-end digital marketing roadmaps to grow your brand.
                    </p>
                </div>

                <div className="service-card">
                    <FaPenNib />
                    <h3>Copywriting</h3>
                    <p>
                        Persuasive, conversion-focused copy for websites, ads, product pages, and social campaigns.
                    </p>
                </div>

            </div>

            <div className="service-request">

                <h3>Request a Service</h3>

                <p>
                    Tell me about your project and I'll get back to you as soon as possible.
                </p>

                <form onSubmit={handleHire}>

                    <label htmlFor="service">
                        Service Needed
                    </label>

                    <select id="service">
                        <option value="">Select a Service</option>
                        <option>Web Development</option>
                        <option>Databases & APIs</option>
                        <option>Graphic Design</option>
                        <option>Digital Marketing</option>
                        <option>Copywriting</option>
                        <option>Other</option>
                    </select>

                    <label htmlFor="description">
                        Project Description
                    </label>

                    <textarea
                        id="description"
                        rows="6"
                        placeholder="Describe your project..."
                    ></textarea>

                    <label htmlFor="budget">
                        Estimated Budget (Optional)
                    </label>

                    <input
                        type="text"
                        id="budget"
                        placeholder="e.g. KSh 30,000"
                    />

                    <label htmlFor="deadline">
                        Expected Deadline (Optional)
                    </label>

                    <input
                        type="date"
                        id="deadline"
                    />

                    {error && <p className="form-error">{error}</p>}

                    <button type="submit">
                        Hire Me on WhatsApp
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Services;
