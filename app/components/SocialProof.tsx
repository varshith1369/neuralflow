"use client";
import { IconTrendingUp, IconPieChart, IconSearch } from "./Icons";

const TESTIMONIALS = [
  {
    quote: "NeuralFlow cut our data pipeline setup from 3 weeks to 2 days. The sync engine is flawless.",
    name: "Priya Nair",
    role: "Head of Data, Razorpay",
    avatar: "PN",
  },
  {
    quote: "We replaced 4 tools with NeuralFlow. The ROI was visible in the first month.",
    name: "Daniel Müller",
    role: "CTO, Finleap",
    avatar: "DM",
  },
  {
    quote: "The observability layer alone saved us from three critical data incidents last quarter.",
    name: "Sarah Kim",
    role: "Data Engineering Lead, Grab",
    avatar: "SK",
  },
];

const LOGOS = ["Razorpay", "Finleap", "Grab", "Notion", "Atlassian", "Zepto"];

export default function SocialProof() {
  return (
    <section id="social-proof" aria-labelledby="social-heading" style={{ padding: "80px 24px", background: "rgba(17,76,90,0.12)", borderTop: "1px solid rgba(255,200,1,0.07)", borderBottom: "1px solid rgba(255,200,1,0.07)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p className="section-label" style={{ textAlign: "center", marginBottom: "12px" }}>Trusted by teams at</p>

        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "40px", flexWrap: "wrap", marginBottom: "72px" }}>
          {LOGOS.map(logo => (
            <span key={logo} style={{
              fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 700,
              color: "rgba(241,246,244,0.25)", letterSpacing: "0.05em", textTransform: "uppercase"
            }}>
              {logo}
            </span>
          ))}
        </div>

        <h2
          id="social-heading"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)", fontWeight: 700, textAlign: "center", marginBottom: "48px", letterSpacing: "-0.02em" }}
        >
          Teams love NeuralFlow
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {TESTIMONIALS.map(({ quote, name, role, avatar }) => (
            <blockquote key={name} className="testimonial-card">
              <div style={{ display: "flex", gap: "2px", marginBottom: "16px" }} aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "#FFC801", fontSize: "0.9rem" }} aria-hidden="true">★</span>
                ))}
              </div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "rgba(241,246,244,0.7)", lineHeight: 1.7, marginBottom: "20px" }}>
                "{quote}"
              </p>
              <footer style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #114C5A, #FFC801)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 700, color: "#F1F6F4",
                  flexShrink: 0,
                }}>
                  {avatar}
                </div>
                <div>
                  <cite style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", fontWeight: 600, color: "#F1F6F4", fontStyle: "normal" }}>{name}</cite>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "rgba(241,246,244,0.4)", marginTop: "2px" }}>{role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
