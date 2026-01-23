
/*
This hook watches your website while you scroll.
When a section comes on the screen for the first time
It starts its animation
That animation runs only once
It does not repeat when you scroll again 
* */
import { useState, useEffect } from "react";

export const useIntersectionObserver = () => {
    const [hasAnimated, setHasAnimated] = useState({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    // Only animate if it hasn't been animated before
                    if (entry.isIntersecting && !hasAnimated[entry.target.id]) {
                        setHasAnimated(prev => ({
                            ...prev,
                            [entry.target.id]: true
                        }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('[id]').forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
        };
    }, [hasAnimated]);

    return hasAnimated;
};