import { storyblokEditable } from "@storyblok/react/rsc";
import ServerComponent from "./ServerComponent";

export default function Feature({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="feature shadow-md p-15 rounded-md m-20 bg-amber-100 flex  "
    >

        <div >
          <p className="text-green-400 text-base">{blok.headline}</p>
          <p className="text-green-800 font-extrabold text-2xl">{blok.title}</p>
          <p className="text-green-900 text-base">{blok.description}</p>
        </div>

        <img className="w-50 h-50 ml-35" src={`${blok.image.filename}`} alt="Oops här saknas det en bild"></img>

    </section>


  );
}
