import './TextInput.css';

const TextInput = ({
    placeholder,
    value,
    setValue,
    style,
    multiline = false,
    type = 'text',
    name,
}) => {
    if (multiline) {
        return (
            <textarea
                className="text-input"
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                rows={4}
                name={name}
            />
        );
    }

    return (
        <input
            type={type}
            className="text-input"
            placeholder={placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={style}
            name={name}
        />
    );
};

export default TextInput;
