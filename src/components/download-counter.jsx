import { useEffect, useRef, useState } from 'react';

export default function DownloadCounter({ total, duration = 1500, type }) {
    const [count, setCount] = useState(0);
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);

    // watch for the counter scrolling into view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect(); // only trigger once
                }
            },
            { threshold: 0.5 } // half of it must be showing
        );

        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    // run the count once visible
    useEffect(() => {
        if (!visible) return;

        let frame;
        let start;

        const tick = (now) => {
            start ??= now;
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setCount(Math.round(total * eased));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [visible, total, duration]);

    return (
        <h2 ref={ref} className="text-center">
            {count.toLocaleString()}+{type}
        </h2>
    );
}