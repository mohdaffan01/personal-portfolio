export interface ContactLink {
    href: string;
    label: string;
    className: string;
}

export const contactLinks: ContactLink[] = [
    {
        href: "mailto:mohdaffan338@gmail.com",
        label: "Email Me",
        className: "bg-gradient-to-r from-slate-200 via-zinc-300 to-slate-300 text-zinc-950 px-6 py-3 rounded-lg hover:from-slate-100 hover:to-zinc-200 hover:text-red-600 transition-all font-semibold shadow-md hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-105"
    },
    {
        href: "https://github.com/mohdaffan01",
        label: "Github",
        className: "border border-slate-700 bg-zinc-900 text-slate-300 px-6 py-3 rounded-lg hover:bg-zinc-800 hover:text-red-500 hover:border-red-500/60 transition-all font-medium"
    },
    {
        href: "https://www.linkedin.com/in/mohdaffan01/",
        label: "LinkedIn",
        className: "border border-slate-700 bg-zinc-900 text-slate-300 px-6 py-3 rounded-lg hover:bg-zinc-800 hover:text-red-500 hover:border-red-500/60 transition-all font-medium"
    }
];