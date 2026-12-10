import { SEO_BY_PATH } from '../config/seo-pages.js';
import { DURATIONS, FAQ, PRICES } from '../config/site.js';
import { PAGE_FAQS } from '../config/page-faqs.js';
export const ORIGIN = 'https://iptvnova.de';
const GUIDE_TITLES = {
  'was-ist-iptv': 'Was ist IPTV? Bedeutung & Voraussetzungen',
  'iptv-anbieter-vergleichen': 'IPTV-Anbieter vergleichen: Worauf achten?',
  'iptv-kaufen': 'IPTV kaufen: Checkliste vor der Bestellung',
  'iptv-kosten': 'IPTV-Kosten berechnen: Abo, App & Hardware',
  'iptv-test-checkliste': 'IPTV-Test: Checkliste für Bild, Ton & Geräte',
  'iptv-einrichten': 'IPTV einrichten: Schritt für Schritt',
  'iptv-player': 'IPTV-Player & Apps: Auswahlhilfe',
  'iptv-smart-tv': 'IPTV auf Smart TV: Apps & Einrichtung',
  'iptv-fire-tv-stick': 'IPTV auf Fire TV Stick einrichten',
  'iptv-android-tv': 'IPTV auf Android TV & Google TV einrichten',
  'iptv-apple-tv-iphone': 'IPTV auf Apple TV, iPhone & iPad',
  'iptv-pc-vlc': 'IPTV am PC & Mac mit VLC prüfen',
  'iptv-box': 'IPTV-Box & Receiver: Kaufcheckliste',
  'iptv-m3u-playlist': 'IPTV-M3U-Playlist: Import & Fehlerprüfung',
  'iptv-epg': 'IPTV-EPG einrichten & Fehler beheben',
  'iptv-aufnahme-catch-up': 'IPTV aufnehmen: Aufnahme, Catch-up & VOD',
  'iptv-internetgeschwindigkeit': 'IPTV: Welche Internetgeschwindigkeit?',
  'iptv-ruckelt': 'IPTV ruckelt oder lädt nicht: Fehlerhilfe',
  'iptv-4k': 'IPTV in 4K: Voraussetzungen & Bildqualität',
  'iptv-sender-sprachen': 'IPTV-Sender & Sprachen: Umfang prüfen',
  'iptv-sport': 'IPTV & Live-Sport: Empfang und Umfang prüfen',
  'iptv-gratis-testen': 'IPTV kostenlos testen: Testline & Trial',
  'iptv-abo': 'IPTV-Abo: Laufzeiten, Geräte & Verlängerung',
  'iptv-deutschland': 'IPTV Deutschland: Sender & Nutzung',
  'smart-iptv-app': 'Smart IPTV: App für Samsung & LG einrichten',
  'iptv-samsung': 'IPTV auf Samsung Smart TV (Tizen)',
  'iptv-lg': 'IPTV auf LG Smart TV (webOS)',
  'stbemu-pro': 'STBEmu Pro: Stalker-Portal einrichten',
  'iptv-sky': 'Sky Q IPTV-Box: Einrichtung & Alternativen',
  'crystal-iptv': 'Crystal IPTV: Player einrichten',
  'iptv-line': 'IPTV-Line: Was ist eine Zugangslinie?',
  'plex-iptv': 'Plex und IPTV: Live-TV & M3U einbinden',
  'cloudstream': 'CloudStream: Android-App für IPTV & Streaming',
  'iptv-extreme-player': 'IPTV Extreme Player: Android einrichten',
  'gse-iptv': 'GSE IPTV Player: iOS, iPad & Android',
  'implayer': 'iMPlayer: IPTV auf Apple TV & iPhone',
  'perfect-player-iptv': 'Perfect Player IPTV: Android einrichten',
  'formuler-box': 'Formuler Z8 Pro & Z10 Pro: Einrichtung',
  'iptv-moenchengladbach': 'IPTV in Mönchengladbach: Anschluss, Einrichtung & Empfang',
  'iptv-gelsenkirchen': 'IPTV in Gelsenkirchen: Anschluss, Einrichtung & Empfang',
  'iptv-aachen': 'IPTV in Aachen: Anschluss, Einrichtung & internationale Inhalte',
  'iptv-braunschweig': 'IPTV in Braunschweig: Anschluss, Einrichtung & Empfang',
  'iptv-kiel': 'IPTV in Kiel: Anschluss, Einrichtung & Empfang',
  'iptv-chemnitz': 'IPTV in Chemnitz: Anschluss, Einrichtung & Empfang',
  'iptv-magdeburg': 'IPTV in Magdeburg: Anschluss, Einrichtung & Empfang',
  'iptv-freiburg-im-breisgau': 'IPTV in Freiburg im Breisgau: Anschluss, Einrichtung & Empfang',
  'iptv-krefeld': 'IPTV in Krefeld: Anschluss, Einrichtung & Empfang',
  'iptv-halle-saale': 'IPTV in Halle (Saale): Anschluss, Einrichtung & Empfang',
  'iptv-mainz': 'IPTV in Mainz: Anschluss, Einrichtung & Empfang',
  'iptv-erfurt': 'IPTV in Erfurt: Anschluss, Einrichtung & Empfang',
  'iptv-luebeck': 'IPTV in Lübeck: Anschluss, Einrichtung & Empfang',
  'iptv-oberhausen': 'IPTV in Oberhausen: Anschluss, Einrichtung & Empfang',
  'iptv-rostock': 'IPTV in Rostock: Anschluss, Einrichtung & Empfang',
  'iptv-kassel': 'IPTV in Kassel: Anschluss, Einrichtung & Empfang',
  'iptv-hagen': 'IPTV in Hagen: Anschluss, Einrichtung & Empfang',
  'iptv-potsdam': 'IPTV in Potsdam: Anschluss, Einrichtung & Empfang',
  'iptv-saarbruecken': 'IPTV in Saarbrücken: Anschluss, Einrichtung & internationale Inhalte',
  'iptv-hamm': 'IPTV in Hamm: Anschluss, Einrichtung & Empfang',
  'iptv-ludwigshafen': 'IPTV in Ludwigshafen am Rhein: Anschluss, Einrichtung & Empfang',
  'iptv-oldenburg': 'IPTV in Oldenburg: Anschluss, Einrichtung & Empfang',
  'iptv-muelheim-an-der-ruhr': 'IPTV in Mülheim an der Ruhr: Anschluss, Einrichtung & Empfang',
  'iptv-osnabrueck': 'IPTV in Osnabrück: Anschluss, Einrichtung & Empfang',
  'iptv-leverkusen': 'IPTV in Leverkusen: Anschluss, Einrichtung & Empfang',
  'iptv-solingen': 'IPTV in Solingen: Anschluss, Einrichtung & Empfang',
  'iptv-berlin': 'IPTV in Berlin: Anschluss, Einrichtung & internationale Inhalte',
  'iptv-hamburg': 'IPTV in Hamburg: Anschluss, Einrichtung & Empfang',
  'iptv-muenchen': 'IPTV in München: Anschluss, Einrichtung & bayerische Inhalte',
  'iptv-koeln': 'IPTV in Köln: Anschluss, Einrichtung & WDR-Inhalte',
  'iptv-frankfurt-am-main': 'IPTV in Frankfurt am Main: Anschluss, Einrichtung & Empfang',
  'iptv-stuttgart': 'IPTV in Stuttgart: Anschluss, Einrichtung & SWR-Programm',
  'iptv-duesseldorf': 'IPTV in Düsseldorf: Anschluss, Einrichtung & internationale Inhalte',
  'iptv-leipzig': 'IPTV in Leipzig: Anschluss, Einrichtung & MDR-Programm',
  'iptv-dortmund': 'IPTV in Dortmund: Anschluss, Einrichtung & Fußball-Livestreams',
  'iptv-essen': 'IPTV in Essen: Anschluss, Einrichtung & Empfang',
  'iptv-bremen': 'IPTV in Bremen: Anschluss, Einrichtung & Radio-Bremen-Programm',
  'iptv-dresden': 'IPTV in Dresden: Anschluss, Einrichtung & MDR-Sachsen-Programm',
  'iptv-hannover': 'IPTV in Hannover: Anschluss, Einrichtung & NDR-Niedersachsen-Programm',
  'iptv-nuernberg': 'IPTV in Nürnberg: Anschluss, Einrichtung & fränkisches Regionalprogramm',
  'iptv-duisburg': 'IPTV in Duisburg: Anschluss, Einrichtung & internationale Senderpakete',
  'iptv-bochum': 'IPTV in Bochum: Anschluss, Einrichtung & Empfang',
  'iptv-wuppertal': 'IPTV in Wuppertal: Anschluss, Einrichtung & Empfang',
  'iptv-bielefeld': 'IPTV in Bielefeld: Anschluss, Einrichtung & WDR OWL',
  'iptv-bonn': 'IPTV in Bonn: Anschluss, Einrichtung & internationale UN-Stadt-Inhalte',
  'iptv-muenster': 'IPTV in Münster: Anschluss, Einrichtung & WDR-Münsterland-Programm',
  'iptv-mannheim': 'IPTV in Mannheim: Anschluss, Einrichtung & SWR-Programm',
  'iptv-karlsruhe': 'IPTV in Karlsruhe: Anschluss, Einrichtung & SWR-Programm',
  'iptv-augsburg': 'IPTV in Augsburg: Anschluss, Einrichtung & BR-Schwaben-Programm',
  'iptv-wiesbaden': 'IPTV in Wiesbaden: Anschluss, Einrichtung & HR-Fernsehen-Programm',
  'iptv-metropolregion-rhein-ruhr': 'IPTV in der Metropolregion Rhein-Ruhr: Anschluss & Empfang',
  'iptv-ruhrgebiet': 'IPTV im Ruhrgebiet: Anschluss, Einrichtung & Empfang',
  'iptv-metropolregion-muenchen': 'IPTV in der Metropolregion München: Anschluss & Empfang',
  'iptv-berlin-brandenburg': 'IPTV in der Hauptstadtregion Berlin-Brandenburg: Anschluss & Empfang',
  'iptv-metropolregion-frankfurt': 'IPTV in der Metropolregion FrankfurtRheinMain: Anschluss & Empfang',
  'iptv-metropolregion-stuttgart': 'IPTV in der Metropolregion Stuttgart: Anschluss & Empfang',
  'iptv-metropolregion-hamburg': 'IPTV in der Metropolregion Hamburg: Anschluss & Empfang',
  'iptv-metropolregion-mitteldeutschland': 'IPTV in der Metropolregion Mitteldeutschland: Anschluss & Empfang',
  'iptv-metropolregion-hannover': 'IPTV in der Metropolregion Hannover-Braunschweig-Göttingen-Wolfsburg: Empfang',
  'iptv-metropolregion-nuernberg': 'IPTV in der Europäischen Metropolregion Nürnberg: Anschluss & Empfang',
  'iptv-metropolregion-nordwest': 'IPTV in der Metropolregion Nordwest (Bremen-Oldenburg): Empfang',
  'iptv-metropolregion-rhein-neckar': 'IPTV in der Metropolregion Rhein-Neckar: Anschluss & Empfang',
  'iptv-fire-tv-stick-modelle': 'IPTV auf Fire TV Stick HD, 4K & 4K Max einrichten',
  'iptv-android-smartphone': 'IPTV auf Android-Smartphone einrichten',
  'iptv-fire-tv-cube': 'IPTV auf Fire TV Cube einrichten',
  'iptv-google-tv-streamer': 'IPTV auf Google TV Streamer 4K einrichten',
  'iptv-chromecast-google-tv': 'IPTV auf Chromecast mit Google TV einrichten',
  'iptv-magenta-tv': 'IPTV auf MagentaTV One & MagentaTV Stick',
  'iptv-vodafone-gigatv': 'IPTV auf Vodafone GigaTV Box einrichten',
  'iptv-nvidia-shield': 'IPTV auf NVIDIA Shield TV Pro einrichten',
  'iptv-android-tablet': 'IPTV auf Android-Tablet einrichten',
  'iptv-sony-bravia': 'IPTV auf Sony Bravia (Google TV) einrichten',
  'iptv-hisense-vidaa': 'IPTV auf Hisense Smart-TV (VIDAA OS)',
  'iptv-tcl-google-tv': 'IPTV auf TCL Smart-TV (Google TV) einrichten',
  'iptv-philips-smart-tv': 'IPTV auf Philips Smart-TV einrichten',
  'iptv-panasonic-smart-tv': 'IPTV auf Panasonic Smart-TV einrichten',
  'iptv-fire-tv-fernseher': 'IPTV auf Fire TV Fernseher einrichten',
  'iptv-xiaomi-tv-box': 'IPTV auf Xiaomi TV Box S (3. Gen) einrichten',
  'iptv-xiaomi-tv-stick': 'IPTV auf Xiaomi TV Stick 4K einrichten',
  'iptv-formuler-z11-z12': 'IPTV auf Formuler Z11 Pro, Z11 Pro Max & Z12 Ultra',
  'iptv-mag-5xx': 'IPTV auf MAG 520w3, 524w3 & 544w3 einrichten',
  'iptv-waipu-stick': 'IPTV auf waipu.tv 4K Stick einrichten',
  'iptv-dreambox': 'IPTV auf Dreambox (Enigma2) einrichten',
  'iptv-vu-plus': 'IPTV auf VU+ Uno 4K SE & Zero 4K einrichten',
  'iptv-octagon-sf8008': 'IPTV auf Octagon SF8008 (Enigma2) einrichten',
  'iptv-zgemma-h7': 'IPTV auf Zgemma H7 (Enigma2) einrichten',
  'iptv-homatics-box': 'IPTV auf Homatics Box R 4K Plus einrichten',
  'iptv-mecool-km2': 'IPTV auf Mecool KM2 Plus einrichten',
  'iptv-ugoos-am6b': 'IPTV auf Ugoos AM6B Plus einrichten',
  'iptv-buzz-tv': 'IPTV auf Buzz TV Box einrichten',
  'iptv-android-tv-box': 'IPTV auf Android-TV-Box einrichten (X96, H96, Tanix)',
  'iptv-roku': 'IPTV auf Roku: Möglichkeiten & Alternativen',
  'iptv-onn-4k-pro': 'IPTV auf onn 4K Pro (Google TV) einrichten',
  'iptv-xbox': 'IPTV auf Xbox Series X|S: Möglichkeiten & Grenzen',
  'iptv-playstation-5': 'IPTV auf PlayStation 5: Möglichkeiten & Alternativen',
  'iptv-raspberry-pi': 'IPTV auf Raspberry Pi mit Kodi & LibreELEC',
  'iptv-linux': 'IPTV auf Linux-PC & Mini-PC einrichten',
  'ibo-player-pro': 'IBO Player Pro: IPTV-App für Android & iOS einrichten',
  'ott-navigator': 'OTT Navigator: IPTV-App für Android & Fire TV',
  'vlc-player-iptv': 'VLC als IPTV-Player: M3U-Streams auf allen Geräten',
  'televizo-iptv': 'Televizo IPTV-Player: Android & Fire TV einrichten',
  'duplex-play': 'Duplex Play: Stalker-Portal & M3U einrichten',
  'net-iptv': 'Net IPTV: Samsung & LG Smart TV einrichten',
  'flix-iptv': 'Flix IPTV: Apple TV & iPhone einrichten',
  'set-iptv': 'Set IPTV: Samsung Tizen einrichten',
  'bay-iptv-samsung': 'Bay IPTV: Samsung Smart TV einrichten',
  'hotplayer-iptv': 'HotPlayer IPTV: LG webOS einrichten',
  'purple-player-iptv': 'Purple Player: IPTV mit Purple Code einrichten',
  'lazy-iptv-deluxe': 'Lazy IPTV Deluxe: M3U-Player für Android',
  'sparkle-tv-iptv': 'Sparkle TV: IPTV für iPhone & Apple TV',
  'iptv-pro': 'IPTV Pro: Android-Player mit M3U einrichten',
  'prog-tv': 'ProgTV: M3U & EPG unter Android einrichten',
  'ottplayer': 'OttPlayer: Web-Portal & Multi-Gerät-Nutzung',
  'smart-stb': 'Smart STB: Stalker-Portal auf Android',
  'iptvx': 'IPTVX: Native IPTV-App für macOS & Apple TV',
  'iplaytv': 'iPlayTV: M3U-IPTV-Player für macOS & iOS',
  'uhf-iptv': 'UHF IPTV: Leichter Android-Player einrichten',
  'rocket-streams-iptv': 'Rocket Streams: IPTV für Android & Fire TV',
  'megacubo': 'Megacubo: IPTV-Player für Windows & Linux',
  'myiptv-player': 'My IPTV Player: Windows-App einrichten',
  'hypnotix': 'Hypnotix: IPTV unter Linux Mint einrichten',
  'jellyfin-iptv': 'Jellyfin & IPTV: Live-TV im Heimserver nutzen',
  'emby-iptv': 'Emby & IPTV: Live-TV & DVR einrichten',
  'mx-player-iptv': 'MX Player als IPTV-Player: M3U-Streams öffnen',
  'smarters-player-lite': 'IPTV Smarters Lite: Kostenloser Player einrichten',
  'magentatv-app': 'MagentaTV App: Streaming-Dienst der Telekom',
  'zattoo': 'Zattoo: Live-TV-Streaming für DACH',
  'waipu-tv': 'waipu.tv: Deutsches Live-TV-Streaming',
  'joyn': 'Joyn: Kostenloser TV-Stream von ProSiebenSat.1',
  'vodafone-gigatv-app': 'Vodafone GigaTV App: TV-Streaming für Vodafone-Kunden',
  'pluto-tv': 'Pluto TV: Kostenloser Streaming-Dienst in Deutschland',
  'samsung-tv-plus': 'Samsung TV Plus: Kostenlose Channels auf Samsung TV',
  'wow-sky': 'WOW (Sky): Sport & Entertainment per Streaming',
};
export function metadata(path) {
  const guide = SEO_BY_PATH[path];
  const plan = DURATIONS.find(d => path === `/plan/${d.slug}`);
  const base = {
    '/': ['IPTV Deutschland: Tarife, Test & Einrichtung | IPTV Nova', 'IPTV Nova für Deutschland: Vergleiche Laufzeiten und Geräteoptionen, frage einen Test an und finde Anleitungen für Apps, Playlists und Einrichtung.'],
    '/preise': ['IPTV-Abo: Preise & Geräteoptionen | IPTV Nova', 'Vergleiche IPTV-Nova-Preise für 1, 3, 6 oder 12 Monate und bis zu fünf Geräte. Wähle die passende Laufzeit und öffne die zugehörige Bestellanfrage.'],
    '/testen': ['IPTV kostenlos testen: Testzugang anfragen | IPTV Nova', 'Frage deinen kostenlosen IPTV-Test bei Nova an. Prüfe Bild, Ton und Bedienung auf deinem Gerät, bevor du dich für eine Laufzeit entscheidest.'],
    '/ratgeber': ['IPTV-Ratgeber: Geräte, Apps & Einrichtung | IPTV Nova', 'IPTV verständlich erklärt: Angebote vergleichen, Geräte vorbereiten, Playlists einrichten und Fehler eingrenzen. Finde die passende Anleitung.'],
  }[path];
  const legalTitle = {'/impressum':'Impressum','/datenschutz':'Datenschutzerklärung','/agb':'Allgemeine Geschäftsbedingungen','/widerruf':'Widerrufsbelehrung'}[path];
  const title = guide ? `${GUIDE_TITLES[path.split('/').pop()] || guide.title} | IPTV Nova` : base?.[0] || (plan ? `${plan.name} IPTV bestellen | IPTV Nova` : legalTitle ? `${legalTitle} – IPTV Nova` : 'Seite nicht gefunden – IPTV Nova');
  const legalDescriptions = {
    '/impressum':'Impressum von IPTV Nova: vorgesehene Angaben zu Betreiber, Kontakt und Verantwortlichkeit. Diese Informationsseite wird derzeit vervollständigt.',
    '/datenschutz':'Datenschutzhinweise von IPTV Nova zu Website, Kontakt und Anfragen. Die Angaben zur verantwortlichen Stelle und Datenverarbeitung werden vervollständigt.',
    '/agb':'Allgemeine Geschäftsbedingungen von IPTV Nova: Übersicht der vorgesehenen Vertragsinformationen. Die Bedingungen werden derzeit vervollständigt.',
    '/widerruf':'Informationen zum Widerruf bei IPTV Nova. Die Angaben zu Verfahren, Ansprechpartner und Bedingungen werden derzeit vervollständigt.',
  };
  const description = guide?.description || base?.[1] || (plan ? `Wähle die Geräteanzahl für dein IPTV-Nova-Paket mit ${plan.name} Laufzeit und sende deine Bestellanfrage. Preis und Paket werden vor dem Absenden angezeigt.` : legalDescriptions[path] || 'Diese Seite wurde nicht gefunden. Über die Startseite, die IPTV-Tarife oder den Ratgeber findest du passende Informationen und Kontaktmöglichkeiten.');
  const ogType = guide ? 'article' : 'website';
  return { title, description, canonical: ORIGIN + path, indexable: !!guide || !!base, guide, ogType };
}
export function structuredData(path) {
  const m = metadata(path), g = m.guide;
  const graph = [
    { '@type':'Organization', '@id':ORIGIN+'/#org', name:'IPTV Nova', url:ORIGIN+'/', logo:ORIGIN+'/favicon.svg' },
    { '@type':'WebSite', '@id':ORIGIN+'/#website', name:'IPTV Nova', url:ORIGIN+'/', inLanguage:'de-DE', publisher:{'@id':ORIGIN+'/#org'} },
  ];
  if(m.indexable){const pageType=g?'Article':path==='/ratgeber'?'CollectionPage':'WebPage';const dateModified=new Date().toISOString().split('T')[0];graph.push({'@type':pageType,'@id':m.canonical+(g?'#article':'#webpage'),url:m.canonical,name:m.title,...(g?{headline:m.title.replace(/\s*\|\s*IPTV Nova$/,''),author:{'@id':ORIGIN+'/#org'},datePublished:'2026-11-01',dateModified}:{}),description:m.description,inLanguage:'de-DE',isPartOf:{'@id':ORIGIN+'/#website'},publisher:{'@id':ORIGIN+'/#org'},...(path!=='/'?{breadcrumb:{'@id':m.canonical+'#breadcrumb'}}:{}),...(g?.sources?.length?{citation:g.sources.map(s=>s.url)}:{})});}
  if (path !== '/' && m.indexable) graph.push({ '@type':'BreadcrumbList', '@id':m.canonical+'#breadcrumb', itemListElement: [
    { '@type':'ListItem', position:1, name:'Startseite', item:ORIGIN+'/' },
    ...(g ? [{ '@type':'ListItem', position:2, name:'Ratgeber', item:ORIGIN+'/ratgeber' }] : []),
    { '@type':'ListItem', position:g ? 3 : 2, name:g?.title || ({'/preise':'Preise','/testen':'Kostenlos testen','/ratgeber':'Ratgeber'}[path]), item:m.canonical },
  ] });
  const faqs = g?.faq || PAGE_FAQS[path] || (path === '/' ? FAQ.filter(f => !f.a.includes('PLATZHALTER')) : []);
  if (faqs.length) graph.push({ '@type':'FAQPage', '@id':m.canonical+'#faq-schema', mainEntity:faqs.map(f => ({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}})) });
  if(path==='/preise') graph.push({'@type':'Service','@id':ORIGIN+'/preise#service',name:'IPTV-Nova-Abonnement',serviceType:'IPTV-Abonnement',url:m.canonical,provider:{'@id':ORIGIN+'/#org'},hasOfferCatalog:{'@type':'OfferCatalog',name:'Laufzeiten und Geräteoptionen',itemListElement:Object.entries(PRICES).flatMap(([devices,prices])=>DURATIONS.map(d=>({'@type':'Offer',name:`${d.name}, ${devices} ${devices==='1'?'Gerät':'Geräte'}`,price:prices[d.months],priceCurrency:'EUR',url:ORIGIN+`/plan/${d.slug}?geraete=${devices}`,itemOffered:{'@type':'Service',name:`IPTV Nova: ${d.name}, ${devices} ${devices==='1'?'Gerät':'Geräte'}`}})))}});
  return {'@context':'https://schema.org','@graph':graph};
}
export function updateHead(path) {
  const m = metadata(path);
  document.title = m.title;
  const set = (selector, attr, value) => { const el = document.querySelector(selector); if(el) el.setAttribute(attr,value); };
  set('meta[name="description"]','content',m.description);
  set('link[rel="canonical"]','href',m.canonical);
  set('meta[name="robots"]','content',m.indexable ? 'index, follow' : 'noindex, follow');
  for(const prefix of ['og','twitter']) {
    set(`meta[${prefix === 'og' ? 'property' : 'name'}="${prefix}:title"]`,'content',m.title);
    set(`meta[${prefix === 'og' ? 'property' : 'name'}="${prefix}:description"]`,'content',m.description);
  }
  set('meta[property="og:url"]','content',m.canonical);
  set('meta[property="og:type"]','content',m.ogType);
  let script = document.querySelector('script[type="application/ld+json"]');
  if(!script) { script = document.createElement('script'); script.type='application/ld+json'; document.head.append(script); }
  script.textContent = JSON.stringify(structuredData(path));
}
