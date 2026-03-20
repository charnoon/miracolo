"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Placeholder — wire to your email provider
    await new Promise((r) => setTimeout(r, 500));
    setStatus("success");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        required
        disabled={status === "loading"}
        className="flex-1 border-b border-gold/30 bg-transparent px-0 py-2 text-sm text-foreground placeholder:text-foreground-muted focus:border-gold focus:outline-none disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-[4px] border border-gold/30 px-4 py-2 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-gold hover:text-gold disabled:opacity-50"
      >
        {status === "loading" ? "..." : "Enter"}
      </button>
    </form>
  );
}
