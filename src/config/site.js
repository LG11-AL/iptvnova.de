/**
 * ============================================================
 *  IPTV Nova – zentrale Konfiguration
 * ============================================================
 *  Alles, was mit "PLATZHALTER" markiert ist, ist ein Beispielwert
 *  und MUSS vor dem Livegang durch echte, geprüfte Angaben ersetzt
 *  werden. Es werden bewusst keine Preise, Senderzahlen, Rechte,
 *  Firmendaten oder Zahlungsarten erfunden.
 */

export const SITE = {
  name: 'IPTV Nova',
  domain: 'iptvnova.de',
  url: 'https://iptvnova.de',

  /**
   * Zeigt Hinweise "Platzhalter" im Preis- und Kontaktbereich an.
   * Vor dem Livegang auf false setzen, sobald alle Angaben echt sind.
   */
  showPlaceholderNotice: false,

  /**
   * PLATZHALTER – Kontakt-E-Mail. Leer lassen, solange es keine echte
   * Adresse gibt. Wenn gesetzt (und kein Formular-Endpunkt vorhanden),
   * öffnet das Kontaktformular nach der Validierung das E-Mail-Programm.
   */
  contactEmail: 'kontakt@iptvnova.de',

  /**
   * WhatsApp-Button (schwebend unten rechts).
   * number: internationale Nummer NUR mit Ziffern, ohne +, Leerzeichen oder 00 (z. B. '491701234567').
   * Solange number leer ist, führt der Button zum Kontaktformular – es wird keine Nummer erfunden.
   */
  whatsapp: {
    enabled: true,
    number: '447460637925',
    message: 'Hallo IPTV Nova, ich habe eine Frage.',
  },

  /** Herkunft im E-Mail-Betreff, z. B. „Trial / Website / Name / …“ */
  mailSource: 'Website',

  /**
   * EmailJS – alle Formulare (Kostenlos testen, Tarif-Bestellungen, Kontakt) werden darüber an
   * contactEmail gesendet. Der Public Key ist bei EmailJS für den Browser gedacht (kein Geheimnis);
   * im EmailJS-Dashboard unter „Security“ die erlaubten Domains auf iptvnova.de beschränken.
   */
  emailjs: {
    serviceId: 'service_v2iafjn',
    templateId: 'template_150vf7s',
    publicKey: 'uDJRxUMd7seLPxlGX',
  },

  /**
   * Optional (Fallback, falls EmailJS nicht gesetzt ist) – Formular-Endpunkt (z. B. Formspree, Basin, eigenes
   * Backend). Erwartet einen POST mit JSON {name,email,subject,message}.
   * Alternativ per Umgebungsvariable: VITE_FORM_ENDPOINT=https://...
   * Solange hier nichts steht, wird KEINE Nachricht versendet – und die
   * Seite sagt das auch ehrlich.
   */
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
};

/** Hauptnavigation */
/**
 * Die beiden einzigen Haupt-Buttons der Website. Überall (Header, Hero, Abschnitte, Banner) werden
 * genau diese zwei verwendet – Texte und Ziele nur hier ändern.
 */
export const CTA = {
  trial: { label: 'Kostenlos testen', href: '/testen' },
  pricing: { label: 'Jetzt starten', href: '/preise' },
};

/** Seite „Kostenlos testen“ (/testen) */
export const TRIAL_PAGE = {
  title: 'Kostenloser',
  accent: 'IPTV Test',
  // Bewusst ohne konkrete Testdauer – nur eintragen, wenn sie feststeht (z. B. „24 Stunden gratis testen, ohne Zahlungsdaten und ohne Vertrag.“)
  intro: 'Kostenlos testen, ohne Zahlungsdaten und ohne Vertrag.',
};

export const NAV = [
  { label: 'Sport', href: '/#live-sport' },
  { label: 'Funktionen', href: '/#funktionen' },
  { label: 'Geräte', href: '/#geraete' },
  { label: 'Preise', href: '/preise' },
  { label: 'Ratgeber', href: '/ratgeber' },
  { label: 'FAQ', href: '/#faq' },
];

