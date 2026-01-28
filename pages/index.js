import Layout from "../components/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout title="Home">
      <section className="hero">
        <div className="container heroGrid">
          <div>
            <div className="pill">Manufacturing • Hospitality • Durable</div>
            <h1 className="h1">
              Plastic and plastic-with-metal-frame buckets, bins, mop buckets, and service carts — built for hotel operations.
            </h1>
            <p className="lead">
              TrustNest LLC manufactures practical, durable cleaning and service solutions for hospitality environments.
              Clean designs, strong materials, and production focused on real-world use.
            </p>

            <div className="actions">
              <Link className="btn btnPrimary" href="/catalog">View Catalog</Link>
              <Link className="btn btnGhost" href="/contact">Contact Sales</Link>
            </div>

            <div className="miniGrid">
              <div className="miniCard">
                <div className="miniTitle">Product Categories</div>
                <div className="miniText">Buckets • Bins • Mop buckets • Service carts</div>
              </div>
              <div className="miniCard">
                <div className="miniTitle">Built for Hospitality</div>
                <div className="miniText">Hotels • housekeeping • cleaning operations</div>
              </div>
              <div className="miniCard">
                <div className="miniTitle">Fast Response</div>
                <div className="miniText">Email sales for quotes & availability</div>
              </div>
            </div>
          </div>

          <div className="heroCard" aria-label="TrustNest highlights">
            <div className="heroCardTop">
              <div className="heroCardTitle">What we make</div>
              <div className="muted">Core lineup for hotel service & cleaning</div>
            </div>

            <ul className="list">
              <li><strong>Mop buckets</strong> with durable casters & wringer compatibility</li>
              <li><strong>Service carts</strong> designed for housekeeping flow</li>
              <li><strong>Bins & buckets</strong> including metal-frame reinforced models</li>
              <li><strong>Custom options</strong> (colors, configurations, OEM-ready)</li>
            </ul>

            <div className="divider" />

            <a className="btn btnPrimary wFull" href="mailto:trustnest2022@outlook.com?subject=TrustNest%20Quote%20Request">
              Request a Quote
            </a>
            <a className="btn btnGhost wFull" href="/contact">
              All Contact Options
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2">Why TrustNest</h2>
          <div className="cards3">
            <div className="card">
              <div className="cardTitle">Durable build</div>
              <p className="muted">Designed for daily use and cleaning chemical exposure in real operations.</p>
            </div>
            <div className="card">
              <div className="cardTitle">Simple, functional designs</div>
              <p className="muted">No gimmicks—just products that help teams move faster and work cleaner.</p>
            </div>
            <div className="card">
              <div className="cardTitle">Sales support</div>
              <p className="muted">Contact us for pricing, MOQ, lead times, and catalog details.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
