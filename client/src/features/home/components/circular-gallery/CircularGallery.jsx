import { useEffect, useRef } from 'react';
import { App, defaultItems } from './CircularGalleryWebGL';
import './CircularGallery.css';

export default function CircularGallery({
    items,
    bend = 3,
    textColor = '#ffffff',
    borderRadius = 0.05,
    font = 'bold 30px Figtree',
    scrollSpeed = 5,
    scrollEase = 1,
    autoScrollSpeed = 0.2
}) {
    const containerRef = useRef(null);
    useEffect(() => {
        const app = new App(containerRef.current, { items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, autoScrollSpeed });
        return () => {
            app.destroy();
        };
    }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, autoScrollSpeed]);

    const galleryItems = items && items.length ? items : defaultItems;

    return (
        <div className="circular-gallery-container relative w-full h-full">
            {/* Accessibility fallback for screen readers and SEO indexers */}
            <ul className="sr-only">
                {galleryItems.map((item, idx) => (
                    <li key={idx}>
                        <img src={item.image} alt={item.text} />
                        <span>{item.text}</span>
                    </li>
                ))}
            </ul>
            {/* Visual WebGL Canvas Container */}
            <div className="circular-gallery w-full h-full" ref={containerRef} aria-hidden="true" />
        </div>
    );
}
