import Link from "next/link";
import { useRouter } from "next/router";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/sales", label: "Sales" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const router = useRouter();

  return (
    <div className="navWrap">
      <div className="navInner">
        <Link href="/" className="brand" aria-label="TrustNest LLC Home">
          <span className="brandMark" aria-hidden="true">TN</span>
          <span className="brandText">
            <span className="brandName">TrustNest LLC</span>
            <span className="brandTag">Plastic + Metal Frame Hospitality Solutions</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary navigation">
          {LINKS.map((l) => {
            const active = router.pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`navLink ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="navCta">
          <a className="btn btnPrimary" href="mailto:trustnest2022@outlook.com?subject=TrustNest%20Inquiry">
            Email Us
          </a>
        </div>
      </div>
    </div>
  );
}
