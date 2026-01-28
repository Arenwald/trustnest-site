import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout({ children, title }) {
  const siteTitle = title ? `${title} | TrustNest LLC` : "TrustNest LLC";

  return (
    <>
      <div className="skip">
        <a href="#main">Skip to content</a>
      </div>

      <header className="header">
        <Nav />
      </header>

      <main id="main" className="main" aria-label={siteTitle}>
        {children}
      </main>

      <Footer />
    </>
  );
}
