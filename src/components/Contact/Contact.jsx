import "../../styles/contact.css";

import {
    FaWhatsapp,
    FaEnvelope,
    FaPhoneAlt,
    FaFacebook,
    FaInstagram,
    FaTiktok,
    FaLinkedin
    
} from "react-icons/fa";
import { SiFiverr } from "react-icons/si";
function Contact() {

    return (

        <section className="contact" id="contact">

            <h2>Let's Work Together</h2>

            <p className="contact-subtitle">
                Have a project in mind? I'd love to hear about it. Feel free to reach out through the contact form or any of my social platforms.
            </p>

            <div className="contact-container">

                <div className="contact-info">

                    <h3>Contact Information</h3>

                    <p>
                        I'm available for freelance projects, collaborations and full website development. Let's build something amazing together.
                    </p>

                    <div className="info">

                        <a href="tel:+254745406292">

                            <FaPhoneAlt />

                            <span>+254 745 406 292</span>

                        </a>

                        <a
                            href="https://wa.me/254745406292"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            <FaWhatsapp />

                            <span>WhatsApp</span>

                        </a>

                        <a href="mailto:bravinm60@gmail.com">

                            <FaEnvelope />

                            <span>bravinm60@gmail.com</span>

                        </a>

                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            <FaFacebook />

                            <span>Bravin Murithi</span>

                        </a>

                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            <FaInstagram />

                            <span>@bravinmurithi</span>

                        </a>

                        <a
                            href="https://www.tiktok.com/@bravin1443"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            <FaTiktok />

                            <span>@bravin1443</span>

                        </a>

                        <a
                        href="https://www.linkedin.com/in/bravin-murithi-939511325"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                        
                            <FaLinkedin/> 

                            <span>Bravin Murithi</span>

                        </a>

                         <a
                        href="https://www.fiverr.com/in/bravin_murithi"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                        
                            <SiFiverr/> 

                            <span>@bravin_murithi</span>

                        </a>

                    </div>

                </div>

                <div className="contact-form">

                    <form
                        action="https://formsubmit.co/bravinm60@gmail.com"
                        method="POST"
                    >

                        <input
                            type="hidden"
                            name="_subject"
                            value="New Portfolio Client Inquiry"
                        />

                        <input
                            type="hidden"
                            name="_captcha"
                            value="false"
                        />

                        <input
                            type="hidden"
                            name="_template"
                            value="table"
                        />

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            required
                        />

                        <textarea
                            name="message"
                            rows="7"
                            placeholder="Tell me about your project..."
                            required
                        ></textarea>

                        <button type="submit">

                            Send Message

                        </button>

                    </form>

                </div>

            </div>

        </section>

    );

}

export default Contact;