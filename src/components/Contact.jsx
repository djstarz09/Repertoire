
import { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  Linkedin,
  Github
} from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "loading") return;

    setStatus("loading");

    try {
      const response = await fetch(
        "https://formspree.io/f/xoedogpn",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            ...formData,
            _replyto: formData.email
          })
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          message: ""
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    }
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "jaganathdakkata514@gmail.com",
      href: "mailto:jaganathdakkata514@gmail.com"
    },
    {
      icon: Phone,
      label: "+91 9492635852",
      href: "tel:+919492635852"
    },
    {
      icon: Linkedin,
      label: "LinkedIn profile",
      href: "https://www.linkedin.com/",
      external: true
    },
    {
      icon: Github,
      label: "GitHub profile",
      href: "https://github.com/djstarz09",
      external: true
    }
  ];

  return (
    <section
      id="contact"
      className="relative bg-slate-50 px-5 py-20 text-slate-900 dark:bg-[#050817] dark:text-white sm:px-8"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-500">
            06 / Contact
          </p>

          <h2 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let's build something useful.
          </h2>

          <p className="max-w-3xl text-base leading-8 text-slate-500 dark:text-slate-400 sm:text-lg">
            Looking for an entry-level AI/ML opportunity where I can
            contribute, learn quickly and ship real systems.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left Contact Information Card */}
          <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-[#0b1020] sm:p-10">

            <h3 className="mb-4 text-2xl font-bold">
              Get in touch
            </h3>

            <p className="mb-9 leading-7 text-slate-500 dark:text-slate-400">
              Hyderabad preferred. Also open to opportunities in
              Bengaluru, Chennai and Pune.
            </p>

            <div className="space-y-3">
              {contactLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="flex min-h-[61px] items-center gap-4 rounded-xl border border-slate-200 px-4 py-4 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:bg-blue-500/5 dark:border-slate-800 dark:text-slate-300 dark:hover:border-blue-500"
                  >
                    <Icon
                      size={20}
                      className="shrink-0 text-slate-500 dark:text-slate-300"
                    />

                    <span className="break-all">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Contact Form Card */}
          <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-[#0b1020] sm:p-10">

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 dark:border-slate-800 dark:bg-[#070b19] dark:text-white dark:placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 dark:border-slate-800 dark:bg-[#070b19] dark:text-white dark:placeholder:text-slate-600"
                  />
                </div>

              </div>

              {/* Message */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity..."
                  rows={6}
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 dark:border-slate-800 dark:bg-[#070b19] dark:text-white dark:placeholder:text-slate-600"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading"
                  ? "Sending..."
                  : "Send Message"}

                <Send size={18} />
              </button>

              {/* Success Message */}
              {status === "success" && (
                <p
                  role="status"
                  className="flex items-center gap-2 text-sm text-green-500"
                >
                  <CheckCircle2 size={18} />
                  Message sent successfully! Thank you for contacting me.
                </p>
              )}

              {/* Error Message */}
              {status === "error" && (
                <p
                  role="alert"
                  className="flex items-center gap-2 text-sm text-red-500"
                >
                  <AlertCircle size={18} />
                  Unable to send your message. Please try again.
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
