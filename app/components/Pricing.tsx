"use client";
import { useRef } from "react";
import { IconCheck } from "./Icons";

// ── Multi-dimensional pricing matrix ──
// Structure: matrix[tier][currency] = base monthly rate
const PRICING_MATRIX: Record<string, Record<string, number>> = {
  starter: { INR: 1499,  USD: 19,   EUR: 17  },
  growth:  { INR: 4999,  USD: 59,   EUR: 54  },
  scale:   { INR: 12999, USD: 149,  EUR: 137 },
};

const ANNUAL_DISCOUNT = 0.8; // 20% off

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: "₹", USD: "$", EUR: "€",
};

const TIERS = [
  {
    key: "starter",
    name: "Starter",
    tagline: "For small teams getting started with automation.",
    features: ["Up to 5 pipelines", "50K events/month", "5 connectors", "Email support", "7-day data history"],
    featured: false,
    cta: "Start Free",
  },
  {
    key: "growth",
    name: "Growth",
    tagline: "For scaling teams that need more power.",
    features: ["Unlimited pipelines", "5M events/month", "50 connectors", "Priority support", "90-day history", "Custom alerts"],
    featured: true,
    cta: "Start Free Trial",
  },
  {
    key: "scale",
    name: "Scale",
    tagline: "For enterprises with complex data needs.",
    features: ["Unlimited everything", "Unlimited events", "200+ connectors", "Dedicated SRE", "Unlimited history", "SLA guarantee", "SSO & audit logs"],
    featured: false,
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  // Use refs for isolated DOM updates — no re-render on change
  const billingRef = useRef<"monthly" | "annual">("monthly");
  const currencyRef = useRef<string>("USD");

  // Refs to price text nodes for isolated updates
  const priceRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const periodRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const monthlyEquivRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  // Toggle button refs
  const monthlyBtnRef = useRef<HTMLButtonElement | null>(null);
  const annualBtnRef  = useRef<HTMLButtonElement | null>(null);

  function computePrice(tier: string, currency: string, billing: "monthly" | "annual") {
    const base = PRICING_MATRIX[tier][currency];
    const monthly = billing === "annual" ? Math.round(base * ANNUAL_DISCOUNT) : base;
    return { monthly, annual: Math.round(base * ANNUAL_DISCOUNT) };
  }

  function updatePrices() {
    const billing  = billingRef.current;
    const currency = currencyRef.current;
    const sym      = CURRENCY_SYMBOLS[currency];

    TIERS.forEach(({ key }) => {
      const { monthly, annual } = computePrice(key, currency, billing);
      const priceEl  = priceRefs.current[key];
      const periodEl = periodRefs.current[key];
      const equivEl  = monthlyEquivRefs.current[key];

      // Isolated text-node update only
      if (priceEl)  priceEl.textContent  = `${sym}${monthly}`;
      if (periodEl) periodEl.textContent  = billing === "annual" ? "/mo, billed annually" : "/month";
      if (equivEl)  equivEl.textContent   = billing === "annual"
        ? `Save ${sym}${(PRICING_MATRIX[key][currency] - annual) * 12}/yr`
        : "";
    });
  }

  function setBilling(val: "monthly" | "annual") {
    billingRef.current = val;
    if (monthlyBtnRef.current) monthlyBtnRef.current.className = `${val === "monthly" ? "active" : ""}`;
    if (annualBtnRef.current)  annualBtnRef.current.className  = `${val === "annual"  ? "active" : ""}`;
    updatePrices();
  }

  function setCurrency(val: string) {
    currencyRef.current = val;
    updatePrices();
  }

  // Initial price display (server-consistent default: USD monthly)
  function getInitialPrice(tierKey: string) {
    const { monthly } = computePrice(tierKey, "USD", "monthly");
    return `$${monthly}`;
  }

  return (
    <section id="pricing" aria-labelledby="pricing-heading" style={{ padding: "100px 24px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <p className="section-label" style={{ marginBottom: "12px" }}>Pricing</p>
        <h2
          id="pricing-heading"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "16px" }}
        >
          Simple, transparent pricing
        </h2>
        <p style={{ fontFamily: "var(--font-body)", color: "rgba(241,246,244,0.55)", fontSize: "1rem", maxWidth: "420px", margin: "0 auto 32px" }}>
          Start free, scale as you grow. No hidden fees.
        </p>

        {/* Controls row — isolated from card DOM */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
          {/* Billing toggle */}
          <div className="toggle-pill" role="group" aria-label="Billing cycle">
            <button
              ref={monthlyBtnRef}
              className="active"
              onClick={() => setBilling("monthly")}
              aria-pressed={true}
            >
              Monthly
            </button>
            <button
              ref={annualBtnRef}
              className=""
              onClick={() => setBilling("annual")}
              aria-pressed={false}
            >
              Annual
            </button>
          </div>

          {/* Currency select */}
          <select
            className="currency-select"
            onChange={e => setCurrency(e.target.value)}
            aria-label="Select currency"
            defaultValue="USD"
          >
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
          </select>

          {/* Annual badge */}
          <span style={{
            fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 600,
            background: "rgba(255,200,1,0.12)", border: "1px solid rgba(255,200,1,0.25)",
            color: "#FFC801", padding: "4px 10px", borderRadius: "999px", letterSpacing: "0.05em"
          }}>
            SAVE 20% ANNUALLY
          </span>
        </div>
      </div>

      {/* Pricing cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px",
        alignItems: "stretch",
      }}>
        {TIERS.map((tier) => (
          <article
            key={tier.key}
            className={`pricing-card${tier.featured ? " featured" : ""}`}
            aria-label={`${tier.name} plan`}
          >
            {tier.featured && (
              <div style={{
                fontFamily: "var(--font-display)", fontSize: "0.65rem", fontWeight: 700,
                color: "#172B36", background: "linear-gradient(135deg, #FFC801, #FF9932)",
                padding: "4px 12px", borderRadius: "999px", display: "inline-block",
                marginBottom: "16px", letterSpacing: "0.1em"
              }}>
                MOST POPULAR
              </div>
            )}

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "6px" }}>{tier.name}</h3>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "rgba(241,246,244,0.5)", marginBottom: "24px", lineHeight: 1.5 }}>{tier.tagline}</p>

            {/* Price — only this text node updates */}
            <div style={{ marginBottom: "6px" }}>
              <span
                ref={el => { priceRefs.current[tier.key] = el; }}
                style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", fontWeight: 700, color: tier.featured ? "#FFC801" : "#F1F6F4" }}
                aria-live="polite"
              >
                {getInitialPrice(tier.key)}
              </span>
              <span
                ref={el => { periodRefs.current[tier.key] = el; }}
                style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "rgba(241,246,244,0.4)", marginLeft: "6px" }}
                aria-live="polite"
              >
                /month
              </span>
            </div>
            <div style={{ height: "16px", marginBottom: "20px" }}>
              <span
                ref={el => { monthlyEquivRefs.current[tier.key] = el; }}
                style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", color: "#FFC801", fontWeight: 600 }}
                aria-live="polite"
              />
            </div>

            <div style={{ height: "1px", background: "rgba(255,200,1,0.1)", marginBottom: "24px" }} />

            <ul role="list" style={{ listStyle: "none", marginBottom: "32px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {tier.features.map(feat => (
                <li key={feat} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ color: "#FFC801", display: "flex", flexShrink: 0 }}>
                    <IconCheck className="" style={{ width: "15px", height: "15px" }} />
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", color: "rgba(241,246,244,0.7)" }}>{feat}</span>
                </li>
              ))}
            </ul>

            <a
              href="#"
              className={tier.featured ? "btn-primary" : "btn-outline"}
              style={{ width: "100%", justifyContent: "center", textDecoration: "none", display: "flex" }}
            >
              {tier.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
