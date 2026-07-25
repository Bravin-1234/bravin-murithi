import "../../styles/loader.css";
import logo from "../../assets/logos/logo.png";

function Loader() {

    return (

        <div className="loader">

            <img
                src={logo}
                alt="Bravin Logo"
                className="loader-logo"
            />

            <h1>BRAVIN</h1>

            <p>Loading Portfolio...</p>

            <div className="loader-bar">

                <span></span>

            </div>

        </div>

    );

}

export default Loader;