import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import corsetPortrait from "../assets/mono1.jpg";
import atelierDetail from "../assets/mono3.jpg";
import sketch from "../assets/Corset_drawing.png";
import creatingPiece from "../assets/create_corset.png";
import ivoryCorset from "../assets/white 3.jpg";

const processSteps = [
  {
    title: "Drafting and Design",
    description:
      "Sketches, silhouettes, and construction choices are shaped around your vision from the very beginning.",
    image: sketch,
  },
  {
    title: "Creating Your Piece",
    description:
      "Patterning, fabric selection, and hand-built structure come together with couture-level attention to detail.",
    image: creatingPiece,
  },
  {
    title: "Final Fittings",
    description:
      "Every adjustment is made with precision so the final piece feels secure, flattering, and effortless.",
    image: atelierDetail,
  },
];

const heroBackgrounds = [corsetPortrait, ivoryCorset];

const highlights = [
  "Bridal, editorial, costume, and special event corsetry",
  "One-on-one design guidance from first sketch to final fitting",
  "Heirloom-minded construction with refined finishing",
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroBackgrounds.length);
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveHighlight((current) => (current + 1) % highlights.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveProcessStep((current) => (current + 1) % processSteps.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          {heroBackgrounds.map((image, index) => (
            <div
              key={image}
              className={[
                "absolute inset-0 bg-cover bg-center transition-all duration-[2200ms] ease-out",
                index === activeSlide
                  ? "scale-100 opacity-100"
                  : "scale-105 opacity-0",
              ].join(" ")}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,8,7,0.94)_0%,rgba(10,8,7,0.82)_42%,rgba(10,8,7,0.54)_72%,rgba(10,8,7,0.82)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(208,171,121,0.24),transparent_28%),radial-gradient(circle_at_82%_24%,rgba(255,248,237,0.1),transparent_18%),linear-gradient(180deg,rgba(18,13,10,0.24),rgba(12,10,8,0.62)_70%,rgba(12,10,8,0.96)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,246,232,0.6)] to-transparent" />

        <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-end px-5 pb-18 pt-12 sm:px-6 sm:pb-22 lg:px-8 lg:pb-24 lg:pt-18">
          <div className="max-w-4xl">
            <p className="font-prompt text-xs uppercase tracking-[0.42em] text-[rgba(247,239,228,0.72)]">
              Bespoke Corsetry Studio
            </p>

            <h1 className="mt-6 max-w-4xl font-cinzel text-[1.75rem] leading-[0.94] text-[var(--text-primary)] drop-shadow-[0_10px_36px_rgba(0,0,0,0.42)] sm:text-[2.1rem] lg:text-[4.2rem]">
              Corsets designed to feel timeless, feminine, and unforgettable.
            </h1>

            <div className="relative mt-8 h-28 max-w-3xl sm:h-24">
              {highlights.map((item, index) => (
                <p
                  key={item}
                  className={[
                    "absolute inset-0 font-unna text-xl leading-8 text-[rgba(247,239,228,0.88)] transition-all duration-700 sm:text-[1.32rem]",
                    index === activeHighlight
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0",
                  ].join(" ")}
                >
                  {item}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3.5 font-prompt text-sm uppercase tracking-[0.2em] text-[var(--page-bg)] shadow-[0_16px_40px_rgba(0,0,0,0.28)] transition hover:brightness-105"
              >
                View Gallery
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/12 px-7 py-3.5 font-prompt text-sm uppercase tracking-[0.2em] text-[var(--text-primary)] backdrop-blur-[2px] transition hover:bg-white/10"
              >
                Book a Consultation
              </Link>
            </div>

          </div>
          <div className="pointer-events-none absolute bottom-16 right-6 hidden max-w-xs lg:block">
            <p className="font-prompt text-xs uppercase tracking-[0.42em] text-[rgba(247,239,228,0.52)]">
              Signature
            </p>
            <p className="mt-4 font-gloock text-4xl leading-[0.96] text-[rgba(247,239,228,0.92)] drop-shadow-[0_8px_28px_rgba(0,0,0,0.3)]">
              Timeless pieces to keep for a lifetime.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-gloock text-[2rem] leading-none text-[var(--text-primary)] sm:text-[2.4rem]">
            Our Process
          </h2>

          <div className="mt-7 grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="relative overflow-hidden">
                <div className="relative aspect-[4/3] min-h-[15rem] sm:min-h-[19rem]">
                  {processSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className={[
                        "absolute inset-0 flex items-center justify-center bg-[var(--panel-bg)] p-4 transition-all duration-700",
                        index === activeProcessStep
                          ? "opacity-100"
                          : "pointer-events-none opacity-0",
                      ].join(" ")}
                    >
                      <img
                        src={step.image}
                        alt={step.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 via-black/25 to-transparent px-4 pb-4 pt-8">
                  <div className="flex gap-2">
                    {processSteps.map((step, index) => (
                      <button
                        key={step.title}
                        type="button"
                        onClick={() => setActiveProcessStep(index)}
                        aria-label={`Show ${step.title}`}
                        className={[
                          "h-2.5 rounded-full transition-all",
                          index === activeProcessStep
                            ? "w-8 bg-[var(--accent)]"
                            : "w-2.5 bg-white/45 hover:bg-white/70",
                        ].join(" ")}
                      />
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveProcessStep(
                          (activeProcessStep - 1 + processSteps.length) %
                            processSteps.length
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/25 font-prompt text-lg text-[var(--text-primary)] transition hover:bg-white/10"
                      aria-label="Previous process image"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveProcessStep(
                          (activeProcessStep + 1) % processSteps.length
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/25 font-prompt text-lg text-[var(--text-primary)] transition hover:bg-white/10"
                      aria-label="Next process image"
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-l border-[var(--border-soft)] pl-0 lg:pl-6">
              <p className="font-prompt text-xs uppercase tracking-[0.34em] text-[var(--accent)]">
                Step 0{activeProcessStep + 1}
              </p>
              <h3 className="mt-3 font-gloock text-[2rem] leading-tight text-[var(--text-primary)] sm:text-[2.2rem]">
                {processSteps[activeProcessStep].title}
              </h3>
              <p className="mt-4 font-unna text-base leading-7 text-[var(--text-soft)] sm:text-lg">
                {processSteps[activeProcessStep].description}
              </p>

              <div className="mt-6 space-y-2 border-t border-[var(--border-soft)] pt-5">
                {processSteps.map((step, index) => (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveProcessStep(index)}
                    className={[
                      "flex w-full items-center justify-between border-b border-[rgba(247,239,228,0.08)] py-2.5 text-left transition-colors",
                      index === activeProcessStep
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-soft)] hover:text-[var(--accent)]",
                    ].join(" ")}
                  >
                    <span className="font-unna text-lg sm:text-xl">{step.title}</span>
                    <span className="font-prompt text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">
                      0{index + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <div className="flex items-center gap-4 text-[rgba(247,239,228,0.62)]">
            <span className="h-px flex-1 bg-[rgba(247,239,228,0.16)]" />
            <span className="font-unna text-lg sm:text-xl">❥</span>
          </div>
          <p className="font-prompt text-xs uppercase tracking-[0.38em] text-[var(--text-muted)]">
            Start Your Piece
          </p>
          <h2 className="mt-4 font-gloock text-4xl text-[var(--text-primary)] sm:text-5xl">
            Ready to create something bespoke?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-unna text-xl leading-8 text-[var(--text-soft)]">
            Share your vision, event, or inspiration and we&apos;ll guide you toward a
            piece that feels personal from the first fitting onward.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-[var(--accent)] bg-transparent px-8 py-3.5 font-prompt text-sm uppercase tracking-[0.2em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            Contact Appolonie
          </Link>
        </div>
      </section>
    </main>
  );
}
