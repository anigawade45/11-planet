import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const cursorFollowerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = cursorFollowerRef.current;

        const onMouseMove = (e) => {
            const { clientX, clientY } = e;

            gsap.to(cursor, {
                x: clientX,
                y: clientY,
                duration: 0.1,
                ease: 'power2.out'
            });

            gsap.to(follower, {
                x: clientX,
                y: clientY,
                duration: 0.3,
                ease: 'power2.out'
            });
        };

        const onMouseDown = () => {
            gsap.to([cursor, follower], {
                scale: 0.8,
                duration: 0.2
            });
        };

        const onMouseUp = () => {
            gsap.to([cursor, follower], {
                scale: 1,
                duration: 0.2
            });
        };

        const onHoverEnter = () => {
            gsap.to(cursor, {
                scale: 2,
                backgroundColor: 'rgba(0, 224, 255, 0.2)',
                border: '1px solid rgba(0, 224, 255, 0.5)',
                duration: 0.3
            });
            gsap.to(follower, {
                opacity: 0,
                duration: 0.3
            });
        };

        const onHoverLeave = () => {
            gsap.to(cursor, {
                scale: 1,
                backgroundColor: 'var(--neon-cyan)',
                border: 'none',
                duration: 0.3
            });
            gsap.to(follower, {
                opacity: 1,
                duration: 0.3
            });
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        const hoverables = document.querySelectorAll('a, button, .cursor-pointer');
        hoverables.forEach((el) => {
            el.addEventListener('mouseenter', onHoverEnter);
            el.addEventListener('mouseleave', onHoverLeave);
        });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            hoverables.forEach((el) => {
                el.removeEventListener('mouseenter', onHoverEnter);
                el.removeEventListener('mouseleave', onHoverLeave);
            });
        };
    }, []);

    return (
        <div className="hidden lg:block">
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-3 h-3 bg-neon-cyan rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
            />
            <div
                ref={cursorFollowerRef}
                className="fixed top-0 left-0 w-8 h-8 border border-neon-cyan/50 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
            />
        </div>
    );
};

export default CustomCursor;