/** Funktionen – bewusst ohne unbelegte technische Zusagen */
export const FEATURES = [
  {
    icon: 'bolt',
    title: 'Einfache Einrichtung',
    text: 'Klare Schritt-für-Schritt-Anleitungen helfen dir, in kurzer Zeit startklar zu sein.',
  },
  {
    icon: '4k',
    title: 'HD- und 4K-Unterstützung',
    text: 'Hohe Auflösungen, sofern sie im jeweiligen Angebot, auf deinem Gerät und mit deiner Leitung verfügbar sind.',
    badges: ['4K UHD', 'FHD', 'HD'],
  },
  {
    icon: 'devices',
    title: 'Flexible Geräteunterstützung',
    text: 'Nutze kompatible Geräte vom Fernseher bis zum Smartphone – je nach gewählter App und Angebot.',
  },
  {
    icon: 'layout',
    title: 'Benutzerfreundliche Oberfläche',
    text: 'Eine aufgeräumte Bedienung, die sich auch ohne technisches Vorwissen schnell erschließt.',
  },
  {
    icon: 'eye',
    title: 'Transparente Informationen',
    text: 'Leistungen, Laufzeiten und Konditionen werden vor der Bestellung verständlich dargestellt.',
  },
  {
    icon: 'headset',
    title: 'Kundenservice',
    text: 'Bei Fragen zur Einrichtung oder zum Angebot erreichst du uns über das Kontaktformular.',
  },
];

/** Geräte – neutrale Icons statt Drittanbieter-Logos */
export const DEVICES = [
  { icon: 'tv', title: 'Smart TVs', text: 'Fernseher mit passender App-Unterstützung.' },
  { icon: 'box', title: 'Android TV', text: 'Android-TV-Geräte und kompatible Boxen.' },
  { icon: 'stick', title: 'Amazon Fire TV', text: 'Fire-TV-Geräte, sofern die App verfügbar ist.' },
  { icon: 'phone', title: 'Smartphones', text: 'Unterwegs streamen auf dem Handy.' },
  { icon: 'tablet', title: 'Tablets', text: 'Der größere Bildschirm für die Couch.' },
  { icon: 'laptop', title: 'Windows-Computer', text: 'Am PC oder Laptop schauen.' },
];

/**
 * Preise (Euro, brutto) je Anzahl gleichzeitiger Geräte und Laufzeit in Monaten.
 * Die Beträge stammen aus deinen Vorgaben. "Du sparst x %" und "nur x € pro Monat"
 * werden automatisch aus diesen Preisen berechnet.
 */
export const DEVICE_OPTIONS = [1, 2, 3, 4, 5];

/**
 * Tarife (Laufzeiten). Alles pro Tarif editierbar:
 *  - name / label / duration  Bezeichnungen
 *  - billing                  Abrechnungstext unter dem Preis (PLATZHALTER – Vertragsbedingung prüfen)
 *  - featured / badge         Hervorgehobener Tarif + Badge-Text
 *  - bonus                    true = Bonus-Box (siehe BONUS) in diesem Tarif anzeigen
 *  - savings                  false = Spar-Badge für diesen Tarif ausblenden
 *  - features                 optional: eigene Feature-Liste statt PLAN_FEATURES
 *  - slug                     Adresse der Tarif-Seite: /plan/<slug> (Bestell-Formular je Tarif)
 *  - cta                      Button-Text
 */
export const DURATIONS = [
  {
    months: 12, slug: '1-jahr',
    name: '1 Jahr',
    label: '1 Jahr',
    duration: '12 Monate',
    billing: 'Einmalige Zahlung',
    cta: 'Jetzt starten',
    featured: true,
    badge: 'Bester Preis',
    bonus: true,
  },
  { months: 6, slug: '6-monate', name: '6 Monate', label: '6 Monate', billing: 'Einmalige Zahlung', cta: 'Jetzt starten' },
  { months: 3, slug: '3-monate', name: '3 Monate', label: '3 Monate', billing: 'Einmalige Zahlung', cta: 'Jetzt starten' },
  { months: 1, slug: '1-monat', name: '1 Monat', label: '1 Monat', billing: 'Einmalige Zahlung', cta: 'Jetzt starten' },
];

