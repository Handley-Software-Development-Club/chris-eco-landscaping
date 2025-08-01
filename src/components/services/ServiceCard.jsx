import { useEffect, useState } from 'react';
import './ServiceCard.css';

export default function ServiceCard({
    image,
    name,
    description,
    selected,
    onHover,
}) {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1000);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1000);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nameWords = name.split(' ');
    const isSelected = isMobile ? true : selected;

    return (
        <div
            className={`service-card ${isSelected ? 'open' : ''}`}
            onMouseEnter={onHover}
        >
            <div>
                <img src={image} alt={name} />
                <div className="dark-overlay"></div>
            </div>
            <div className="service-info">
                <h2>
                    {nameWords.length === 2 ? (
                        <>
                            {nameWords[0]}
                            <br />
                            {nameWords[1]}
                        </>
                    ) : (
                        name
                    )}
                </h2>
                <p>{description}</p>
            </div>
        </div>
    );
}
