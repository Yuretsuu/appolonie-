// src/components/Gallery.jsx
import { useState } from "react";

// 1) List all your images + optional categories
const IMAGES = [
  { file: "GreenRoom-4.JPG", category: "Custom" },
  { file: "GreenRoom-7.JPG", category: "Custom" },
  { file: "GreenRoom-14.JPG", category: "Custom" },
  { file: "GreenRoom-17.JPG", category: "Custom" },
  { file: "GreenRoom-20.JPG", category: "Custom" },
  { file: "GreenRoom-21.JPG", category: "Custom" },
  { file: "GreenRoom-28.JPG", category: "Custom" },
  { file: "GreenRoom-35.JPG", category: "Custom" },
  { file: "GreenRoom-47.JPG", category: "Custom" },
  { file: "GreenRoom-48.JPG", category: "Custom" },
  { file: "GreenRoom-53.JPG", category: "Custom" },
  { file: "GreenRoom-63.JPG", category: "Custom" },
  { file: "GreenRoom-67.JPG", category: "Custom" },
  { file: "GreenRoom-72.JPG", category: "Custom" },
  { file: "GreenRoom-76.JPG", category: "Custom" },
  { file: "GreenRoom-78.JPG", category: "Custom" },
  { file: "GreenRoom-86.JPG", category: "Custom" },

  { file: "Hades-1.JPG", category: "Costume" },
  { file: "Jasmine-2.JPG", category: "Costume" },
  { file: "Megara-1.JPG", category: "Costume" },
  { file: "Merida-3.JPG", category: "Costume" },
  { file: "Mulan-1.JPG", category: "Costume" },
  { file: "Rapunzel-4.JPG", category: "Costume" },
  { file: "SnowWhite-1.JPG", category: "Costume" },
  { file: "IMG_6575.PNG", category: "Costume" },
];

// 2) Build category list from the data
const CATEGORIES = ["All", ...new Set(IMAGES.map((img) => img.category))];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter images
  const filteredImages =
    activeCategory === "All"
      ? IMAGES
      : IMAGES.filter((img) => img.category === activeCategory);

  // Always 4 columns
  const NUM_COLUMNS = 4;
  const columns = Array.from({ length: NUM_COLUMNS }, () => []);

  // Funnel images into columns 0–3 in order
  filteredImages.forEach((img, index) => {
    const colIndex = index % NUM_COLUMNS;
    columns[colIndex].push(img);
  });

  return (
    <section className="bg-black text-white px-6 py-12">
      {/* Section heading */}
      <div className="max-w-6xl mx-auto mb-6">
        <h2 className="font-gloock text-2xl md:text-3xl mb-2">
          Previous Works
        </h2>
        <p className="text-sm text-[#888180]">
          A selection of bespoke corsets, gowns, and costumes crafted by hand.
        </p>
      </div>

      {/* Filter buttons */}
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-3 pb-6 md:pb-8">
        {CATEGORIES.map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={[
                "px-4 py-2 text-sm rounded-full border transition-colors",
                isActive
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-[#FEFAF3] border-[#888180] hover:border-white",
              ].join(" ")}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Masonry grid */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4">
        {columns.map((col, colIndex) => {
          // big for columns 0 and 2, small for 1 and 3
          const isBig = colIndex === 0 || colIndex === 2;

          // optional: skip completely empty columns
          if (col.length === 0) return null;

          return (
            <div
              key={colIndex}
              className={`
                flex flex-col gap-4
                w-full
                md:min-w-0
                ${isBig ? "md:flex-[1.05]" : "md:flex-[0.95]"}
              `}
            >
              {col.map((img) => (
                <img
                  key={img.file}
                  src={`/gallery/${img.file}`}
                  alt={img.file}
                  loading="lazy"
                  className="w-full h-auto rounded-lg object-cover"
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}