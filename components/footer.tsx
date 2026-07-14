import Image from "next/image";
import Link from "next/link";

const links = [
  ["Shop", "/shop"],
  ["Systems", "/systems"],
  ["Our Standard", "/our-standard"],
  ["Ayurveda + Science", "/ayurveda-science"],
  ["Journal", "/journal"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["FAQ", "/faq"],
  ["Shipping", "/legal/shipping"],
  ["Returns", "/legal/returns"],
  ["Privacy", "/legal/privacy"],
  ["Terms", "/legal/terms"],
  ["Disclaimer", "/legal/disclaimer"]
];

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="shell footer-grid">
        <div>
          <p className="wordmark">
            <Image
              className="wordmark-mark"
              src="/brand/vitora-logo-black-trimmed.png"
              alt="Vitora"
              width={220}
              height={41}
            />
          </p>
          <p className="copy">A SYSTEM FOR VITALITY</p>
          <p className="footer-line">Not a shortcut. A system.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div>
          <p className="eyebrow">Social</p>
          <div className="footer-social">
            <a href="https://instagram.com" rel="noreferrer" target="_blank">
              Instagram
            </a>
            <a href="https://youtube.com" rel="noreferrer" target="_blank">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
