"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { IconSync, IconTrendingUp, IconPieChart, IconCog, IconCube, IconLink, IconSearch, IconChevronUp } from "./Icons";

const FEATURES = [
  {
    id: 0,
    title: "Intelligent Sync Engine",
    short: "Real-time bidirectional data sync across all your tools.",
    detail: "Our sync engine handles schema drift, conflict resolution, and partial failures automatically — giving you a single source of truth without the ops overhead.",
    icon: IconSync,
    span: "span-2",
  },
  {
    id: 1,
    title: "Predictive Analytics",
    short: "ML-powered forecasting baked into every pipeline.",
    detail: "NeuralFlow's built-in AutoML layer trains on your historical data to surface anomalies, predict churn, and recommend actions before your team even asks.",
    icon: IconTrendingUp,
    span: "",
  },
  {
    id: 2,
    title: "Visual Pipeline Builder",
    short: "Drag-and-drop workflows, no SQL required.",
    detail: "Build complex ETL pipelines visually. Branching logic, conditional filters, and real-time preview let anyone on your team own data engineering tasks.",
    icon: IconCog,
    span: "",
  },
  {
    id: 3,
    title: "360° Data Observability",
    short: "Know exactly what your data is doing, always.",
    detail: "Column-level lineage, freshness alerts, and quality scores across every table. Catch bad data before it reaches your dashboard.",
    icon: IconPieChart,
    span: "",
  },
  {
    id: 4,
    title: "Universal Connector Hub",
    short: "200+ pre-built connectors, ready in one click.",
    detail: "From Postgres to Salesforce, from S3 to Notion — if your team uses it, NeuralFlow connects to it. OAuth, API keys, and SSO all handled automatically.",
    icon: IconLink,
    span: "span-2",
  },
];

export default function BentoFeatures() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoverIndexRef = useRef<number | null>(null);

  const checkMobile = useCallback(() => {
    const mobile = window.innerWidth < 768;
    setIsMobile(prev => {
      if (prev !== mobile) {
        // Transfer active context on resize
        if (hoverIndexRef.current !== null) {
          setActiveIndex(hoverIndexRef.current);
        }
      }
      return mobile;
    });
  }, []);

  useEffect(() => {
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [checkMobile]);

  const handleBentoEnter = (id: number) => {
    hoverIndexRef.current = id;
    setActiveIndex(id);
  };
  const handleBentoLeave = () => {
    hoverIndexRef.current = null;
    setActiveIndex(null);
  };

  const toggleAccordion = (id: number) => {
    setActiveIndex(prev => (prev === id ? null : id));
    hoverIndexRef.current = id;
  };

  return (
    <section id="features" aria-labelledby="features-heading" style={{ padding: "100px 24px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <p className="section-label" style={{ marginBottom: "12px" }}>Core Features</p>
        <h2
          id="features-heading"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "16px" }}
        >
          Everything your data stack needs
        </h2>
        <p style={{ fontFamily: "var(--font-body)", color: "rgba(241,246,244,0.55)", fontSize: "1rem", maxWidth: "480px", margin: "0 auto" }}>
          One platform to connect, transform, and activate your data — at any scale.
        </p>
      </div>

      {/* DESKTOP: Bento Grid */}
      {!isMobile && (
        <div className="bento-grid" role="list" aria-label="Feature cards">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            const isActive = activeIndex === f.id;
            return (
              <article
                key={f.id}
                role="listitem"
                className={`bento-node${f.span ? " " + f.span : ""}${isActive ? " active" : ""}`}
                onMouseEnter={() => handleBentoEnter(f.id)}
                onMouseLeave={handleBentoLeave}
                aria-expanded={isActive}
              >
                <div style={{
                  width: "44px", height: "44px", borderRadius: "10px",
                  background: "rgba(255,200,1,0.1)", border: "1px solid rgba(255,200,1,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "16px", color: "#FFC801",
                }}>
                  <Icon className="" style={{ width: "22px", height: "22px" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, marginBottom: "8px", color: "#F1F6F4" }}>{f.title}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", color: "rgba(241,246,244,0.55)", lineHeight: 1.6 }}>{f.short}</p>
                <div className="bento-expand">
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "rgba(217,232,226,0.7)", lineHeight: 1.7, marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgba(255,200,1,0.1)" }}>
                    {f.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* MOBILE: Accordion */}
      {isMobile && (
        <div role="list" aria-label="Feature accordion">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            const isOpen = activeIndex === f.id;
            return (
              <div key={f.id} className="accordion-item" role="listitem">
                <button
                  className={`accordion-trigger${isOpen ? " open" : ""}`}
                  onClick={() => toggleAccordion(f.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${f.id}`}
                  id={`trigger-${f.id}`}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ color: "#FFC801", display: "flex" }}>
                      <Icon className="" style={{ width: "20px", height: "20px" }} />
                    </span>
                    {f.title}
                  </span>
                  <IconChevronUp className="" style={{ width: "18px", height: "18px", color: "rgba(241,246,244,0.4)" }} />
                </button>
                <div
                  id={`panel-${f.id}`}
                  role="region"
                  aria-labelledby={`trigger-${f.id}`}
                  className={`accordion-panel${isOpen ? " open" : ""}`}
                >
                  <div className="accordion-panel-inner">
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "rgba(241,246,244,0.55)", lineHeight: 1.7, marginBottom: "10px" }}>{f.short}</p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "rgba(217,232,226,0.6)", lineHeight: 1.7 }}>{f.detail}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
