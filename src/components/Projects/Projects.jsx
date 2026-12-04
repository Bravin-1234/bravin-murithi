import "../../styles/projects.css";

import soit from "../../assets/images/projects/soit-gallery-designs/soit-gallery-designs.png";
import morning from "../../assets/images/projects/morning-glory/morning-glory.png";

function Projects() {

    return (

        <section className="projects">

            <h2>My Projects</h2>

            <p className="projects-subtitle">
                Here are some of the projects I have designed and developed.
            </p>

            <div className="projects-grid">

                <div className="project-card">

                    <img src={soit} alt="SOIT Gallery Designs" />

                    <h3>SOIT Gallery Designs</h3>

                    <p>
                        A modern interior design portfolio website showcasing
                        elegant spaces, branding and creative solutions.
                    </p>

                    <div className="project-buttons">

                        <a
                            href="https://soit-gallery-designs.vercel.app"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Live Demo
                        </a>

                    </div>

                </div>

                <div className="project-card">

                    <img src={morning} alt="Morning Glory Bites" />

                    <h3>Morning Glory Bites</h3>

                    <p>
                        A responsive business website built to promote a fast foods business.
                    </p>

                    <div className="project-buttons">

                        <a
                            href="https://morning-glory-bites.vercel.app"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Live Demo
                        </a>

                    </div>

                </div>

                <div className="project-card">

                    <h3>Lakeisha Caterers</h3>

                    <p>
                        A responsive catering website designed to showcase event menus,
                        services, and booking details.
                    </p>

                    <div className="project-buttons">

                        <a
                            href="https://lakeisha-caterers.vercel.app"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Live Demo
                        </a>

                    </div>

                </div>

                <div className="project-card">

                    <h3>Lady CK Collections</h3>

                    <p>
                        A stylish boutique showcase presenting fashion collections
                        with a clean, mobile-friendly layout.
                    </p>

                    <div className="project-buttons">

                        <a
                            href="https://lady-ck-collections.vercel.app"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Live Demo
                        </a>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Projects;
