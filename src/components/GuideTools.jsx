import { useState } from 'react';
import { DURATIONS, PRICES } from '../config/site.js';

const euros = value => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(value);
export default function GuideTools({ path }) {
  const [devices, setDevices] = useState(1);
  const [appCost, setAppCost] = useState('0');
  const [hardware, setHardware] = useState('0');
  const extras = Math.max(0, Number(appCost) || 0) + Math.max(0, Number(hardware) || 0);
  if (path === '/ratgeber/iptv-kosten') return <section className="seo-block" aria-labelledby="cost-tool-title">
    <h2 id="cost-tool-title">Deine Kosten für eine Laufzeit berechnen</h2>
    <p>Die Abo-Preise kommen direkt aus unserer Tarifübersicht. Trage zusätzliche App- und Hardwarekosten für den jeweiligen Zeitraum ein. Null bedeutet hier nur, dass du keinen Zusatzbetrag eingetragen hast.</p>
    <div className="seo-tool-fields">
      <label>Geräteoption<select value={devices} onChange={e => setDevices(Number(e.target.value))}>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Gerät' : 'Geräte'}</option>)}</select></label>
      <label>Zusätzliche App-Kosten (€)<input type="number" min="0" step="0.01" value={appCost} onChange={e=>setAppCost(e.target.value)} /></label>
      <label>Einmalige Hardwarekosten (€)<input type="number" min="0" step="0.01" value={hardware} onChange={e=>setHardware(e.target.value)} /></label>
    </div>
    <div className="seo-table-wrap"><table className="seo-table"><caption>Gesamtbetrag und rechnerischer Monatswert; kein monatlicher Zahlungsplan</caption><thead><tr><th scope="col">Laufzeit</th><th scope="col">Abo</th><th scope="col">Mit Zusatzkosten</th><th scope="col">Pro Monat gerechnet</th></tr></thead><tbody>{DURATIONS.map(d => <tr key={d.slug}><th scope="row">{d.name}</th><td>{euros(PRICES[devices][d.months])}</td><td>{euros(PRICES[devices][d.months] + extras)}</td><td>{euros((PRICES[devices][d.months] + extras) / d.months)}</td></tr>)}</tbody></table></div>
    <p>Internetanschluss und Strom sind nicht eingerechnet. Wenn deine App jährlich abrechnet, passe den Zusatzbetrag für den Vergleichszeitraum an. Einmalige Hardwarekosten fallen bei einer späteren Verlängerung nicht erneut an.</p>
  </section>;
  const tables = {
    '/ratgeber/iptv-anbieter-vergleichen': ['Vergleichsvorlage für zwei Angebote', ['Kriterium', 'Was du festhältst', 'Wann es relevant ist'], [
      ['Muss-Inhalte', 'Konkrete Sender, Sendungen und Sprachen; schriftliche Bestätigung', 'Vor jedem Preisvergleich'],
      ['Geräte und App', 'Exaktes Modell, Systemversion, App und mögliche Lizenzkosten', 'Vor dem Testzugang'],
      ['Parallele Nutzung', 'Zulässige gleichzeitige Wiedergaben, nicht nur installierte Geräte', 'Bei mehreren Zuschauern'],
      ['Kosten und Laufzeit', 'Gesamtbetrag, Vorauszahlung und Verlängerungsbedingungen', 'Vor der Bestellung'],
      ['Eigener Test', 'Datum, Uhrzeit, Gerät, LAN/WLAN und beobachtete Probleme', 'Bei beiden Angeboten unter gleichen Bedingungen'],
    ]],
    '/ratgeber/iptv-einrichten': ['Welches Zugangsformat hast du?', ['Du hast erhalten', 'Was du in der App suchst', 'Häufiger Fehler'], [
      ['Eine Playlist-URL', 'Playlist hinzufügen / M3U-URL', 'Die URL enthält beim Kopieren Leerzeichen oder fehlt am Ende'],
      ['Serveradresse, Nutzername und Passwort', 'Die vom Anbieter benannte kompatible Login-Methode', 'Serveradresse und Playlist-Feld werden verwechselt'],
      ['Ein Konto für eine bestimmte Anbieter-App', 'Anmeldung in genau dieser App', 'Zugangsdaten werden in einen beliebigen Player eingegeben'],
      ['Eine EPG-Adresse', 'Programmführer / EPG-Quelle', 'Die EPG-Adresse wird als Videoplaylist eingetragen'],
    ]],
    '/ratgeber/iptv-ruckelt': ['Symptom und nächste Gegenprobe', ['Beobachtung', 'Nächster sinnvoller Test', 'Was du daraus lernst'], [
      ['Ein Sender lädt nicht', 'Andere Sender bei gleichem Zugang öffnen', 'Ob nur die Quelle oder der gesamte Zugang betroffen ist'],
      ['Alle Streams puffern', 'Parallele Downloads stoppen und LAN gegen WLAN vergleichen', 'Ob das Heimnetz einen wesentlichen Einfluss hat'],
      ['Ton ohne Bild', 'Anderen Inhalt und unterstützten Decoder testen', 'Ob das Videoformat eine Rolle spielt'],
      ['Fehler erst beim zweiten Gerät', 'Erste Wiedergabe beenden und erneut testen', 'Ob ein Verbindungslimit die Ursache sein könnte'],
    ]],
    '/ratgeber/iptv-test-checkliste': ['Ein Testprotokoll, das du wiederverwenden kannst', ['Prüfung', 'Notiere', 'Praktische Gegenprobe'], [
      ['Start und Umschalten', 'App, Gerät, Uhrzeit und wiederholte Fehlermeldung', 'Mehrere Inhalte nacheinander öffnen'],
      ['Bild und Ton', 'Unschärfe, Aussetzer oder hörbaren Zeitversatz', 'Ruhige Szene und schnelle Bewegung vergleichen'],
      ['Bedienung und EPG', 'Lesbarkeit, Fernbedienung und angezeigte Sendezeit', 'Einen bekannten Programmplatz öffnen'],
      ['Haushaltsnutzung', 'Anzahl aktiver Streams und Netzwerkauslastung', 'Nur innerhalb des bestätigten Verbindungslimits prüfen'],
    ]],
    '/ratgeber/iptv-kaufen': ['Vor dem Absenden: vier Punkte abhaken', ['Punkt', 'Deine Entscheidung', 'Wenn noch etwas fehlt'], [
      ['Inhalte', 'Meine unverzichtbaren Programme sind ausdrücklich bestätigt', 'Leistungsbeschreibung anfragen'],
      ['Technik', 'Mein Gerät und meine App wurden mit diesem Zugang getestet', 'Testanfrage stellen und Ergebnis notieren'],
      ['Preis', 'Laufzeit, Geräteoption und Zusatzkosten sind bekannt', 'Gesamtpreis statt nur Monatswert vergleichen'],
      ['Abwicklung', 'Zahlung, Zugangserhalt und Vertragsbedingungen sind geklärt', 'Vor dem Absenden beim Kontaktteam nachfragen'],
    ]],
  };
  const table = tables[path];
  if (!table) return null;
  return <section className="seo-block"><h2>{table[0]}</h2><div className="seo-table-wrap"><table className="seo-table"><thead><tr>{table[1].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{table[2].map(row=><tr key={row[0]}>{row.map((cell,i)=>i===0?<th scope="row" key={cell}>{cell}</th>:<td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div></section>;
}
