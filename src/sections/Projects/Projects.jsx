import './Projects.css';
import leavesAfter from '../../assets/seasonal-cleanup.jpg';
import leavesBefore from '../../assets/leaves-before.jpg';
import before2 from '../../assets/before-2.jpg';
import after2 from '../../assets/after-2.jpg';
import before3 from '../../assets/before-3.jpg';
import after3 from '../../assets/after-3.jpg';
import before4 from '../../assets/before-4.jpg';
import after4 from '../../assets/after-4.jpg';
import before5 from '../../assets/before-5.jpg';
import after5 from '../../assets/after-5.jpg';
import before6 from '../../assets/before-6.jpg';
import after6 from '../../assets/after-6.jpg';
import NumberedContainer from '../../components/reusable/NumberedContainer';
import BeforeAfter from '../../components/projects/BeforeAfter';

export default function Projects() {
    const projects = [
        {
            beforeImage: leavesBefore,
            afterImage: leavesAfter,
        },
        {
            beforeImage: before2,
            afterImage: after2,
        },
        {
            beforeImage: before3,
            afterImage: after3,
        },
        {
            beforeImage: before4,
            afterImage: after4,
        },
        {
            beforeImage: before5,
            afterImage: after5,
        },
        {
            beforeImage: before6,
            afterImage: after6,
        },
    ];

    return (
        <section className="projects" id="projects">
            <h1 className="secondary-header">Projects</h1>
            <div className="projects-container">
                {projects.map((project, i) => (
                    <NumberedContainer
                        number={i + 1}
                        style={{
                            marginTop: 50,
                            flex: 'none',
                            width: '100%',
                            maxWidth: 600,
                        }}
                    >
                        <BeforeAfter
                            beforeImage={project.beforeImage}
                            afterImage={project.afterImage}
                        />
                    </NumberedContainer>
                ))}
            </div>
        </section>
    );
}
