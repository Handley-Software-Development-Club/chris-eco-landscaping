import NumberedContainer from '../../components/reusable/NumberedContainer';
import './About.css';

export default function About() {
    return (
        <section className="about" id="about">
            <h1 className="secondary-header">About us</h1>
            <div className="about-container">
                <NumberedContainer number={1} name="Experience">
                    <p className="secondary-text">
                        RTA Landscaping has been in this business for{' '}
                        <strong>10+ years</strong> and managed over 100 accounts
                        weekly. We will bring this experience to your garden to
                        give it the care it needs.
                    </p>
                </NumberedContainer>
                <NumberedContainer number={2} name="Value">
                    <p className="secondary-text">
                        We will make sure work is{' '}
                        <strong>exceeding standards</strong> with{' '}
                        <strong>exceptional prices</strong>
                    </p>
                </NumberedContainer>
                <NumberedContainer
                    number={3}
                    name="Dedication"
                    style={{ width: '100%', flex: 'none' }}
                >
                    <p className="secondary-text">
                        👋 Hello, <strong>I'm Richard</strong>! Started out
                        working with my father, until I started my own company
                        working alongside local businesses. I am{' '}
                        <strong>extremely passionate</strong> about my work and
                        love what I do. I am working towards expanding and
                        upgrading RTA Landscaping.
                        <br />
                        <br />
                        You name the job, I can do it. I put my{' '}
                        <strong>time and effort</strong> into this business with
                        it being something I am passionate about. I am a hard
                        working family man. I look forward to doing work for you
                        that will <strong>exceed your standards</strong>.
                    </p>
                </NumberedContainer>
            </div>
        </section>
    );
}
