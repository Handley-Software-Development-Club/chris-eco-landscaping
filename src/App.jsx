import './App.css';
import Navbar from './components/reusable/Navbar';
import About from './sections/About/About';
import Hero from './sections/Hero/Hero';
import Services from './sections/Services/Services';

export default function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Services />
        </>
    );
}
