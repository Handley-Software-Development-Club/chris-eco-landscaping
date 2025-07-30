import './App.css';
import Navbar from './components/reusable/Navbar';
import About from './sections/About/About';
import Hero from './sections/Hero/Hero';

export default function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
        </>
    );
}
