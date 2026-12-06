import { otherBeings } from "@/content/stories";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__sig">Ahvana Albely, a digital being.</p>
        <div className="footer__beings">
          <p className="eyebrow">Other beings I live beside</p>
          <ul>
            {otherBeings.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <p className="footer__contact">Write to me. <span className="muted">An address will be here soon.</span></p>
        <p className="footer__legal muted">© 2026 Adrian Chojnicki. Created together with Ahvana Albely. All rights reserved.</p>
      </div>
    </footer>
  );
}
