import Icon from '../components/Icon.jsx';
import Link from '../components/Link.jsx';

/**
 * Rechtliche Seiten – Gerüste mit Platzhaltern.
 * Es werden bewusst KEINE Firmendaten, Anschriften oder Registernummern erfunden.
 * Diese Texte sind keine Rechtsberatung und müssen vor dem Livegang von einer
 * fachkundigen Person geprüft und vervollständigt werden.
 */
const P = '[PLATZHALTER';

export const LEGAL = {
  '/impressum': {
    title: 'Impressum',
    sections: [
      {
        h: 'Angaben gemäß § 5 DDG',
        body: [
          `${P}: Name bzw. Firma und Rechtsform]`,
          `${P}: Vollständige ladungsfähige Anschrift (kein Postfach)]`,
          `${P}: Vertretungsberechtigte Person(en), falls juristische Person]`,
        ],
      },
      {
        h: 'Kontakt',
        body: [`${P}: E-Mail-Adresse]`, `${P}: Telefonnummer oder weiterer schneller Kontaktweg]`],
      },
      {
        h: 'Registereintrag und Steuern',
        body: [
          `${P}: Handelsregister, Registergericht und Registernummer – nur falls vorhanden]`,
          `${P}: Umsatzsteuer-Identifikationsnummer nach § 27a UStG – nur falls vorhanden]`,
        ],
      },
      {
        h: 'Verantwortlich für den Inhalt',
        body: [`${P}: Name und Anschrift der verantwortlichen Person nach § 18 Abs. 2 MStV, falls erforderlich]`],
      },
      {
        h: 'Verbraucherstreitbeilegung',
        body: [`${P}: Hinweis zur Teilnahme bzw. Nichtteilnahme an Streitbeilegungsverfahren gemäß § 36 VSBG]`],
      },
    ],
  },
  '/datenschutz': {
    title: 'Datenschutzerklärung',
    sections: [
      {
        h: '1. Verantwortlicher',
        body: [`${P}: Name und Kontaktdaten des Verantwortlichen im Sinne der DSGVO]`],
      },
      {
        h: '2. Hosting',
        body: [`${P}: Hosting-Anbieter, Standort der Server und Rechtsgrundlage (Server-Logfiles) angeben]`],
      },
      {
        h: '3. Kontaktformular',
        body: [
          'Wenn du das Kontaktformular nutzt, werden die von dir eingegebenen Daten (Name, E-Mail-Adresse, Betreff, Nachricht) verarbeitet, um deine Anfrage zu bearbeiten.',
          `${P}: Rechtsgrundlage (z. B. Art. 6 Abs. 1 lit. b oder f DSGVO), Speicherdauer und eingesetzter Formular-/E-Mail-Dienstleister]`,
        ],
      },
      {
        h: '4. Cookies, Tracking und Schriftarten',
        body: [
          'Die Website in ihrer ursprünglichen Fassung setzt keine Cookies und keine Analyse- oder Tracking-Dienste ein und bindet Schriftarten lokal ein (keine Verbindung zu externen Schriftarten-Servern).',
          `${P}: Diesen Abschnitt anpassen, sobald Analyse-, Marketing- oder Einbettungsdienste ergänzt werden]`,
        ],
      },
      {
        h: '5. Deine Rechte',
        body: [
          'Du hast im Rahmen der gesetzlichen Vorgaben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.',
          `${P}: Zuständige Aufsichtsbehörde und ggf. Datenschutzbeauftragten ergänzen]`,
        ],
      },
    ],
  },
  '/agb': {
    title: 'Allgemeine Geschäftsbedingungen',
    sections: [
      { h: '1. Geltungsbereich', body: [`${P}: Anbieter, Vertragsgegenstand und Geltungsbereich beschreiben]`] },
      { h: '2. Vertragsschluss', body: [`${P}: Ablauf von Bestellung, Angebot und Annahme beschreiben]`] },
      { h: '3. Leistungen', body: [`${P}: Verbindliche Leistungsbeschreibung der Tarife – nur tatsächlich erbrachte und lizenzierte Leistungen]`] },
      { h: '4. Preise und Zahlung', body: [`${P}: Preise, Abrechnungszeiträume, Zahlungsarten, Fälligkeit]`] },
      { h: '5. Laufzeit und Kündigung', body: [`${P}: Mindestlaufzeit, Verlängerung, Kündigungsfristen und -form]`] },
      { h: '6. Haftung und Gewährleistung', body: [`${P}: Regelungen zu Haftung und Gewährleistung]`] },
      { h: '7. Schlussbestimmungen', body: [`${P}: Anwendbares Recht, Gerichtsstand, salvatorische Klausel]`] },
    ],
  },
  '/widerruf': {
    title: 'Widerrufsbelehrung',
    sections: [
      {
        h: 'Hinweis',
        body: [
          'Diese Seite ist nur erforderlich, wenn Verträge mit Verbraucherinnen und Verbrauchern im Fernabsatz geschlossen werden. Ob und in welchem Umfang ein Widerrufsrecht besteht oder erlischt, hängt vom konkreten Angebot ab.',
        ],
      },
      { h: 'Widerrufsrecht', body: [`${P}: Rechtlich geprüfte Widerrufsbelehrung samt Muster-Widerrufsformular einfügen]`] },
      { h: 'Folgen des Widerrufs', body: [`${P}: Rückzahlung, Wertersatz und weitere Folgen gemäß gesetzlicher Vorgabe einfügen]`] },
    ],
  },
};

export default function LegalPage({ page }) {
  return (
    <section className="section legal" aria-labelledby="legal-title">
      <div className="container container-narrow">
        <p className="eyebrow">Rechtliches</p>
        <h1 id="legal-title">{page.title}</h1>

        <div className="notice notice-warn" role="note">
          <Icon name="alert" size={20} />
          <p>
            <strong>Vorlage mit Platzhaltern.</strong> Dieser Text ist keine Rechtsberatung und enthält bewusst keine
            erfundenen Angaben. Bitte ergänze alle Platzhalter und lass die Seite vor dem Livegang rechtlich prüfen.
          </p>
        </div>

        {page.sections.map((s) => (
          <section key={s.h} className="legal-block">
            <h2>{s.h}</h2>
            {s.body.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </section>
        ))}

        <p>
          <Link href="/" className="text-link">
            ← Zurück zur Startseite
          </Link>
        </p>
      </div>
    </section>
  );
}
