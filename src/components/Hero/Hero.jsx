import "../../styles/hero.css";

import heroBg from "../../assets/images/backgrounds/hero-bg.png";

import Button from "../Button/Button";

function Hero() {

    return (

        <section
            className="hero"
            style={{
                backgroundImage: `url(${heroBg})`
            }}
        >

            <div className="hero-overlay">

                <h1>

                    Hi, I'm

                    <span> Bravin Murithi</span>

                </h1>

                <h2>

                    Full Stack Developer

                    & Graphic Designer

                </h2>

                <p>

                    I build modern, responsive and professional digital solutions
                    that help businesses and individuals establish a strong online presence.

                </p>

                <div className="hero-buttons">

                    <Button

                        text="Hire Me"

                        link="https://wa.me/254745406292"

                        target="_blank"

                    />

                    <Button

                        text="View Projects"

                        link="/projects"

                        type="secondary"

                    />

                </div>

            </div>

        </section>

    );

}

export default Hero;