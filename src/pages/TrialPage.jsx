import OrderForm from '../components/OrderForm.jsx';
import Link from '../components/Link.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { CTA, TRIAL_PAGE as T } from '../config/site.js';
import PageFaq from '../components/PageFaq.jsx';

/** Seite „Kostenlos testen“ (/testen). */
export default function TrialPage() {
  return (
    <section className="trial" aria-labelledby="trial-title">
      <div className="trial-glow" aria-hidden="true" />
      <div className="container trial-inner">
        <Breadcrumb label="Kostenlos testen" />
        <h1 id="trial-title" className="trial-title">
          {T.title} <span className="accent">{T.accent}</span>
        </h1>
        <p className="trial-intro">{T.intro}</p>

        <OrderForm
          type="free-trial"
          submitLabel={CTA.trial.label}
          autoTrial
          successAuto={{
            title: 'Glückwunsch!',
            text: 'Wir haben dir soeben deine Zugangsdaten per E-Mail geschickt.',
            note: 'Bitte schau auch in deinem Spam-Ordner nach, falls die E-Mail nicht gleich ankommt.',
          }}
          success={{
            title: 'Glückwunsch!',
            text: 'Wir haben deine Testanfrage erhalten und kümmern uns jetzt darum.',
            note: 'Wir melden uns in Kürze bei dir.',
          }}
        />
        <div className="knowledge-box seo-block"><h2>So bereitest du deinen IPTV-Test vor</h2><p>Halte das genaue Gerätemodell und den Namen deiner App bereit. Prüfe mit dem Testzugang die Wiedergabe dort, wo du später fernsehen möchtest. Testdauer, Inhalte und unterstützte Funktionen solltest du vor der Nutzung bestätigen lassen.</p><p>Die <Link className="text-link" href="/ratgeber/iptv-test-checkliste">Test-Checkliste</Link> hilft dir, Bild, Ton und Bedienung zu beurteilen. Für die ersten Schritte nutze die <Link className="text-link" href="/ratgeber/iptv-einrichten">Einrichtungsanleitung</Link>. Anschließend kannst du die <Link className="text-link" href="/preise">Tarife vergleichen</Link>.</p></div>
        <PageFaq path="/testen" />
      </div>
    </section>
  );
}
