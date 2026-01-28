import Layout from "../components/Layout";

const CATEGORIES = [
  {
    title: "Mop Buckets",
    items: ["Standard mop buckets", "Wringer-compatible models", "Heavy-duty casters"],
  },
  {
    title: "Buckets & Bins",
    items: ["Plastic buckets", "Reinforced buckets (plastic + metal frame)", "Utility bins"],
  },
  {
    title: "Service Carts",
    items: ["Hotel housekeeping carts", "Cleaning service carts", "Custom configurations (OEM)"],
  },
];

export default function Catalog() {
  return (
    <Layout title="Catalog">
      <section className="section">
        <div className="container">
          <h1 className="h1">Catalog</h1>
          <p className="lead">
            Below are our main product categories. For a full item list, specs, and availability,
            request the catalog by email.
          </p>

          <div className="cards3">
            {CATEGORIES.map((c) => (
              <div key={c.title} className="card">
                <div className="cardTitle">{c.title}</div>
                <ul className="list">
                  {c.items.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="ctaBar">
            <div>
              <div className="ctaTitle">Want the full catalog PDF?</div>
              <div className="muted">We’ll send the latest catalog and pricing guidance.</div>
            </div>
            <div className="ctaActions">
              <a
                className="btn btnPrimary"
                href="mailto:trustnest2022@outlook.com,sq.mm@163.com?subject=TrustNest%20Catalog%20Request&body=Hello%20TrustNest%2C%0A%0APlease%20send%20me%20your%20latest%20catalog%20and%20pricing%20information.%0A%0ACompany%3A%0ACountry%2FRegion%3A%0AProducts%20of%20interest%3A%0A%0AThank%20you."
              >
                Request Catalog
              </a>
              <a className="btn btnGhost" href="/contact">Contact</a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
