import './App.css';
import Navbar from './components/reusable/Navbar';
import About from './sections/About/About';
import Contact from './sections/Contact/Contact';
import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';
import Services from './sections/Services/Services';

export default function App() {
    return (
        <>
            <Navbar />
            {/* TODO: update background image */}
            <Hero />
            <About />
            <Services />
            {/* TODO: add before/after images */}
            <Projects />
            <Contact />
        </>
    );
}
