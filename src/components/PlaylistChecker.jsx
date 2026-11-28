import { useState } from 'react';
import { inspectPlaylist } from '../lib/playlist-check.js';
export default function PlaylistChecker() {
  const [value,setValue]=useState(''), [result,setResult]=useState(null);
  return <section className="knowledge-box seo-block"><h2>M3U-Struktur lokal prüfen</h2><p>Keine Uploads, keine Streamaufrufe. Maximal 1 Million Zeichen. Der Test bewertet die Textstruktur, nicht die Erreichbarkeit.</p>
    <label htmlFor="playlist-text">Text deiner eigenen M3U-Playlist</label><textarea id="playlist-text" rows={8} maxLength={1000000} value={value} onChange={e=>{setValue(e.target.value);setResult(null);}} autoComplete="off" spellCheck={false} style={{width:'100%',maxWidth:'100%',boxSizing:'border-box'}} />
    <div className="cta-row"><button className="btn btn-primary" disabled={!value.trim()} onClick={()=>setResult(inspectPlaylist(value))}>Struktur prüfen</button><button className="btn btn-secondary" onClick={()=>{setValue('');setResult(null);}}>Leeren</button></div>
    <div role="status">{result && <ul><li>EXTM3U-Kopfzeile: {result.header?'vorhanden':'nicht erkannt'}</li><li>EXTINF-Einträge: {result.metadata}</li><li>Medienadressen: {result.addresses}</li><li>Exakt doppelte Adressen: {result.duplicates}</li><li>Andere Datenzeilen: {result.other}</li>{result.html&&<li>HTML erkannt: Prüfe, ob du eine Fehlerseite statt einer Playlist gespeichert hast.</li>}</ul>}</div>
  </section>;
}
