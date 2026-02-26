"use client";

import Image from "next/image";
import { useState } from "react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxPfscUjvAvXW5h0S8usquNcqE_FoVbU2UKDnHUpohlPmvclqAtxSptVpTssHoqgsnc/exec";

export default function Home() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const params = new URLSearchParams();
    data.forEach((value, key) => params.append(key, value.toString()));

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: params.toString(),
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        mode: "no-cors",
      });
      setFormStatus("sent");
      form.reset();
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/tomato.jpg"
              alt="TomatoLabs"
              width={40}
              height={40}
            />
            <span className="text-sm font-semibold text-gray-900 tracking-wide">
              TomatoLabs
            </span>
          </div>
          <nav className="hidden sm:flex gap-6 text-sm text-gray-500">
            <a href="#what-we-do" className="hover:text-tomato transition">
              Services
            </a>
            <a href="#contact" className="hover:text-tomato transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-tomato text-white py-24 sm:py-32 px-6 relative overflow-hidden">
        <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-white/5" />
        <div className="absolute -left-20 -bottom-20 w-[300px] h-[300px] rounded-full bg-white/5" />

        <div className="max-w-4xl mx-auto w-full relative z-10">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
            Technology
            <br />
            &amp; IP Advisory
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 max-w-xl leading-relaxed font-light">
            Strategic consulting for tech firms on critical matters, complex
            deals, and intellectual property.
          </p>
          <div className="mt-10 flex gap-4">
            <a
              href="#what-we-do"
              className="bg-white text-tomato font-semibold px-8 py-3.5 rounded-full hover:bg-gray-100 transition text-sm tracking-wide"
            >
              Learn more
            </a>
            <a
              href="#contact"
              className="border border-white/40 text-white font-medium px-8 py-3.5 rounded-full hover:bg-white/10 transition text-sm tracking-wide"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* What we do — high contrast cards */}
      <section id="what-we-do" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-tomato mb-4">
            What we do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-16 max-w-lg">
            Deep expertise where it matters most
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-950 text-white rounded-2xl p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="w-10 h-10 rounded-full bg-tomato flex items-center justify-center mb-6 text-lg font-bold">
                  01
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Technology &amp; IP Consulting
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Advisory for tech firms on critical and specialized matters —
                  intellectual property, emerging tech, and complex deal
                  orchestration.
                </p>
              </div>
            </div>

            <div className="bg-tomato text-white rounded-2xl p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-6 text-lg font-bold">
                  02
                </div>
                <h3 className="text-xl font-bold mb-3">Startup Investment</h3>
                <p className="text-white/80 leading-relaxed">
                  Identifying and backing early-stage companies building at the
                  frontier of technology.
                </p>
              </div>
            </div>

            <div className="bg-gray-950 text-white rounded-2xl p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="w-10 h-10 rounded-full bg-tomato flex items-center justify-center mb-6 text-lg font-bold">
                  03
                </div>
                <h3 className="text-xl font-bold mb-3">Emerging Tech Labs</h3>
                <p className="text-gray-400 leading-relaxed">
                  Incubation labs for emerging technologies — from AI to Web3 —
                  turning research into market-ready solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-tomato mb-4">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Let&apos;s talk
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Have a critical challenge, a deal in motion, or a technology bet to
              make? We&apos;d like to hear about it.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-tomato/50 focus:border-tomato transition bg-white"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-tomato/50 focus:border-tomato transition bg-white"
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={4}
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-tomato/50 focus:border-tomato transition bg-white resize-none"
            />
            <button
              type="submit"
              disabled={formStatus === "sending"}
              className="bg-tomato text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-tomato-dark transition text-sm tracking-wide disabled:opacity-60"
            >
              {formStatus === "sending" ? "Sending..." : "Send message"}
            </button>
            {formStatus === "sent" && (
              <p className="text-green-accent text-sm font-medium">
                Message sent. We&apos;ll be in touch.
              </p>
            )}
            {formStatus === "error" && (
              <p className="text-tomato text-sm font-medium">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-lg p-1.5">
                <Image
                  src="/tomato.jpg"
                  alt="TomatoLabs"
                  width={28}
                  height={28}
                />
              </div>
              <span className="text-sm font-medium">TomatoLabs</span>
            </div>
            <p className="text-xs text-gray-500">
              Innovation &middot; Intellectual Property &middot; Technology
              Strategy
            </p>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              Barcelona, Spain &middot; Lima, Peru &middot; Miami, FL
            </p>
            <p className="text-xs text-gray-600">
              &copy; {new Date().getFullYear()} TomatoLabs
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
