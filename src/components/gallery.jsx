import { useEffect, useMemo, useState } from "react";

const PAYLOAD_URL =
  import.meta.env.VITE_PAYLOAD_URL?.replace(/\/$/, "") ||
  (import.meta.env.DEV ? "http://localhost:3000" : "");

function imageSource(doc) {
  const rawUrl = doc?.url;

  return rawUrl
    ? rawUrl.startsWith("http")
      ? rawUrl
      : `${PAYLOAD_URL}${rawUrl}`
    : null;
}

function normalizeImage(doc, categories = []) {
  const src = imageSource(doc);

  if (!src) return null;

  return {
    alt: doc.alt?.trim() || doc.filename || "Gallery image",
    categories,
    id: doc.id,
    src,
  };
}

async function fetchDocs(path) {
  if (!PAYLOAD_URL) throw new Error("Gallery service is not configured.");

  const response = await fetch(`${PAYLOAD_URL}${path}`);

  if (!response.ok) throw new Error(`Request failed with ${response.status}`);

  return response.json();
}

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [categories, setCategories] = useState([]);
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

        const [categoryData, assignmentData, mediaData] = await Promise.all([
          fetchDocs("/api/categories?depth=0&limit=100&sort=name"),
          fetchDocs("/api/image-categories?depth=0&limit=1000"),
          fetchDocs("/api/media?depth=0&limit=1000&sort=-updatedAt"),
        ]);

        const categoryList = categoryData?.docs || [];
        const categoryNames = new Map(
          categoryList.map((category) => [String(category.id), category.name]),
        );
        const categoriesByImage = new Map();

        (assignmentData?.docs || []).forEach((assignment) => {
          const imageID = String(assignment.image);
          const categoryName = categoryNames.get(String(assignment.category));

          if (!categoryName) return;

          categoriesByImage.set(imageID, [
            ...(categoriesByImage.get(imageID) || []),
            categoryName,
          ]);
        });

        const nextImages = (mediaData?.docs || [])
          .map((photo) =>
            normalizeImage(photo, categoriesByImage.get(String(photo.id)) || []),
          )
          .filter(Boolean);
        const nextCategories = categoryList.map((category) => {
          const name = category.name;
          const coverImage = nextImages.find((image) => image.categories.includes(name));

          return {
            coverImage,
            id: category.id,
            name,
            photoCount: nextImages.filter((image) => image.categories.includes(name)).length,
          };
        });

        if (ignore) return;

        setCategories(nextCategories);
        setImages(nextImages);
        setStatus("ready");
      } catch (error) {
        if (ignore) return;

        setCategories([]);
        setImages([]);
        setStatus("error");
        setErrorMessage(
          error instanceof Error ? error.message : "Unable to load gallery images.",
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

  const filteredImages = useMemo(
    () =>
      activeCategory
        ? images.filter((image) => image.categories.includes(activeCategory.name))
        : [],
    [activeCategory, images],
  );

  return (
    <section className="bg-black px-6 py-12 text-white">
      <div className="mx-auto mb-8 max-w-5xl">
        <h2 className="mb-2 font-gloock text-2xl md:text-3xl">Previous Works</h2>
        <p className="text-sm text-[#888180]">
          A selection of bespoke corsets, gowns, and costumes crafted by hand.
        </p>
      </div>

      {status === "loading" && (
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-sm text-[#c8c1bd]">
          Loading gallery categories from Payload...
        </div>
      )}

      {status === "error" && (
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#7f4b4b] bg-[#2a1616] px-6 py-10 text-sm text-[#f6d7d7]">
          Gallery could not load from Payload. {errorMessage}
        </div>
      )}

      {status === "ready" && !activeCategory && (
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category)}
              className="group relative flex min-h-40 overflow-hidden rounded-xl border border-white/10 bg-[#15110f] text-left transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-48"
            >
              {category.coverImage ? (
                <img
                  src={category.coverImage.src}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-70"
                />
              ) : (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(208,171,121,0.24),_transparent_55%)]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/20" />
              <div className="relative flex w-full flex-col justify-end p-6 sm:p-8">
                <span className="font-gloock text-3xl sm:text-4xl">{category.name}</span>
                <span className="mt-2 text-sm text-white/70">
                  {category.photoCount} {category.photoCount === 1 ? "image" : "images"}
                </span>
              </div>
            </button>
          ))}
          {categories.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-sm text-[#c8c1bd]">
              No categories have been created yet.
            </div>
          )}
        </div>
      )}

      {status === "ready" && activeCategory && (
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className="mb-6 text-sm text-[#c8c1bd] transition hover:text-white"
          >
            ← All categories
          </button>
          <h3 className="mb-6 font-gloock text-3xl">{activeCategory.name}</h3>

          {filteredImages.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-sm text-[#c8c1bd]">
              No images are in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 min-[390px]:grid-cols-3 sm:gap-3 lg:grid-cols-4">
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
