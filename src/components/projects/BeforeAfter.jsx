import { useRef, useState, useEffect } from 'react';
import { IconSelector } from '@tabler/icons-react';
import './BeforeAfter.css';

export default function BeforeAfter({ beforeImage, afterImage }) {
    const containerRef = useRef(null);
    const [sliderPosition, setSliderPosition] = useState(50); // percentage
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const isMobile =
            typeof window !== 'undefined' &&
            window.matchMedia('(pointer: coarse)').matches;

        if (isDragging && isMobile) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
        return () => document.body.classList.remove('no-scroll');
    }, [isDragging]);

    useEffect(() => {
        const handlePointerMove = (clientX) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const offsetX = clientX - rect.left;
            const newPercent = Math.max(
                0,
                Math.min((offsetX / rect.width) * 100, 100)
            );
            setSliderPosition(newPercent);
        };

        const onMouseMove = (e) => {
            if (isDragging) handlePointerMove(e.clientX);
        };
        const onTouchMove = (e) => {
            e.preventDefault();
            if (isDragging && e.touches.length > 0) {
                handlePointerMove(e.touches[0].clientX);
            }
        };

        const stopDragging = () => setIsDragging(false);

        if (isDragging) {
            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('touchmove', onTouchMove, {
                passive: false,
            });
            window.addEventListener('mouseup', stopDragging);
            window.addEventListener('touchend', stopDragging);
            window.addEventListener('touchcancel', stopDragging);
        }

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('touchmove', onTouchMove, {
                passive: false,
            });
            window.removeEventListener('mouseup', stopDragging);
            window.removeEventListener('touchend', stopDragging);
            window.removeEventListener('touchcancel', stopDragging);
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
                onTouchStart={(e) => {
                    e.preventDefault(); // prevent scrolling while dragging
                    setIsDragging(true);
                }}
            >
                <div className="handle-line" />
                <div className="handle-icon">
                    <IconSelector color="#384837" />
                </div>
            </div>
        </div>
    );
}
