import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { contactLinks } from '../data/contact';
import { AnimatedSections } from "../hooks/useIntersectionObserver";

interface ContactProps {
    hasAnimated: AnimatedSections;
}

const Contact: React.FC<ContactProps> = ({ hasAnimated }) => {
    const iconMap: Record<string, React.ReactNode> = {
        "Email Me": <Mail className="w-5 h-5 mr-2" />,
        "Github": <Github className="w-5 h-5 mr-2" />,
        "LinkedIn": <Linkedin className="w-5 h-5 mr-2" />,
    };

    const contactLinksWithIcons = contactLinks.map(link => ({
        ...link,
        icon: iconMap[link.label]
    }));

    return (
        <section id="contact" className="py-20 px-6 bg-black text-white border-t border-zinc-800/80">
            <div className="max-w-4xl mx-auto text-center">
                <div className={`transition-all duration-1000 delay-500 ${hasAnimated.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-extrabold mb-8 text-slate-200 tracking-tight">Let's Work Together</h2>
                    <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        I'm always interested in new opportunities and exciting projects.
                        Feel free to reach out if you'd like to collaborate or just say hello!
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
                        <a href={contactLinksWithIcons[0].href} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center w-full sm:w-auto ${contactLinksWithIcons[0].className}`}>
                            {contactLinksWithIcons[0].icon}
                            {contactLinksWithIcons[0].label}
                        </a>
                        <div className="flex gap-4 sm:gap-6 w-full sm:w-auto justify-center">
                            <a href={contactLinksWithIcons[1].href} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center flex-1 sm:flex-none ${contactLinksWithIcons[1].className}`}>
                                {contactLinksWithIcons[1].icon}
                                {contactLinksWithIcons[1].label}
                            </a>
                            <a href={contactLinksWithIcons[2].href} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center flex-1 sm:flex-none ${contactLinksWithIcons[2].className}`}>
                                {contactLinksWithIcons[2].icon}
                                {contactLinksWithIcons[2].label}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
