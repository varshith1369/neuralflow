"use client";
import { useState, useEffect } from "react";
import { IconSearch, IconX } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "nav-blur" : "bg-transparent"}`}
    >
      <nav
        aria-label="Main navigation"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        {/* Logo */}
        <a href="/" aria-label="NeuralFlow home" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #FFC801, #FF9932)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <span style={{ color: "#172B36", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem" }}>N</span>
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "#F1F6F4" }}>
            Neural<span style={{ color: "#FFC801" }}>Flow</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul
          role="list"
          style={{ display: "flex", alignItems: "center", gap: "32px", listStyle: "none" }}
          className="hidden-mobile"
        >
          {["Platform", "Features", "Pricing", "Docs"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                style={{
                  color: "rgba(241,246,244,0.7)", fontFamily: "var(--font-body)",
                  fontSize: "0.875rem", textDecoration: "none",
                  transition: "color 180ms var(--ease-out-fast)"
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#FFC801")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(241,246,244,0.7)")}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <a href="#" className="btn-outline hidden-mobile" style={{ padding: "8px 20px", fontSize: "0.8rem" }}>Sign In</a>
          <a href="#pricing" className="btn-primary" style={{ padding: "8px 20px", fontSize: "0.8rem" }}>Start Free</a>
        </div>
      </nav>
    </header>
  );
}
