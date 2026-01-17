// src/components/Contact.jsx
import bgImg from "../assets/contact-corset.png"
export function Contact() {
  return (
    <section
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
         `url(${bgImg})`,
      }}
    >
      {/* Overlay */}
      <div className="flex flex-col min-h-screen bg-black/60">
        <div className="container flex flex-col flex-1 px-6 py-12 mx-auto">
          <div className="flex-1 lg:flex lg:items-center lg:-mx-6">
            {/* Text / Social column */}
            <div className="text-white lg:w-1/2 lg:mx-6">
              <h1 className="text-2xl font-semibold capitalize lg:text-3xl">
                "Custom" Corsets and Costumes
              </h1>

              <p className="max-w-xl mx-auto mt-8 text-gray-200">
                With more than 10 years of experience, Heather will bring your dream corset to life. 
                She takes your measurements with care, 
                helps you choose beautiful high-quality materials, and stays involved through every step — 
                from design sketches to the final fitting. 
                Heather works within your budget and makes sure you feel confident and delighted with your finished piece.
              </p>

              <div className="mt-8">
                <h3 className="text-gray-300">Connect with us on Instagram!</h3>

                <div className="flex mt-4 -mx-1.5">
                  {/* Instagram*/}
                  <a
                    className="mx-1.5 text-white transition-colors duration-300 transform hover:text-blue-500"
                    href="#"
                  >
                    <svg
                      className="w-8 h-8 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M18.6668 6.67334C18.0002 7.00001 17.3468 7.13268 16.6668 7.33334C15.9195 6.49001 14.8115 6.44334 13.7468 6.84201C12.6822 7.24068 11.9848 8.21534 12.0002 9.33334V10C9.83683 10.0553 7.91016 9.07001 6.66683 7.33334C6.66683 7.33334 3.87883 12.2887 9.3335 14.6667C8.0855 15.498 6.84083 16.0587 5.3335 16C7.53883 17.202 9.94216 17.6153 12.0228 17.0113C14.4095 16.318 16.3708 14.5293 17.1235 11.85C17.348 11.0351 17.4595 10.1932 17.4548 9.34801C17.4535 9.18201 18.4615 7.50001 18.6668 6.67268V6.67334Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="mt-12 lg:w-1/2 lg:mx-6">
              <div className="w-full px-8 py-10 mx-auto overflow-hidden bg-[#303030]/30 shadow-2xl rounded-xl backdrop-blur-sm lg:max-w-xl">
                <h1 className="text-xl font-medium text-[#FEFAF3]">
                  Send Us a Message!
                </h1>

                <p className="mt-2 text-[#D7D7D7]">
                  We&apos;d love to hear from you. 
                </p>

                <form
                  className="mt-6 space-y-6"
                  method="POST"
                  action="https://formspree.io/f/xvgdovbo"
                >
                  {/* Full name */}
                  <div>
                    <label className="block mb-2 text-sm text-[#FEFAF3]">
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
                    <label className="block mb-2 text-sm text-[#FEFAF3]">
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
                    <label className="block mb-2 text-sm text-[#FEFAF3]">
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
                      w-full px-6 py-3 text-sm font-medium tracking-wide
                      text-black
                      bg-[#FEFAF3]
                      rounded-md
                      capitalize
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