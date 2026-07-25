"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 1500));
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col justify-center py-24 md:py-32"
      aria-label="Talk"
    >
      <div className="container-main max-w-lg mx-auto">
        <h2 className="text-[clamp(2.2rem,7vw,4.5rem)] font-bold text-signal leading-none mb-8">
          talk.
        </h2>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="text-[0.55rem] text-ghost tracking-[0.2em] uppercase block mb-1.5"
            >
              name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-stroke text-paper py-2 text-[0.95rem] placeholder:text-ghost/25 focus:outline-none focus:border-signal transition-colors duration-300"
              placeholder="your name"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="text-[0.55rem] text-ghost tracking-[0.2em] uppercase block mb-1.5"
            >
              email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-stroke text-paper py-2 text-[0.95rem] placeholder:text-ghost/25 focus:outline-none focus:border-signal transition-colors duration-300"
              placeholder="your email"
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="text-[0.55rem] text-ghost tracking-[0.2em] uppercase block mb-1.5"
            >
              message
            </label>
            <textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-transparent border-b border-stroke text-paper py-2 text-[0.95rem] placeholder:text-ghost/25 focus:outline-none focus:border-signal transition-colors duration-300 resize-none"
              placeholder="what are you building?"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="text-[0.65rem] text-paper hover:text-signal tracking-[0.2em] uppercase transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "[ sending... ]" : "[ send ]"}
            </button>
          </div>

          {/* Status messages */}
          {status === "sent" && (
            <p className="text-[0.55rem] text-patina tracking-wider" role="status">
              ✓ message sent. we&apos;ll be in touch.
            </p>
          )}
          {status === "error" && (
            <p className="text-[0.55rem] text-signal tracking-wider" role="alert">
              ✗ something broke. try again?
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
