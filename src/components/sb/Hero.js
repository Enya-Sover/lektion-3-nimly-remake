'use client';
import { storyblokEditable } from "@storyblok/react";
import { Globe } from "lucide-react";

import { useState } from "react";

export default function Hero({ blok }) {

    const heroClasses = `h-[85vh] bg-amber-400/25 p-10 bg-cover flex flex-col justify-between bg-fixed`;
    const colorMap = {
        red: "text-red-500",
        blue: "text-blue-500",
        black: "text-black",
        green: "text-green-500",
        white: "text-white"
    };
    const sizeMap = {
        small: "text-base",
        medium: "text-xl",
        large: "text-3xl",
        xl: "text-5xl",
    };
    const languages = ["Sv", "En", "Dk"]
    const [showText, setShowText] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState("");

    const mouseOver = () => setShowText(true);

    const changeLanguage = (language) => {
        setCurrentLanguage(language)
        setShowText(false)
    }
    console.log("showtext:", showText)
    return (
        <section {...storyblokEditable(blok)} onClick={()=>setShowText(false)} className={heroClasses} style={{
            backgroundImage: `url(${blok?.background_image?.filename})`
        }}>
            <div className="flex justify-between">
                <h1 className={`font-poppins font-extrabold mt-10 ${colorMap[blok.text_color]} ${sizeMap[blok.text_size]}`}>
                    {blok.title}
                </h1>
                <section className="flex flex-col items-end ">
                    <div className="font-poppins text-sm flex text-gray-200 rounded cursor-pointer" onMouseOver={mouseOver} >{currentLanguage || "Sv "} <Globe className="w-7 h-7 p-1" />
                    </div>
                    <div className="flex gap-4 gap-y-10 py-3">
                        {blok.links.map(link => (
                            <a className="font-bold" key={link._uid} href={link.link.url}>
                                {link.title}
                            </a>
                        ))}
                    </div>
                    {showText && <div className="mb-2 bg-emerald-400 px-2 py-1 rounded cursor-pointer">
                        {showText &&
                            languages.map((language, i) => <p key={i} onClick={() => changeLanguage(language)}>{language}</p>)}
                    </div>}
                </section>
            </div>
            <h4 className={`font-poppins font-extrabold ${sizeMap[blok.description_size]}`}>
                {blok.description}
            </h4>

        </section>
    )
}