import NumberedContainer from '../../components/reusable/NumberedContainer';
import './About.css';

export default function About() {
    return (
        <section className="about" id="about">
            <h1 className="secondary-header">About us</h1>
            <div className="about-container">
                <NumberedContainer number={1} name="Experience">
                    <p className="secondary-text">
                        Chris Eco Landscaping has been in business for{' '}
                        <strong>5+ years</strong>. We bring exceptional service
                        and a personal touch to your neighborhood. From routine
                        lawn care to custom eco-friendly designs, we treat every
                        yard as if it were our own. Let us handle the hard work
                        so you can simply enjoy your beautiful lawn!
                    </p>
                </NumberedContainer>
                <NumberedContainer number={2} name="Value">
                    <p className="secondary-text">
                        We love creating beautiful outdoor spaces for our
                        neighbors. Your satisfaction means everything to us,
                        which is why we promise to always{' '}
                        <strong>exceed</strong> standard service, offering{' '}
                        <strong>exceptional craftsmanship</strong> at prices
                        that truly <strong>fit your budget</strong>.
                    </p>
                </NumberedContainer>
                <NumberedContainer
                    number={3}
                    name="Dedication"
                    style={{ width: '100%', flex: 'none' }}
                >
                    <p className="secondary-text">
                        You name the job, and I can do it. I pour my time,
                        effort, and true passion into this business every single
                        day. As a hardworking family man, I treat your property
                        with the utmost respect and look forward to delivering
                        results that <strong>exceed your standards</strong>.
                    </p>
                </NumberedContainer>
            </div>
        </section>
    );
}
