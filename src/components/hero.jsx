// src/components/Hero.jsx
import { useState, useEffect } from "react";
import whiteCorset from "../assets/white-corset.jpg";

export function Hero() {
  const landingGallery = [whiteCorset]; // later add more images
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((prev) => (prev + 1) % landingGallery.length),
      5000
    );
    return () => clearInterval(interval);
  }, [landingGallery.length]);

  return (
    <section className="relative bg-black text-white min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* RIGHT: image layer, absolutely positioned */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[55%] lg:w-[60%]">
        {/* slideshow images */}
        {landingGallery.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className={`
              absolute inset-0
              w-full h-full
              object-cover object-center
              transition-opacity duration-[2000ms]
              ${index === current ? "opacity-100" : "opacity-0"}
            `}
          />
        ))}

        {/* dark tint over image */}
        <div className="absolute inset-0 bg-black/55" />

        {/* cursive tagline, lower right */}
        <p
          className="
            absolute bottom-16 right-10
            font-mladoulaise
            text-2xl md:text-3xl lg:text-4xl
            text-white
            text-right
            max-w-[60%]
          "
        >
          Timeless pieces to keep for a lifetime
        </p>
      </div>

      {/* LEFT: text layer, independent from image */}
      <div className="relative z-20 max-w-3xl px-6 md:px-16 py-24 md:py-40">
        <h1
          className="
            font-gloock
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            leading-tight
            whitespace-normal
          "
        >
          Exceptional Quality, Handcrafted Just for You
        </h1>
      </div>
    </section>
  );
}