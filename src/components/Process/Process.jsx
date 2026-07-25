import "../../styles/process.css";

import {
    FaComments,
    FaClipboardList,
    FaPenNib,
    FaCode,
    FaBug,
    FaRocket,
    FaHandsHelping
} from "react-icons/fa";

function Process(){

    const steps=[

        {
            icon:<FaComments/>,
            title:"Consultation",
            text:"Understanding your idea and project requirements."
        },

        {
            icon:<FaClipboardList/>,
            title:"Planning",
            text:"Creating the project structure and workflow."
        },

        {
            icon:<FaPenNib/>,
            title:"Design",
            text:"Designing an attractive and user-friendly interface."
        },

        {
            icon:<FaCode/>,
            title:"Development",
            text:"Building the project using modern technologies."
        },

        {
            icon:<FaBug/>,
            title:"Testing",
            text:"Ensuring quality, responsiveness and performance."
        },

        {
            icon:<FaRocket/>,
            title:"Deployment",
            text:"Launching the website or application online."
        },

        {
            icon:<FaHandsHelping/>,
            title:"Support",
            text:"Providing updates and maintenance after delivery."
        }

    ];

    return(

        <section className="process">

            <h2>My Working Process</h2>

            <p className="process-subtitle">
                Every successful project follows a clear and organized workflow.
            </p>

            <div className="process-grid">

                {steps.map((step,index)=>(

                    <div className="process-card" key={index}>

                        <div className="process-icon">
                            {step.icon}
                        </div>

                        <h3>{step.title}</h3>

                        <p>{step.text}</p>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Process;