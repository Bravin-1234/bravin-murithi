import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Loader from "./components/Loader/Loader";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Services from "./pages/Services";
import Process from "./pages/Process";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import useScroll from "./hooks/useScroll";

function App() {

    const [loading, setLoading] = useState(true);

    useScroll();

    useEffect(() => {

        const timer = setTimeout(() => {

            setLoading(false);

        }, 2000);

        return () => clearTimeout(timer);

    }, []);

    if (loading) {

        return <Loader />;

    }

    return (

        <>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/skills" element={<Skills />} />

                <Route path="/services" element={<Services />} />

                <Route path="/process" element={<Process />} />

                <Route path="/projects" element={<Projects />} />

                <Route path="/contact" element={<Contact />} />

            </Routes>

        </>

    );

}

export default App;