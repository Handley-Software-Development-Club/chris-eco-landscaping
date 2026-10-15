import './NumberedContainer.css';

export default function NumberedContainer({
    number,
    name = '',
    style,
    children,
}) {
    return (
        <div className="numbered-container" style={style}>
            <div className="header-bar">
                <div className="number">
                    <p>{number}</p>
                </div>
                <h3 className="secondary-header">{name}</h3>
            </div>
            {children}
        </div>
    );
}
