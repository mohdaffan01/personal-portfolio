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
        <button onClick={scrollToTop} className="fixed bottom-8 right-8 bg-zinc-900 text-slate-200 border border-slate-700 p-3 rounded-full hover:bg-zinc-800 hover:text-red-500 hover:border-red-500/60 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all duration-300 shadow-xl cursor-pointer hover:scale-110 z-50">
            <ArrowUp className="w-5 h-5" />
        </button>
    );
};

export default ScrollToTop;
