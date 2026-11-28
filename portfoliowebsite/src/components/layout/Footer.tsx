import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <Link className="footer-brand" href="#hero" aria-label="Back to top">rg.</Link>
        <span>© {new Date().getFullYear()} Ruturaj Ghumkar</span>
        <div className="footer-links">
          <Link href="https://github.com/ruturaj-gh" target="_blank" rel="noopener noreferrer">GitHub ↗</Link>
          <Link href="https://linkedin.com/in/ruturajghumkar" target="_blank" rel="noopener noreferrer">LinkedIn ↗</Link>
        </div>
        <span>Thoughtfully engineered. Always evolving.</span>
      </div>
    </footer>
  );
}
