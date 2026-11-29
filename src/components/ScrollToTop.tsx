import React from "react";
import { ArrowUp } from "lucide-react";

interface ScrollToTopProps {
    showScrollTop: boolean;
}

const ScrollToTop: React.FC<ScrollToTopProps> = ({ showScrollTop }) => {
    const scrollToTop = (): void => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (!showScrollTop) return null;

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-8 right-8 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#faf7f0] text-[#ff7a18] shadow-lg transition-all duration-300 hover:scale-110 hover:border-[#ff7a18] hover:shadow-[0_0_20px_rgba(255,122,24,0.35)] cursor-pointer dark:border-[#323740] dark:bg-[#1e2228] dark:text-[#ff8a2b]"
        >
            <ArrowUp className="h-4 w-4" />
        </button>
    );
};

export default ScrollToTop;