/**
 * Berechnung von "Spare x %": Referenz = Preis der Laufzeit mit SAVINGS_REFERENCE_MONTHS Monaten,
 * hochgerechnet auf die Monate des Tarifs (bei gleicher Geräteanzahl):
 *    Ersparnis = 1 − Tarifpreis / (Referenzpreis ÷ Referenzmonate × Monate)
 * Kaufmännisch gerundet, nur angezeigt wenn > 0. `null` blendet alle Spar-Badges aus.
 */
export const SAVINGS_REFERENCE_MONTHS = 1;

export const PRICES = {
  1: { 1: 9, 3: 29, 6: 39, 12: 49 },
  2: { 1: 18, 3: 50, 6: 69, 12: 89 },
  3: { 1: 27, 3: 75, 6: 105, 12: 135 },
  4: { 1: 36, 3: 99, 6: 140, 12: 180 },
  5: { 1: 45, 3: 120, 6: 175, 12: 225 },
};

/**
 * PLATZHALTER – Leistungen je Tarif (Standardliste für alle Tarife). Nur eintragen, was du
 * tatsächlich anbietest UND bewerben darfst. Keine Sender, Wettbewerbe oder Marken nennen,
 * für die keine Rechte bestehen. "{devices}" wird durch die gewählte Geräteanzahl ersetzt.
 * Einzelne Tarife können mit `features: [...]` in DURATIONS eine eigene Liste erhalten.
 */
export const PLAN_FEATURES = [
  'Live-Kanäle',
  'Filme und Serien (VOD)',
  'HD- und 4K-Bildqualität',
  'Elektronischer Programmführer (EPG)',
  'Catch-up-TV, sofern verfügbar',
  'Unterstützte Streaming-Geräte',
  'Kundenservice',
];

/**
 * Optionale Bonus-Box (pro Tarif über `bonus: true` in DURATIONS aktivierbar).
 * Nur eintragen, was du tatsächlich mitlieferst (z. B. eine echte, lizenzierte Zusatzleistung).
 * Eine kostenpflichtige App nur dann als "kostenlos inklusive" bewerben, wenn das real und erlaubt ist.
 */
export const BONUS = {
  title: 'IBO Player Pro Premium Abo',
  text: 'kostenlos inklusive',
};

/** Überschrift des Preisbereichs */
export const PRICING_INTRO = {
  eyebrow: 'Preise',
  title: 'Finde den passenden Tarif',
  intro: 'Wähle den Tarif, der zu deinen Bedürfnissen passt.',
};

/**
 * ============================================================
 *  Kennzahlen, Vertrauens-Hinweise & Kategorien (unter dem Hero)
 * ============================================================
 *  Alles hier ist frei editierbar. Einträge mit `verified: false` sind
 *  NICHT geprüfte Platzhalter und dürfen erst veröffentlicht werden, wenn sie
 *  den tatsächlichen Leistungsumfang korrekt beschreiben. Solange
 *  `SITE.showPlaceholderNotice` true ist, weist die Seite sichtbar darauf hin.
 */

// Günstigster Monatspreis – wird automatisch aus PRICES berechnet (nicht von Hand gepflegt).
const cheapestMonthly = Math.min(
  ...DEVICE_OPTIONS.flatMap((n) => DURATIONS.map((d) => PRICES[n][d.months] / d.months)),
);
const euro = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const HIGHLIGHTS = {
  /** Kleine Hinweise über dem Panel */
  trust: [
    // Aus deiner Preisliste berechnet (günstigste Laufzeit pro Monat).
    { text: `Ab ${euro.format(cheapestMonthly)} € pro Monat`, verified: true },
    // Passt zur Angabe "einmalig, ohne Verlängerung" – Vertragsbedingung bitte bestätigen.
    { text: 'Flexible Laufzeiten', verified: true },
    { text: 'Gerätepreise im Überblick', verified: true },
  ],

  /** Statistik-Panel (4 Spalten) */
  stats: [
    { value: '5', label: 'Laufzeiten zur Auswahl', verified: true },
    { value: '1–5', label: 'Geräteoptionen', verified: true },
    { value: 'Online', label: 'Testzugang anfragen', verified: true },
    { value: 'WhatsApp', label: 'Direkter Kontakt', verified: true },
  ],

  /**
   * Kategorien. `href: null` = reine Anzeige (kein Link, kein Klick), da es noch
   * keine Kategorie-Seiten gibt. Sobald ein Ziel existiert (z. B. '/kategorie/fussball'
   * oder '/#preise'), `href` eintragen – dann wird die Pille automatisch klickbar.
   * Nur Kategorien anzeigen, für die du die Rechte tatsächlich besitzt.
   */
  categories: [
    { icon: 'football', label: 'Fußball', href: null },
    { icon: 'basketball', label: 'Basketball', href: null },
    { icon: 'clapper', label: 'Kinofilme', href: null },
    { icon: 'tv', label: 'Serien', href: null },
    { icon: 'newspaper', label: 'Nachrichten', href: null },
    { icon: 'teddy', label: 'Kinder', href: null },
    { icon: 'globe', label: 'International', href: null },
    { icon: 'music', label: 'Musik', href: null },
  ],
};

