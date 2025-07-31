import './Hero.css';
import heroImage from '../../assets/rta-hero-image.jpg';
import Button from '../../components/reusable/Button';

export default function Hero() {
    return (
        <section className="hero" id="home">
            <div>
                <img src={heroImage} className="hero-image" />
                <div className="hero-image-overlay"></div>
            </div>
            <div className="info-container">
                <h1>
                    <strong>Professional</strong>{' '}
                    <span className="regular">Landscaping</span>
                </h1>
                <p>The dependable, consistent lawncare you deserve</p>
                <Button
                    text="Get started"
                    type=""
                    style={{ marginTop: 20 }}
                    onClick={() => {
                        const el = document.getElementById('contact');
                        if (el) {
                            el.scrollIntoView({ behavior: 'smooth' });
                        }
                    }}
                />
            </div>
        </section>
    );
}
