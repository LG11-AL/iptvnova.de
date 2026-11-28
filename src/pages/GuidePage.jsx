import { SEO_PAGES } from '../config/seo-pages.js';
import Link from '../components/Link.jsx';
import CtaButtons from '../components/CtaButtons.jsx';
import GuideTools from '../components/GuideTools.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import PlaylistChecker from '../components/PlaylistChecker.jsx';

export function GuideLinks({ pages = SEO_PAGES }) {
  return <ul className="link-grid">{pages.map(p => <li key={p.path}><Link className="card link-card" href={p.path}><h3>{p.title}</h3><p>{p.description}</p><span className="link-more">Ratgeber lesen →</span></Link></li>)}</ul>;
}
export function GuideHub() {
  return <section className="section page-top seo-guide"><div className="container">
    <Breadcrumb label="Ratgeber" />
    <p className="eyebrow">IPTV Wissen</p><h1 className="display-h2">Dein <span className="accent">IPTV-Ratgeber</span></h1>
    <p className="lead">Vom ersten Vergleich bis zur stabilen Wiedergabe: Hier findest du passende Antworten zu Angeboten, Geräten, Playlists und typischen Fehlern.</p>
    <div className="knowledge-box"><h2>Wo möchtest du anfangen?</h2><p>Wenn du IPTV noch nicht kennst, beginne mit den Grundlagen. Vor einer Bestellung helfen Anbieter-Vergleich, Kostenübersicht und Test-Checkliste. Für einen vorhandenen Zugang wähle die Einrichtung oder die Anleitung zu deinem Gerät.</p><p>Ein Player, ein Fernsehabonnement und eine Streaming-Box erfüllen unterschiedliche Aufgaben. Die Anleitungen helfen dir, diese Teile sinnvoll zu kombinieren und Fehler einzugrenzen. Sie ersetzen keine konkrete Leistungsbeschreibung: Inhalte, App-Verfügbarkeit und Funktionen prüfst du für dein tatsächliches Angebot.</p><p>Vergleiche <Link href="/preise">die Nova-Tarife</Link> oder nutze <Link href="/testen">die Testanfrage</Link>, sobald Gerät und Zugangsart geklärt sind. Bei offenen Fragen erreichst du uns im <Link href="/#kontakt">Kontaktbereich</Link>.</p></div>
    {[...new Set(SEO_PAGES.map(p => p.group))].map(group => <section className="seo-block" key={group}><h2>{group}</h2><GuideLinks pages={SEO_PAGES.filter(p => p.group === group)} /></section>)}
  </div></section>;
}
export default function GuidePage({ page }) {
  const related = page.related.map(slug => SEO_PAGES.find(p => p.path === `/ratgeber/${slug}`)).filter(Boolean);
  return <article className="section page-top seo-guide"><div className="container">
    <nav className="seo-breadcrumb" aria-label="Brotkrumennavigation"><Link href="/">Startseite</Link><span> / </span><Link href="/ratgeber">Ratgeber</Link><span> / {page.title}</span></nav>
    <header className="seo-heading"><p className="eyebrow">{page.group}</p><h1 className="display-h2">{page.title}</h1><p className="lead">{page.intro}</p><p className="fineprint fineprint-left">Aktualisiert am <time dateTime={page.updated || '2026-11-15'}>{page.updated === '2026-11-18' ? '18. November 2026' : '15. November 2026'}</time></p></header>
    <div className="seo-layout"><aside className="knowledge-box seo-toc"><h2>Auf dieser Seite</h2><ol>{page.sections.map((s,i) => <li key={s.heading}><a href={`#abschnitt-${i+1}`}>{s.heading}</a></li>)}<li><a href="#fragen">Häufige Fragen</a></li></ol></aside>
    <div>{page.sections.map((s,i) => <section className="seo-block" id={`abschnitt-${i+1}`} key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map(t => <p key={t}>{t}</p>)}{i === 1 && related[0] && <p className="seo-next">Passend dazu: <Link href={related[0].path}>{related[0].title}</Link></p>}</section>)}
    <GuideTools path={page.path} />
    {page.path === '/ratgeber/iptv-playlist-pruefen' && <PlaylistChecker />}
    <section className="seo-block" id="fragen"><h2>Häufige Fragen</h2>{page.faq.map(f => <details className="seo-faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    {page.path === '/ratgeber/iptv-pc-vlc' && <p>Weiterführende Dokumentation: <a href="https://docs.videolan.me/vlc-user/desktop/3.0/en/basic/media.html">VideoLAN: Medien und Netzwerkstreams öffnen</a>.</p>}
    {page.sources?.length > 0 && <section className="seo-block"><h2>Quellen und Einordnung</h2><p>Unabhängige Anleitung anhand der verlinkten Entwicklerdokumentation, geprüft am 15. November 2026. Keine eigene Prüfung aller genannten Geräte und keine offizielle Vertretung der App-Anbieter.</p><ul>{page.sources.map(s=><li key={s.url}><a href={s.url}>{s.title}</a></li>)}</ul></section>}
    <div className="knowledge-box"><h2>Deinen nächsten Schritt wählen</h2><p>Prüfe die <Link href="/preise">Laufzeiten und Gerätepreise</Link> oder frage einen <Link href="/testen">IPTV-Test</Link> an. Bei Fragen zur konkreten Unterstützung nutze den <Link href="/#kontakt">Kontaktbereich</Link>.</p><CtaButtons /></div>
    </div></div><section className="seo-block"><h2>Weiterführende Ratgeber</h2><GuideLinks pages={related} /><p><Link className="text-link" href="/ratgeber">Alle IPTV-Ratgeber ansehen</Link></p></section>
  </div></article>;
}
