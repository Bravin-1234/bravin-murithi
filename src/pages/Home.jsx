import "../styles/home.css";
import heroDesktop from "../assets/images/backgrounds/hero-bg.png";
import heroMobile from "../assets/images/backgrounds/hero-mobile.png"
import {
    FaTiktok,
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
} from "react-icons/fa";

function Home() {

    return (

        <section
            id="home"
            className="home"
        >

            <footer className="hero-footer">

                <p>
                    © 2026 Bravin Murithi. All Rights Reserved.
                </p>

                <div className="social-links">

                    <a
                        href="https://www.tiktok.com/@bravin1443"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="TikTok"
                    >
                        <FaTiktok />
                    </a>

                    <a
                        href="https://www.facebook.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Facebook"
                    >
                        <FaFacebookF />
                    </a>

                    <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Instagram"
                    >
                        <FaInstagram />
                    </a>

                    <a
                        href="https://wa.me/254745406292"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="WhatsApp"
                    >
                        <FaWhatsapp />
                    </a>

                </div>

            </footer>

        </section>

    );

}

export default Home;