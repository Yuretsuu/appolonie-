// src/components/Contact.jsx
import heroImage from "../assets/mono1.jpg";

export function Contact() {
  return (
    <section
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Overlay */}
      <div className="flex min-h-screen flex-col bg-[rgba(10,8,7,0.78)]">
        <div className="container mx-auto flex flex-1 flex-col px-6 py-12">
          <div className="flex-1 lg:flex lg:items-center lg:-mx-6">
            {/* Text / Social column */}
            <div className="text-[var(--text-primary)] lg:mx-6 lg:w-1/2">
              <p className="font-prompt text-xs uppercase tracking-[0.42em] text-[rgba(247,239,228,0.72)]">
                Bespoke Corsetry Studio
              </p>
              <h1 className="mt-5 font-cinzel text-3xl leading-[0.98] sm:text-4xl lg:text-5xl">
                Custom Corsets and Costumes
              </h1>

              <p className="mt-8 max-w-xl font-unna text-xl leading-8 text-[var(--text-soft)]">
                With more than 10 years of experience, Heather will bring your dream corset to life. 
                She takes your measurements with care, 
                helps you choose beautiful high-quality materials, and stays involved through every step — 
                from design sketches to the final fitting. 
                Heather works within your budget and makes sure you feel confident and delighted with your finished piece.
              </p>

              <div className="mt-8">
                <h3 className="font-prompt text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">
                  Dm Us on Instagram!
                </h3>

                <div className="flex mt-4 -mx-1.5">
                  <a
                    aria-label="Follow Appolonie on Instagram"
                    className="mx-1.5 text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent)]"
                    href="https://www.instagram.com/apolloniecorsets/?hl=en"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <svg
                      className="w-8 h-8 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="mt-12 lg:w-1/2 lg:mx-6">
              <div className="mx-auto w-full overflow-hidden rounded-xl bg-[#303030]/30 px-8 py-10 shadow-2xl backdrop-blur-sm lg:max-w-xl">
                <h2 className="font-gloock text-3xl text-[#FEFAF3]">
                  Send Us a Message!
                </h2>

                <p className="mt-2 font-unna text-lg text-[#D7D7D7]">
                  We&apos;d love to hear from you. 
                </p>

                <form
                  className="mt-6 space-y-6"
                  method="POST"
                  action="https://formspree.io/f/xvgdovbo"
                >
                  {/* Full name */}
                  <div>
                    <label className="mb-2 block font-prompt text-xs uppercase tracking-[0.18em] text-[#FEFAF3]">
                      Full Name
                    </label>
                    <input
                      name="Name"
                      type="text"
                      placeholder="John Doe"
                      required
                      className="
                        block w-full px-5 py-3
                        bg-[#4D4D4D]
                        text-[#FEFAF3]
                        placeholder-[#888180]
                        caret-[#FEFAF3]
                        border border-[#888180]/40
                        rounded-md
                        focus:border-[#FEFAF3]
                        focus:ring focus:ring-[#FEFAF3]/40
                        focus:outline-none
                      "
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block font-prompt text-xs uppercase tracking-[0.18em] text-[#FEFAF3]">
                      Email address
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="johndoe@example.com"
                      required
                      className="
                        block w-full px-5 py-3
                        bg-[#4D4D4D]
                        text-[#FEFAF3]
                        placeholder-[#888180]
                        caret-[#FEFAF3]
                        border border-[#888180]/40
                        rounded-md
                        focus:border-[#FEFAF3]
                        focus:ring focus:ring-[#FEFAF3]/40
                        focus:outline-none
                      "
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-2 block font-prompt text-xs uppercase tracking-[0.18em] text-[#FEFAF3]">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      placeholder="Message"
                      className="
                        block w-full h-32 md:h-48 px-5 py-3
                        bg-[#4D4D4D]
                        text-[#FEFAF3]
                        placeholder-[#888180]
                        caret-[#FEFAF3]
                        border border-[#888180]/40
                        rounded-md
                        focus:border-[#FEFAF3]
                        focus:ring focus:ring-[#FEFAF3]/40
                        focus:outline-none
                      "
                    />
                  </div>

                  <button
                    type="submit"
                    className="
                      w-full px-6 py-3 font-prompt text-sm uppercase tracking-[0.2em]
                      text-black
                      bg-[#FEFAF3]
                      rounded-md
                      transition-colors duration-300 transform
                      hover:bg-[#f3e8cf]
                      focus:outline-none focus:ring focus:ring-[#FEFAF3]/60
                    "
                  >
                    Send message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
