export interface ContactLink {
    href: string;
    label: string;
    className: string;
}

export const contactLinks: ContactLink[] = [
    {
        href: "mailto:mohdaffan338@gmail.com",
        label: "Email Me",
        className: "bg-zinc-900 text-white dark:bg-gradient-to-r dark:from-slate-200 dark:via-zinc-300 dark:to-slate-300 dark:text-zinc-950 px-6 py-3 rounded-lg hover:bg-zinc-800 dark:hover:from-slate-100 dark:hover:to-zinc-200 hover:text-red-500 dark:hover:text-red-600 transition-all font-semibold shadow-md hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-105"
    },
    {
        href: "https://github.com/mohdaffan01",
        label: "Github",
        className: "border border-zinc-300 dark:border-slate-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-slate-300 px-6 py-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-red-500 hover:border-red-500/60 transition-all font-medium"
    },
    {
        href: "https://www.linkedin.com/in/mohdaffan01/",
        label: "LinkedIn",
        className: "border border-zinc-300 dark:border-slate-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-slate-300 px-6 py-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-red-500 hover:border-red-500/60 transition-all font-medium"
    }
];