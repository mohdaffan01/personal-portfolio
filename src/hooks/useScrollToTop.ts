
import { useState, useEffect } from "react";

export const useScrollToTop = (): boolean => {
    const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

    useEffect(() => {
        //Add smooth scrolling to html element 
        document.documentElement.style.scrollBehavior = 'smooth';
        const handleScroll = (): void => {
            setShowScrollTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);

        return () =>{
            window.removeEventListener('scroll', handleScroll)
            //clean up smooth scroll on unmount
            document.documentElement.style.scrollBehavior = 'auto';
        }
    },[]);

    return showScrollTop;
};