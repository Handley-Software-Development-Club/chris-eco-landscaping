import { useRef, useState, useEffect } from 'react';
import { IconSelector } from '@tabler/icons-react';
import './BeforeAfter.css';

export default function BeforeAfter({ beforeImage, afterImage }) {
    const containerRef = useRef(null);
    const [sliderPosition, setSliderPosition] = useState(50); // percentage
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isDragging || !containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const offsetX = e.clientX - rect.left;
            const newPercent = Math.max(
                0,
                Math.min((offsetX / rect.width) * 100, 100)
            );
            setSliderPosition(newPercent);
        };

        const stopDragging = () => setIsDragging(false);

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', stopDragging);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', stopDragging);
        };
    }, [isDragging]);

    return (
        <div className="before-after-container" ref={containerRef}>
            <div className="top-bar">
                <p>Before</p>
                <p>After</p>
            </div>
            <img src={afterImage} className="image full before" alt="Before" />

            <div
                className="after-wrapper"
                style={{
                    clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`, // left clip
                }}
            >
                <img
                    src={beforeImage}
                    className="image full after"
                    alt="After"
                />
            </div>

            <div
                className="slider-handle"
                style={{ left: `${sliderPosition}%` }}
                onMouseDown={() => setIsDragging(true)}
            >
                <div className="handle-line" />
                <div className="handle-icon">
                    <IconSelector color="#384837" />
                </div>
            </div>
        </div>
    );
}
