import "../../styles/skills.css";

import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaPython,
    FaGitAlt,
    FaGithub,
    FaDatabase,
    FaPaintBrush
} from "react-icons/fa";

function Skills() {

    const skills = [

        { icon: <FaHtml5 />, name: "HTML5" },
        { icon: <FaCss3Alt />, name: "CSS3" },
        { icon: <FaJs />, name: "JavaScript" },
        { icon: <FaReact />, name: "React" },
        { icon: <FaPython />, name: "Python" },
        { icon: <FaDatabase />, name: "Flask & MySQL" },
        { icon: <FaGitAlt />, name: "Git" },
        { icon: <FaGithub />, name: "GitHub" },
        { icon: <FaPaintBrush />, name: "Graphic Design" }

    ];

    return (

        <section className="skills">

            <h2>Technical Skills</h2>

            <p className="skills-subtitle">
                Technologies and tools I use to build modern digital solutions.
            </p>

            <div className="skills-grid">

                {skills.map((skill, index) => (

                    <div className="skill-card" key={index}>

                        <div className="skill-icon">
                            {skill.icon}
                        </div>

                        <h3>{skill.name}</h3>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Skills;