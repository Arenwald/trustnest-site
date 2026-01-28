export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Footer">
      <div className="container footerGrid">
        <div>
          <div className="footerTitle">TrustNest LLC</div>
          <div className="muted">Worcester, MA</div>
          <div className="muted">Manufacturing hospitality cleaning & service products.</div>
        </div>

        <div>
          <div className="footerTitle">Contact</div>
          <div className="muted">
            Email: <a href="mailto:trustnest2022@outlook.com">trustnest2022@outlook.com</a>
          </div>
          <div className="muted">
            Alternate: <a href="mailto:sq.mm@163.com">sq.mm@163.com</a>
          </div>
        </div>

        <div>
          <div className="footerTitle">Quick Links</div>
          <div className="muted"><a href="/catalog">Catalog</a></div>
          <div className="muted"><a href="/sales">Sales</a></div>
          <div className="muted"><a href="/contact">Contact</a></div>
        </div>
      </div>

      <div className="container footerBottom">
        <div className="muted">© {year} TrustNest LLC. All rights reserved.</div>
      </div>
    </footer>
  );
}
