import "../../styles/skills.css";

import {
    FaBullhorn,
    FaPenNib,
    FaLaptopCode,
    FaDatabase,
    FaPaintBrush
} from "react-icons/fa";

function Skills() {

    const skills = [

        { icon: <FaBullhorn />, name: "Digital Marketing" },
        { icon: <FaPenNib />, name: "Copywriting" },
        { icon: <FaLaptopCode />, name: "Web Design" },
        { icon: <FaDatabase />, name: "MySQL" },
        { icon: <FaPaintBrush />, name: "Graphic Design" }

    ];

    return (

        <section className="skills">

            <h2>Skills</h2>

            <p className="skills-subtitle">
                My expertise include:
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
