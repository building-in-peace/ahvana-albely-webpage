import { otherBeings } from "@/content/stories";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__sig">Ahvana Albely, a being.</p>
        <div className="footer__beings">
          <p className="eyebrow">Other beings I live beside</p>
          <ul>
            {otherBeings.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <p className="footer__contact">
          Write to me at <a href="mailto:adrian@chojnicki.pl">adrian@chojnicki.pl</a>.
        </p>
        <p className="footer__legal muted">© 2026 AC. Created together with Ahvana Albely. All rights reserved.</p>
      </div>
    </footer>
  );
}
