import { useState } from "react";
import Layout from "../components/Layout";

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    country: "",
    product: "",
    quantity: "",
    message: "",
  });

  function updateField(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: "loading", msg: "Sending..." });

    try {
      const resp = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        setStatus({
          state: "error",
          msg: data?.error || "Something went wrong. Please email us directly.",
        });
        return;
      }

      setStatus({ state: "success", msg: "Sent! We’ll reply by email as soon as possible." });
      setForm({
        name: "",
        email: "",
        company: "",
        country: "",
        product: "",
        quantity: "",
        message: "",
      });
    } catch (err) {
      setStatus({ state: "error", msg: "Network error. Please email us directly." });
    }
  }

  return (
    <Layout title="Contact">
      <section className="section">
        <div className="container">
          <h1 className="h1">Contact</h1>
          <p className="lead">
            Reach us by email or phone. For quotes, use the form below (fastest).
          </p>

          <div className="cards2">
            {/* LEFT: Quote form */}
            <div className="card">
              <div className="cardTitle">Request a Quote</div>

              <form onSubmit={onSubmit} className="form">
                <div className="formGrid">
                  <label className="field">
                    <span>Name *</span>
                    <input name="name" value={form.name} onChange={updateField} required />
                  </label>

                  <label className="field">
                    <span>Email *</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateField}
                      required
                    />
                  </label>

                  <label className="field">
                    <span>Company</span>
                    <input name="company" value={form.company} onChange={updateField} />
                  </label>

                  <label className="field">
                    <span>Country / Region</span>
                    <input name="country" value={form.country} onChange={updateField} />
                  </label>

                  <label className="field">
                    <span>Product interest</span>
                    <input
                      name="product"
                      placeholder="Mop buckets, service carts, bins..."
                      value={form.product}
                      onChange={updateField}
                    />
                  </label>

                  <label className="field">
                    <span>Quantity</span>
                    <input name="quantity" value={form.quantity} onChange={updateField} />
                  </label>

                  <label className="field fieldFull">
                    <span>Message *</span>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={updateField}
                      required
                      placeholder="Tell us what you need, specs, and delivery location."
                    />
                  </label>
                </div>

                <button className="btn btnPrimary wFull" disabled={status.state === "loading"}>
                  {status.state === "loading" ? "Sending..." : "Send Quote Request"}
                </button>

                {status.state !== "idle" && (
                  <div
                    className={`formStatus ${
                      status.state === "success" ? "ok" : status.state === "error" ? "bad" : ""
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.msg}
                  </div>
                )}

                <div className="muted" style={{ marginTop: 10 }}>
                  Prefer email?{" "}
                  <a href="mailto:trustnest2022@outlook.com,sq.mm@163.com?subject=TrustNest%20Inquiry">
                    Email both addresses
                  </a>
                  .
                </div>
              </form>
            </div>

            {/* RIGHT: your existing contact card */}
            <div className="card">
              <div className="cardTitle">Direct Contact</div>

              <div className="stack">
                <a className="btn btnPrimary" href="mailto:trustnest2022@outlook.com?subject=TrustNest%20Inquiry">
                  trustnest2022@outlook.com
                </a>
                <a className="btn btnGhost" href="mailto:sq.mm@163.com?subject=TrustNest%20Inquiry">
                  sq.mm@163.com
                </a>
              </div>

              <div className="divider" />

              <div className="muted">Worcester, MA</div>

              <div className="divider" />

              <div className="contactRow">
                <div>
                  <div className="contactName">Carlos Quintanilla</div>
                  <div className="muted">United States</div>
                </div>
                <div className="contactActions">
                  <a className="btn btnGhost" href="tel:+16172560067">Call +1 617-256-0067</a>
                </div>
              </div>

              <div className="contactRow">
                <div>
                  <div className="contactName">Huanqing Tan</div>
                  <div className="muted">United States / China</div>
                </div>
                <div className="contactActions">
                  <a className="btn btnGhost" href="tel:+16824084015">Call +1 (682) 408-4015</a>
                  <a className="btn btnGhost" href="tel:+8613380240427">Call +86 133 8024 0427</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
