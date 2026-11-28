import Pricing from '../components/Pricing.jsx';
import Link from '../components/Link.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { DURATIONS, PRICES } from '../config/site.js';
import PageFaq from '../components/PageFaq.jsx';

/**
 * Eigene Preis-Seite (/preise). Nutzt dieselbe <Pricing />-Komponente wie die Startseite –
 * Preise, Laufzeiten, Geräteumschalter und Karten kommen aus src/config/site.js und bleiben dadurch immer identisch.
 */
export default function PricingPage() {
  return (
    <div className="page-top">
      <div className="container"><Breadcrumb label="Preise" /></div>
      <Pricing asH1 />
      <section className="container seo-block"><h2>Alle IPTV-Abo-Gesamtpreise im Vergleich</h2><p>Einmalige Gesamtpreise in Euro für die gewählte Laufzeit. App-Lizenzen und zusätzliche Hardware prüfst du separat.</p><div style={{overflowX:'auto'}}><table className="seo-table"><caption>Laufzeiten und Geräteoptionen</caption><thead><tr><th scope="col">Geräte</th>{DURATIONS.map(d=><th scope="col" key={d.slug}>{d.name}</th>)}</tr></thead><tbody>{Object.entries(PRICES).map(([devices,prices])=><tr key={devices}><th scope="row">{devices} {devices==='1'?'Gerät':'Geräte'}</th>{DURATIONS.map(d=><td key={d.slug}><Link href={`/plan/${d.slug}?geraete=${devices}`}>{prices[d.months].toLocaleString('de-DE')} €</Link></td>)}</tr>)}</tbody></table></div></section>
      <div className="container knowledge-box seo-block"><h2>IPTV-Abo passend zu deinem Haushalt wählen</h2><p>Vergleiche die Gesamtpreise für dieselbe Geräteanzahl und Laufzeit. Der angezeigte Monatswert bei längeren Paketen ist ein Rechenwert; die Zahlungsweise steht auf der jeweiligen Karte.</p><p>Die <Link href="/ratgeber/iptv-kosten">Kostenübersicht</Link> erklärt App- und Hardwarekosten. Nutze vor der Bestellung die <Link href="/ratgeber/iptv-test-checkliste">Test-Checkliste</Link> und prüfe die <Link href="/ratgeber/iptv-kaufen">Hinweise zum IPTV-Kauf</Link>.</p></div>
      <div className="container"><PageFaq path="/preise" /><p className="seo-block">Noch Fragen zum Paket? <Link className="text-link" href="/#kontakt">Kontaktiere IPTV Nova vor deiner Bestellung</Link>.</p></div>
    </div>
  );
}
