import Layout from "../components/Layout";

export default function Sales() {
  return (
    <Layout title="Sales">
      <section className="section">
        <div className="container">
          <h1 className="h1">Sales</h1>
          <p className="lead">
            For quotes, lead times, MOQ, and product details, contact our sales team.
          </p>

          <div className="cards2">
            <div className="card">
              <div className="cardTitle">Business Inquiries</div>
              <p className="muted">
                Tell us what product category you need (mop buckets, bins, service carts),
                approximate quantities, and your delivery region.
              </p>

              <div className="stack">
                <a className="btn btnPrimary" href="mailto:trustnest2022@outlook.com?subject=TrustNest%20Sales%20Inquiry">
                  Email Sales (Primary)
                </a>
                <a className="btn btnGhost" href="mailto:sq.mm@163.com?subject=TrustNest%20Sales%20Inquiry">
                  Email Sales (Alternate)
                </a>
              </div>
            </div>

            <div className="card">
              <div className="cardTitle">What to include</div>
              <ul className="list">
                <li>Products you want (category + any specs)</li>
                <li>Estimated order quantity</li>
                <li>Delivery country/region</li>
                <li>Any OEM/custom requirements</li>
              </ul>

              <div className="divider" />

              <div className="muted">
                Prefer phone? Use the Contact page for click-to-call numbers.
              </div>
              <a className="btn btnGhost wFull" href="/contact">Go to Contact</a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
