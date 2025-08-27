'use client';
import { storyblokEditable } from "@storyblok/react";

export default function Reverse_grid({ blok }) {
  console.log(blok)
  return (
    
    <section
      {...storyblokEditable(blok)}
      className="bg-white text-teal-900 flex py-30 justify-center"
    > <img className="w-55 h-70 mr-20 rounded-lg shadow-lg" src={`${blok.image.filename}`} alt="Bild på sigge">
      </img>
      <div className="flex flex-col w-75 gap-5">
      <p className="text-base">{blok.headline}</p>
      <p className="font-extrabold text-3xl ">{blok.title}</p>
      <p>{blok.description}</p>
      </div>
     
    </section>
  );
}
