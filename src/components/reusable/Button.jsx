import './Button.css';

// type: "fill" | "outline"
export default function Button({ text, onClick, type = 'fill', style }) {
    return (
        <button className={`button ${type}`} onClick={onClick} style={style}>
            {text}
        </button>
    );
}