/**
 * ============================================================
 *  Highlights-Slider & Poster-Reihe (unter den Kennzahlen)
 * ============================================================
 *  PLATZHALTER: Die Karten sind eigene Grafik-Platzhalter (Verläufe + Symbole), KEINE Fotos
 *  oder Cover Dritter. Eigene, lizenzierte Bilder trägst du bei `image` ein
 *  (z. B. '/bilder/kino.webp' – Datei in `public/bilder/` ablegen).
 *  Verwende nur Bilder und Titel, für die du die Rechte hast – Film-/Serienposter,
 *  Streamingdienst-Logos und Sportfotos sind urheber- bzw. markenrechtlich geschützt.
 *  Alle Texte beschreiben nur allgemein; Umfang/Verfügbarkeit bitte prüfen (`verified: false`).
 */
export const PROGRAM_SLIDER = {
  eyebrow: 'Highlights',
  title: 'Für jeden Abend.',
  accent: 'Dein Programm.',
  // image: lokales Foto in public/slides/ (Originale in design/photos/); focus: horizontaler Bildausschnitt in %
  slides: [
    { tag: 'Live-TV', title: 'Fernsehen live', text: 'Deine Sender in einer App – Umfang je nach Angebot.', icon: 'tv', tone: 'a', image: '/slides/live-tv.webp', focus: 40, verified: false },
    { tag: 'Sport', title: 'Sport & Live-Events', text: 'Stadionatmosphäre für zu Hause – Umfang je nach Angebot.', icon: 'trophy', tone: 'b', image: '/slides/sport.webp', focus: 35, verified: false },
    { tag: 'Filme & Serien', title: 'Kino zu Hause', text: 'Filme und Serien auf Abruf – wann immer du Lust hast.', icon: 'film', tone: 'c', image: '/slides/filme-serien.webp', focus: 20, verified: false },
    { tag: 'Wissen', title: 'Dokus & Reportagen', text: 'Neugierig bleiben: Dokumentationen und Magazine.', icon: 'eye', tone: 'd', image: '/slides/dokus.webp', focus: 30, verified: false },
    { tag: 'Familie', title: 'Kinderwelt', text: 'Familienprogramm für die Kleinen – Jugendschutz je nach App.', icon: 'users', tone: 'e', image: '/slides/kinder.webp', focus: 50, verified: false },
    { tag: 'Musik', title: 'Musik & Konzerte', text: 'Musikkanäle und Konzerte für jede Stimmung.', icon: 'music', tone: 'f', image: '/slides/musik.webp', focus: 50, verified: false },
  ],
};

/**
 * Beliebte Filme & Serien (Poster-Reihe).
 *
 * Jeder Eintrag:
 *   title     Titel (wird unter dem Poster angezeigt)
 *   image     lokaler Pfad, Hochformat 2:3 (empfohlen 800×1200, WebP) – Dateien in public/posters/
 *   type      'movie' | 'series'
 *   genre     Genre (nur eintragen, wenn geprüft)
 *   year      Erscheinungsjahr (nur eintragen, wenn geprüft; leer = wird nicht angezeigt)
 *   href      optionale Detailseite (null = keine Verlinkung; es gibt keine erfundenen Links)
 *   enabled   false = Eintrag wird nicht angezeigt
 *
 * Poster vom Nutzer bereitgestellt.
 */
