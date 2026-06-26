"use client";
import { IconLink } from "./Icons";

export default function Footer() {
  return (
    <footer role="contentinfo" style={{
      borderTop: "1px solid rgba(255,200,1,0.08)",
      padding: "48px 24px 32px",
      background: "rgba(17,76,90,0.1)",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "24px", marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "6px",
              background: "linear-gradient(135deg, #FFC801, #FF9932)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <span style={{ color: "#172B36", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.8rem" }}>N</span>
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "#F1F6F4" }}>
              Neural<span style={{ color: "#FFC801" }}>Flow</span>
            </span>
          </div>

          <nav aria-label="Footer navigation">
            <ul style={{ display: "flex", gap: "28px", listStyle: "none", flexWrap: "wrap" }}>
              {["Privacy", "Terms", "Security", "Status", "Docs"].map(item => (
                <li key={item}>
                  <a href="#" style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "rgba(241,246,244,0.4)", textDecoration: "none", transition: "color 180ms" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FFC801")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(241,246,244,0.4)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="divider" style={{ marginBottom: "24px" }} />

        <p style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "rgba(241,246,244,0.25)", textAlign: "center" }}>
          © 2026 NeuralFlow, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
