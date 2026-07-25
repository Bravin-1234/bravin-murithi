import "../../styles/footer.css";

import {

    FaFacebookF,

    FaInstagram,

    FaWhatsapp,

    FaTiktok,

    FaGithub

} from "react-icons/fa";

function Footer() {

    return (

        <footer className="footer">

            <h2>Bravin</h2>

            <p>

                Creating modern websites, applications and creative digital experiences.

            </p>

            <div className="footer-socials">

                <a
                    href="https://www.tiktok.com/@bravin1443"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaTiktok />
                </a>

                <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaFacebookF />
                </a>

                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaInstagram />
                </a>

                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaGithub />
                </a>

                <a
                    href="https://wa.me/254745406292"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaWhatsapp />
                </a>

            </div>

            <p className="copyright">

                © 2026 Bravin Murithi. All Rights Reserved.

            </p>

        </footer>

    );

}

export default Footer;