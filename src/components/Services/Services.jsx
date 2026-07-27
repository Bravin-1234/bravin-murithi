import { useState } from "react";
import "../../styles/services.css";
import{
    FaCode,
    FaLaptopCode,
    FaPalette,
    FaDatabase,
    FaPython,
    FaMobileAlt
} from "react-icons/fa";

function Services(){
    const [error, setError] =useState("");
    const handleHire = (e) =>{
        e.preventDefault();
        const service = document.getElementById("service").value;
        const description = document.getElementById("description").value.trim();
        const budget = document.getElementById("budget").value;
        const deadline = document.getElementById("deadline").value;
        if(!service){
            setError("Please select a service.");
            return;
        }
        if(!description){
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

    return(
        <section className="services" id="services">

            <h2>My Services</h2>
            <div className="services-grid">
                <div className="service-card">
                    <FaLaptopCode/>
                    <h3>Website Development</h3>
                    <p>
                        Modern, responsive and professional websites.
                    </p>

                </div>

                <div className="service-card">
                    <FaCode />
                    <h3>Frontend Development</h3>
                    <p>
                        Beautiful user interfaces built with React.
                    </p>
                </div>

                <div className="service-card">
                    <FaDatabase />
                    <h3>Backend Development</h3>
                    <p>
                        Flask APIs, databases and authentication systems.
                    </p>

                </div>    

                <div className="service-card">
                    <FaPython />
                    <h3>Python Applications</h3>
                    <p>
                        Automation, desktop applications and AI projects.
                    </p>

                </div>

                <div className="service-card">
                    <FaPalette />
                    <h3>Graphic design</h3>
                    <p>
                        Logos, Posters, Flyers and Branding.
                    </p>

                </div>

                <div className="service-card">
                    <FaMobileAlt />
                    <h3>Responsive Design</h3> 
                    <p>
                        Websites optmized for desktop, tablets and mobile.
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

                        <option>Website Development</option>

                        <option>Frontend Development</option>

                        <option>Backend Development</option>

                        <option>Python Application</option>

                        <option>Graphic Design</option>

                        <option>Responsive Website</option>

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

                    {error && <p
                    className="form-error">{error}</p>}

                    <button type="submit">
                        Hire Me on WhatsApp
                    </button>

                </form>

            </div>
        
        </section>
    );
}

export default Services;