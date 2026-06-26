"use client";
import { IconTrendingUp, IconSync, IconCheck } from "./Icons";

export default function Hero() {
  return (
    <section
      id="platform"
      aria-label="Hero — NeuralFlow AI Platform"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Background glows */}
      <div className="hero-glow" style={{ top: "-100px", left: "50%", transform: "translateX(-50%)" }} aria-hidden="true" />
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle at 20% 80%, rgba(17,76,90,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,153,50,0.06) 0%, transparent 50%)",
        pointerEvents: "none"
      }} aria-hidden="true" />

      {/* Grid pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,200,1,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,1,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none"
      }} aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>
        {/* Badge */}
        <div className="anim-fade-in" style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(17,76,90,0.5)", border: "1px solid rgba(255,200,1,0.2)",
          borderRadius: "999px", padding: "6px 16px", marginBottom: "32px"
        }}>
          <span style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "#FFC801",
            boxShadow: "0 0 8px #FFC801",
            animation: "fadeIn 1s ease infinite alternate"
          }} aria-hidden="true" />
          <span style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 600, color: "#FFC801", letterSpacing: "0.1em" }}>
            NOW IN PUBLIC BETA — v2.4.0
          </span>
        </div>

        {/* Headline */}
        <h1
          className="anim-fade-up delay-100"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "24px",
            letterSpacing: "-0.02em",
          }}
        >
          Automate Everything.<br />
          <span className="gradient-text">Ship 10× Faster.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="anim-fade-up delay-200"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "rgba(241,246,244,0.65)",
            lineHeight: 1.7,
            maxWidth: "600px",
            margin: "0 auto 40px",
          }}
        >
          NeuralFlow connects your data sources, runs intelligent pipelines, and delivers
          actionable insights — all without writing a single line of code.
        </p>

        {/* CTA row */}
        <div className="anim-fade-up delay-300" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap", marginBottom: "60px" }}>
          <a href="#pricing" className="btn-primary" style={{ fontSize: "0.95rem", padding: "14px 32px" }}>
            <IconTrendingUp className="" style={{ width: "18px", height: "18px" }} />
            Get Started Free
          </a>
          <a href="#features" className="btn-outline" style={{ fontSize: "0.95rem", padding: "14px 32px" }}>
            Watch Demo
          </a>
        </div>

        {/* Social proof row */}
        <div className="anim-fade-up delay-400" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
          {[
            { icon: <IconCheck className="" style={{width:"14px",height:"14px",color:"#FFC801"}} />, text: "No credit card required" },
            { icon: <IconCheck className="" style={{width:"14px",height:"14px",color:"#FFC801"}} />, text: "Free 14-day trial" },
            { icon: <IconSync className="" style={{width:"14px",height:"14px",color:"#FFC801"}} />, text: "200+ integrations" },
          ].map(({ icon, text }) => (
            <span key={text} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", color: "rgba(241,246,244,0.55)", fontFamily: "var(--font-body)" }}>
              {icon} {text}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="anim-scale-in delay-400" style={{
          marginTop: "72px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "rgba(255,200,1,0.1)",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid rgba(255,200,1,0.1)",
        }}>
          {[
            { value: "98.9%", label: "Uptime SLA" },
            { value: "12,400+", label: "Active Teams" },
            { value: "4.2B+", label: "Events Processed" },
          ].map(({ value, label }) => (
            <div key={label} style={{
              background: "rgba(17,76,90,0.2)",
              padding: "28px 20px",
              textAlign: "center",
            }}>
              <div className="stat-number">{value}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "rgba(241,246,244,0.5)", marginTop: "6px" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
