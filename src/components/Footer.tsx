import React from "react";

const Footer: React.FC = () => {
    return (
        <footer className="border-t border-[#ddd6c8] bg-transparent py-8 px-6 dark:border-[#22262c]">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row">
                <p className="font-mono text-xs tracking-wide text-[#78716c] dark:text-[#7c828d]">
                    © 2025 Mohd Affan. Built with React &amp; TypeScript.
                </p>
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#78716c] uppercase dark:text-[#6b7280]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a18] shadow-[0_0_6px_#ff7a18]" />
                    <span>ALL SYSTEMS OPERATIONAL</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
