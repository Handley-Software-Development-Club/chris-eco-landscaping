import './ServiceCard.css';

export default function ServiceCard({
    image,
    name,
    description,
    selected,
    onHover,
}) {
    const nameWords = name.split(' ');
    return (
        <div
            className={`service-card ${selected ? 'open' : ''}`}
            onMouseEnter={onHover}
        >
            <div>
                <img src={image} />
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
