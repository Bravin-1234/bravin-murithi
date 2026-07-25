import "./../../styles/about.css";
import profile from "../../assets/images/profile/profile.png";
import logo from "../../assets/logos/logo.png";

function About(){
    return(
        <section className="about" id="about">

        <div className="about-container">  

        <div className="about-image">
            <img src={profile} alt="Bravin Murithi" className="profile-image"/>

        </div>

        <div className="about-content">
            <img src={logo} alt="Bravin Logo" className="about-logo"/>

            <h2>About Me</h2>
            <p>
                I'm <strong>Bravin Murithi</strong>,
                a passionate Full stack Developer and Graphic Designer
                focused on creating modern, responsive and high-perfomance
                digital solutions🚀.
            </p>

            <p>
                I specialize in functional and responsive website development, frontend
                interfaces, backend systems, UI/UX design, Graphic Design
                creative digital experiences that help business establish a strong online🌐 presence.
            </p>

            <p>
                My goal is to ensure the best services to my clients' for a long-term trustworthy interactions.
                Let's turn your ideas to real world solutions😎.
            </p>
        </div>
        </div>
        </section>
    );
}

export default About;