import { useEffect, useState } from "react";

const PAYLOAD_URL =
  import.meta.env.VITE_PAYLOAD_URL?.replace(/\/$/, "") ||
  (import.meta.env.DEV ? "http://localhost:3000" : "");

function normalizeImage(doc) {
  const rawUrl = doc?.url;

  if (!rawUrl) return null;

  return {
    id: doc.id,
    category: doc.category?.trim() || "Uncategorized",
    alt: doc.alt?.trim() || doc.filename || "Gallery image",
    src: rawUrl.startsWith("http") ? rawUrl : `${PAYLOAD_URL}${rawUrl}`,
  };
}

async function fetchDocs(path) {
  if (!PAYLOAD_URL) {
    throw new Error("Gallery service is not configured.");
  }

  const response = await fetch(`${PAYLOAD_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json();
}

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [images, setImages] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadGallery() {
      try {
        setStatus("loading");
        setErrorMessage("");

        const galleryData = await fetchDocs(
          "/api/galleries?depth=2&limit=1&sort=-updatedAt",
        );
        const latestGallery = galleryData?.docs?.[0];
        let nextImages = (latestGallery?.photos || [])
          .map((photo) => normalizeImage(photo))
          .filter(Boolean);

        if (nextImages.length === 0) {
          const mediaData = await fetchDocs(
            "/api/media?limit=1000&sort=-updatedAt",
          );

          nextImages = (mediaData?.docs || [])
            .map((photo) => normalizeImage(photo))
            .filter(Boolean);
        }

        if (ignore) return;

        setImages(nextImages);
        setStatus("ready");
      } catch (error) {
        if (ignore) return;

        setImages([]);
        setStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Unable to load gallery images.",
        );
      }
    }

    loadGallery();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const categories = [
    "All",
    ...new Set(images.map((image) => image.category).filter(Boolean)),
  ];

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((image) => image.category === activeCategory);

  return (
    <section className="bg-black text-white px-6 py-12">
      <div className="max-w-6xl mx-auto mb-6">
        <h2 className="font-gloock text-2xl md:text-3xl mb-2">
          Previous Works
        </h2>
        <p className="text-sm text-[#888180]">
          A selection of bespoke corsets, gowns, and costumes crafted by hand.
        </p>
      </div>

      {categories.length > 1 && (
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-3 pb-6 md:pb-8">
          {categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={[
                  "px-4 py-2 text-sm rounded-full border transition-colors",
                  isActive
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-[#FEFAF3] border-[#888180] hover:border-white",
                ].join(" ")}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {status === "loading" && (
        <div className="max-w-6xl mx-auto rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-sm text-[#c8c1bd]">
          Loading gallery images from Payload...
        </div>
      )}

      {status === "error" && (
        <div className="max-w-6xl mx-auto rounded-3xl border border-[#7f4b4b] bg-[#2a1616] px-6 py-10 text-sm text-[#f6d7d7]">
          Gallery could not load from Payload. {errorMessage}
        </div>
      )}

      {status === "ready" && filteredImages.length === 0 && (
        <div className="max-w-6xl mx-auto rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-sm text-[#c8c1bd]">
          No images are in the selected gallery yet.
        </div>
      )}

      {filteredImages.length > 0 && (
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 min-[390px]:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {filteredImages.map((image) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImage(image)}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-[#15110f] text-left"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-300 group-hover:object-contain"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8 text-xs text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                View full image
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full size view of ${selectedImage.alt}`}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
        >
          <div
            className="relative flex h-full w-full items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-2xl text-white transition hover:bg-black"
              aria-label="Close full size image"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
