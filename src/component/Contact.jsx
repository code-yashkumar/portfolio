import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message:
          "Contact form isn't configured yet. Please email me directly at working.yashkumar@gmail.com.",
      });
      return;
    }

    setSending(true);
    setStatus({ type: "", message: "" });

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatus({
          type: "success",
          message: "Message sent! I'll get back to you soon.",
        });
        formRef.current.reset();
      })
      .catch((error) => {
        console.error(error);
        setStatus({
          type: "error",
          message:
            "Failed to send message. Please try again or email working.yashkumar@gmail.com.",
        });
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <section className="bg-black text-white py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-14 sm:mb-20 px-4">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl italic font-light glow-text">
          Get in <span className="italic">touch</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base glow-text">
          Whether you have a project in mind, a question, or are looking to hire a
          developer, I'd love to hear from you.
        </p>
      </div>

      {/* Content Wrapper */}
      <div className="max-w-6xl mx-auto px-4">
        <div
          className="
            grid grid-cols-1 md:grid-cols-2
            gap-10 lg:gap-12
            rounded-2xl
            p-6 sm:p-8 lg:p-10
          "
          style={{
            background: "rgba(15,15,15,0.8)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            boxShadow:
              "inset 0 1px 2px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.5)",
          }}
        >
          {/* Left: Info */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6 glow-text">
              Let's build something meaningful
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
              Whether you're looking to build a product, hire a developer, or simply
              have a question, I'd love to hear from you.
            </p>

            <div className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base">
              <p>
                <span className="text-white font-medium">Email:</span>{" "}
                <a
                  href="mailto:working.yashkumar@gmail.com"
                  className="hover:text-white transition"
                >
                  working.yashkumar@gmail.com
                </a>
              </p>
              <p>
                <span className="text-white font-medium">Location:</span>{" "}
                India (Remote-friendly)
              </p>
              <p>
                <span className="text-white font-medium">Availability:</span>{" "}
                Monday – Friday, 10am – 7pm IST
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="space-y-5 sm:space-y-6"
          >
            <div>
              <label className="block text-xs sm:text-sm text-gray-400 mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="from_name"
                placeholder="Phineas Horton"
                required
                className="
                  w-full rounded-lg
                  bg-white/5 border border-white/10
                  px-4 py-3
                  text-white placeholder-gray-500
                  focus:outline-none focus:border-white/30
                  text-sm sm:text-base
                "
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm text-gray-400 mb-2">
                Your Email Address
              </label>
              <input
                type="email"
                name="from_email"
                placeholder="name@example.com"
                required
                className="
                  w-full rounded-lg
                  bg-white/5 border border-white/10
                  px-4 py-3
                  text-white placeholder-gray-500
                  focus:outline-none focus:border-white/30
                  text-sm sm:text-base
                "
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm text-gray-400 mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project, timeline, or how I can help..."
                required
                className="
                  w-full rounded-lg
                  bg-white/5 border border-white/10
                  px-4 py-3
                  text-white placeholder-gray-500
                  focus:outline-none focus:border-white/30
                  resize-none
                  text-sm sm:text-base
                "
              />
            </div>

            {status.message && (
              <p
                className={`text-sm ${
                  status.type === "success" ? "text-green-400" : "text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="
                w-full sm:w-auto
                bg-white text-black
                text-sm sm:text-base
                px-6 py-3
                rounded-lg
                transition hover:bg-gray-200
                disabled:opacity-60 disabled:cursor-not-allowed
              "
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;