export const VOD_SHOWCASE = {
  eyebrow: 'Filme & Serien',
  title: 'Beliebte',
  accent: 'Filme & Serien',
  intro: 'Entdecke spannende Unterhaltung für jeden Geschmack.',
  items: [
    { title: 'Lupin', image: '/posters/lupin.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'The Gentlemen', image: '/posters/the-gentlemen.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'Bridgerton', image: '/posters/bridgerton.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'One Piece', image: '/posters/one-piece.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'Nobody Wants This', image: '/posters/nobody-wants-this.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'The Night Agent', image: '/posters/the-night-agent.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'His & Hers', image: '/posters/his-and-hers.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'Black Doves', image: '/posters/black-doves.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'Stranger Things', image: '/posters/stranger-things.webp', type: 'series', genre: null, year: null, href: null, enabled: true },
    { title: 'Spider-Man: Brand New Day', image: '/posters/spider-man-brand-new-day.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'The Odyssey', image: '/posters/the-odyssey.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'The Super Mario Galaxy Movie', image: '/posters/super-mario-galaxy.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'Michael', image: '/posters/michael.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'The Devil Wears Prada 2', image: '/posters/the-devil-wears-prada-2.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'Minions & Monsters', image: '/posters/minions-and-monsters.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'Extrawurst', image: '/posters/extrawurst.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'The Housemaid', image: '/posters/the-housemaid.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
    { title: 'Sinners', image: '/posters/sinners.webp', type: 'movie', genre: null, year: null, href: null, enabled: true },
  ],
};

/** Eckdaten unter "So funktioniert's" – Richtwerte, keine Leistungszusagen */
export const SPECS = [
  { value: '1–5', label: 'Geräte gleichzeitig (je nach Tarif)' },
  { value: '5–10 Mbit/s', label: 'Richtwert für HD' },
  { value: '15–25 Mbit/s', label: 'Richtwert für 4K' },
];

export const STEPS = [
  {
    icon: 'tag',
    title: 'Angebot auswählen',
    text: 'Vergleiche die Pakete und wähle das Angebot, das zu deinem Haushalt passt.',
  },
  {
    icon: 'tv',
    title: 'Kompatibles Gerät einrichten',
    text: 'Installiere die passende App auf deinem Gerät und folge der Einrichtungsanleitung.',
  },
  {
    icon: 'play',
    title: 'Unterstützte Inhalte genießen',
    text: 'Starte die Wiedergabe und nutze die Inhalte, die dein Angebot umfasst.',
  },
];

/** FAQ – sichtbare Antworten und Grundlage für das FAQPage-Markup */
export const FAQ = [
  {
    q: 'Was ist IPTV?',
    a: 'IPTV steht für „Internet Protocol Television“. Dabei werden Fernseh- und Videoinhalte nicht über Antenne, Kabel oder Satellit, sondern über eine Internetverbindung übertragen. Welche Inhalte du darüber sehen darfst, hängt immer von den Lizenzen und Rechten des jeweiligen Anbieters ab.',
  },
  {
    q: 'Welche Geräte werden unterstützt?',
    a: 'Ob dein Gerät geeignet ist, hängt von Betriebssystem, verfügbarer App und Zugangsformat ab. Nenne uns vor der Bestellung das genaue Modell. Im Ratgeber findest du Hinweise für Smart TVs, Fire TV, Android TV, Apple-Geräte und Computer.',
  },
  {
    q: 'Wie funktioniert die Einrichtung?',
    a: 'Prüfe zunächst die passende App und das unterstützte Zugangsformat. Installiere die App aus einer vertrauenswürdigen Quelle und trage deinen eigenen Zugang ein. Teste anschließend Bild, Ton und Programmführer. Der Einrichtungsratgeber erläutert diese Schritte.',
  },
  {
    q: 'Welche Internetgeschwindigkeit wird empfohlen?',
    a: 'Der Bedarf hängt von der Bitrate, Bildqualität und Anzahl gleichzeitiger Streams ab. Entscheidend ist die stabile Verbindung am Wiedergabegerät. Teste bei Aussetzern möglichst per LAN und reduziere parallele Downloads. Eine hohe Tarifgeschwindigkeit allein garantiert keine störungsfreie Wiedergabe.',
  },
  {
    q: 'Wie kann ich den Kundenservice kontaktieren?',
    a: 'Nutze den Kontaktbereich oder den WhatsApp-Button. Beschreibe dein Gerät, deine App und dein Anliegen. Sende keine Passwörter oder vollständigen Playlist-Adressen in öffentlichen Nachrichten.',
  },
  {
    q: 'Welche Inhalte sind verfügbar?',
    a: 'Der Umfang hängt vom konkreten Angebot und den jeweiligen Rechten ab. Frage gewünschte Sender, Filme, Sprachen und Sportübertragungen vor der Bestellung ausdrücklich an. Abbildungen auf der Website ersetzen keine verbindliche Leistungsbeschreibung.',
  },
  {
    q: 'Welche Zahlungsarten werden akzeptiert?',
    a: 'Kläre die aktuell verfügbaren Zahlungsarten vor einer Bestellung mit dem Kontaktteam. Die Tarifübersicht zeigt Laufzeiten und Gerätepreise; aus ihr lässt sich keine bestimmte Zahlungsart ableiten.',
  },
];

export const LEGAL_LINKS = [
  { label: 'Impressum', href: '/impressum' },
  { label: 'Datenschutz', href: '/datenschutz' },
  { label: 'AGB', href: '/agb' },
  { label: 'Widerrufsbelehrung', href: '/widerruf' },
  { label: 'Kontakt', href: '/#kontakt' },
];


/* ==========================================================
   Weitere Startseiten-Abschnitte (Struktur wie Referenz, eigene neutrale Texte)
   Alles hier ist bewusst ohne unbelegte Leistungs-, Test-, Garantie- oder Rechteaussagen formuliert.
   ========================================================== */

/**
 * Zufriedenheitsgarantie-Banner (unter Stats & Kategorien).
 * Nur aktiv lassen, wenn das Testangebot wirklich existiert und so beworben werden darf:
 * `enabled: false` blendet den Banner aus.
 */
export const ADVICE_STRIP = {
  enabled: true,
  icon: 'shield',
  title: 'IPTV erst testen, dann entscheiden',
  text: 'Teste IPTV Nova kostenlos und ohne Zahlungsdaten. Du zahlst erst, wenn Bild, Senderauswahl und Stabilität dich überzeugt haben. Bei Fragen hilft dir unser Support weiter.',
};

/**
 * Kundenstimmen. LEER lassen, bis du echte, freigegebene Bewertungen hast – solange das Array
 * leer ist, wird der Abschnitt nicht angezeigt. Keine erfundenen Bewertungen eintragen.
 * Format: { name: 'Vorname, Ort', text: '…', rating: 5 }
 */
export const REVIEWS = [];

/** "Alles an einem Ort" – Inhalte nach Kategorien */
export const CONTENT_SHOWCASE = {
  eyebrow: 'Vielfalt',
  title: 'Alles, was du liebst.',
  accent: 'An einem Ort.',
  text: 'Vom Sportabend über die neue Serienstaffel bis zum Familienprogramm am Wochenende – gebündelt in einer übersichtlichen Oberfläche.',
  bullets: [
    'Live-TV und Sportkategorien übersichtlich sortiert',
    'Filme und Serien auf Abruf (je nach Angebot)',
    'Programme in verschiedenen Sprachen',
    'Kinder- und Familienprogramm mit Jugendschutz-Option',
  ],
  tiles: [
    { image: '/sports/fussball.webp', title: 'Sport', sub: 'Live-Kategorien' },
    { image: '/slides/filme-serien.webp', title: 'Kino', sub: 'Filme' },
    { image: '/sports/motorsport.webp', title: 'Motorsport', sub: 'Events' },
    { image: '/posters/the-gentlemen.webp', title: 'Serien', sub: 'Staffeln' },
    { image: '/slides/musik.webp', title: 'Musik', sub: 'Shows & Konzerte' },
    { image: '/posters/super-mario-galaxy.webp', title: 'Kids', sub: 'Für die Kleinen' },
  ],
  note: 'Welche Inhalte tatsächlich enthalten sind, hängt vom gewählten Angebot und den jeweiligen Rechten ab.',
};

/** Sport-Abschnitt – Kategorien, keine Zusage zu bestimmten Wettbewerben oder Übertragungsrechten */
export const SPORT = {
  eyebrow: 'Sport',
  title: 'Für Sportfans.',
  accent: 'Live erleben.',
  text: 'Fußball, Motorsport, Tennis und mehr: Sportprogramme sind nach Kategorien sortiert, damit du schnell findest, was du sehen möchtest.',
  tags: ['Fußball', 'Motorsport', 'Tennis', 'Basketball', 'Eishockey', 'Kampfsport'],
  cards: [
    { icon: 'football', title: 'Fußball' },
    { icon: 'racecar', title: 'Motorsport' },
    { icon: 'tennis', title: 'Tennis' },
    { icon: 'basketball', title: 'Basketball' },
    { icon: 'hockey', title: 'Eishockey' },
    { icon: 'boxing', title: 'Kampfsport' },
  ],
  note: 'Hinweis: Welche Wettbewerbe und Übertragungen verfügbar sind, hängt vom Angebot und von den jeweiligen Rechteinhabern ab.',
};

/** Abschluss-CTA vor dem Ratgeber */
export const CTA_BOX = {
  eyebrow: 'Jetzt starten',
  title: 'Bereit für deinen',
  accent: 'Start?',
  text: 'Vergleiche die Pakete, wähle Laufzeit und Geräteanzahl – oder schreib uns, wenn du vorher Fragen hast.',
  perks: ['Einfache Einrichtung', 'Flexible Geräte', 'Transparente Informationen'],
};

/** Ratgeber – Themenkarten; verlinken auf vorhandene Abschnitte (bis es eigene Ratgeber-Seiten gibt) */
export const GUIDES = {
  eyebrow: 'Ratgeber',
  title: 'Alles rund um',
  accent: 'IPTV',
  intro: 'Kurz erklärt: Grundlagen, Geräte, Einrichtung und häufige Fragen.',
  items: [
    { title: 'Was ist IPTV?', text: 'Fernsehen über das Internet – einfach erklärt.', href: '/ratgeber/was-ist-iptv' },
    { title: 'Geräte & Apps', text: 'So wählst du einen passenden Player.', href: '/ratgeber/iptv-player' },
    { title: 'Einrichtung', text: 'Vom Zugang zur ersten Wiedergabe.', href: '/ratgeber/iptv-einrichten' },
    { title: 'Internetgeschwindigkeit', text: 'Bandbreite und Heimnetz richtig planen.', href: '/ratgeber/iptv-internetgeschwindigkeit' },
    { title: 'Tarife vergleichen', text: 'Laufzeiten und Geräteanzahl im Überblick.', href: '/preise' },
    { title: 'Hilfe & Kontakt', text: 'So erreichst du uns bei Fragen.' },
  ],
};

/** "Gut zu wissen" – neutraler Informationstext */
export const KNOWLEDGE = {
  eyebrow: 'Gut zu wissen',
  title: 'IPTV kurz erklärt:',
  accent: 'der schnelle Überblick',
  columns: [
    'Bei IPTV werden Fernseh- und Videoinhalte über eine Internetverbindung übertragen – nicht über Antenne, Kabel oder Satellit. Du brauchst dafür eine stabile Leitung und ein Gerät mit passender App.',
    'Worauf du bei einem Anbieter achten solltest: transparente Preise und Laufzeiten, klar beschriebene Leistungen, erreichbarer Support – und vor allem, dass die angebotenen Inhalte lizenziert sind und du sie rechtmäßig nutzen darfst.',
    'Die Einrichtung ist in der Regel unkompliziert: App installieren, Zugangsdaten eingeben, loslegen. Bei Fragen hilft dir unser Kundenservice weiter.',
  ],
};

export const SPORTS_SHOWCASE = {
  eyebrow: 'Sport',
  title: '',
  accent: 'Live-Sport',
  intro: 'Große Emotionen. Packende Duelle. Die ganze Vielfalt des Sports.',
  items: [
    { title: 'Fußball', image: '/sports/fussball.webp' },
    { title: 'MMA', image: '/sports/mma.webp' },
    { title: 'Motorsport', image: '/sports/motorsport.webp' },
    { title: 'Basketball', image: '/sports/basketball.webp' },
    { title: 'American Football', image: '/sports/american-football.webp' },
    { title: 'Eishockey', image: '/sports/eishockey.webp' },
    { title: 'Tennis', image: '/sports/tennis.webp' },
    { title: 'Boxen', image: '/sports/boxen.webp' },
    { title: 'Wrestling', image: '/sports/wrestling.webp' },
  ],
};
