import Link from './Link.jsx';
export default function Breadcrumb({ label }) {
  return <nav className="seo-breadcrumb" aria-label="Brotkrumennavigation"><Link href="/">Startseite</Link><span> / {label}</span></nav>;
}
