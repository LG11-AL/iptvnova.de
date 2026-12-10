const p = (slug, title, description, intro, sections, faq, related) => ({
  path: `/ratgeber/${slug}`, title, description, intro,
  sections: sections.map(([heading, ...paragraphs]) => ({ heading, paragraphs })),
  faq: faq.map(([q, a]) => ({ q, a })), related, group: 'Geräte und Einrichtung',
});
export const DEVICES = [
  p('iptv-fire-tv-stick-modelle',
    'IPTV auf Fire TV Stick: HD, 4K und 4K Max im Vergleich',
    'Welches Fire-TV-Stick-Modell eignet sich für IPTV? HD, 4K und 4K Max im Vergleich: Auflösung, WLAN-Generation und App-Einrichtung erklärt.',
    'Die drei aktuellen Fire-TV-Stick-Modelle unterscheiden sich in Auflösung, WLAN-Generation und Speicher – für IPTV sind diese Unterschiede beim Einrichten und im Dauerbetrieb spürbar.',
    [
      ['Modellunterschiede verstehen', 'Der Fire TV Stick HD überträgt maximal 1080p und nutzt Wi-Fi 5. Er eignet sich für Streams in HD-Qualität, gibt 4K-Inhalte aber nicht in voller Auflösung wieder. Der Fire TV Stick 4K unterstützt 4K HDR und Dolby Vision bei Wi-Fi 5. Der Fire TV Stick 4K Max erweitert das um Wi-Fi 6 und Wi-Fi 6E sowie mehr Arbeitsspeicher, was bei mehreren gleichzeitig geöffneten Apps und schnellen Kanalwechseln einen Unterschied macht.', 'Für einen Haushalt ohne 4K-Fernseher reicht der HD-Stick. Wer 4K-Streams nutzen möchte und ein dichtes WLAN-Umfeld hat, profitiert vom 4K Max. Die App-Auswahl und der Einrichtungsweg sind bei allen drei Modellen identisch.'],
      ['Apps aus dem Amazon App Store einrichten', 'Alle Fire-TV-Stick-Modelle laufen unter Fire OS und nutzen den Amazon App Store. IPTV Smarters Pro und STBEmu Pro sind dort direkt verfügbar und lassen sich ohne zusätzliche Schritte installieren. Nach der Installation gibst du die Zugangsdaten deines Anbieters ein: M3U-Playlist-URL, Xtream-Codes-Login oder Stalker-Portal-Adresse, je nachdem was dein Anbieter bereitstellt.', 'TiviMate ist nicht im Amazon App Store erhältlich und muss über einen Umweg installiert werden. Öffne dazu den App Store und lade zunächst die App Downloader herunter. Damit kannst du APK-Dateien aus dem Internet laden und installieren. Der Entwicklermodus muss vorher aktiviert sein.'],
      ['Entwicklermodus und Sideloading aktivieren', 'Um Apps außerhalb des Amazon App Stores zu installieren, öffne Einstellungen → Mein Fire TV → Entwickleroptionen und aktiviere dort Unbekannte Quellen installieren. Danach kannst du über die Downloader-App die APK-Datei von TiviMate herunterladen und installieren. Die Bezahlung der TiviMate-Premium-Lizenz erfolgt separat über Google Play auf einem Android-Gerät oder per Browser.', 'Prüfe nach der Installation, ob Bild und Ton stabil laufen. Für 4K-Streams empfiehlt sich eine Internetverbindung von mindestens 25 Mbit/s. Wenn Streams auf dem HD-Modell in 4K geliefert werden, zeigt der Fernseher die maximal mögliche Auflösung des Sticks, also 1080p.'],
      ['Netzwerkverbindung und Stabilität', 'Fire-TV-Sticks verbinden sich ausschließlich über WLAN. Platziere den Router möglichst ohne Hindernisse in Sichtlinie zum Fernseher. Der 4K Max mit Wi-Fi 6 profitiert von einem kompatiblen Router stärker als die älteren Modelle. Wenn Streams regelmäßig unterbrochen werden, prüfe zunächst die WLAN-Signalstärke in den Fire-TV-Netzwerkeinstellungen und anschließend die Paketlaufzeit deines Internetanschlusses.', 'Ein WLAN-Extender oder Powerline-Adapter kann helfen, wenn der Router weit entfernt ist. Eine direkte Ethernet-Verbindung ist beim Stick nicht möglich; wer diese bevorzugt, sollte einen Fire TV Cube oder eine Android-TV-Box mit Ethernet-Anschluss in Betracht ziehen.'],
    ],
    [
      ['Kann ich TiviMate auf dem Fire TV Stick nutzen?', 'Ja, aber nicht direkt aus dem Amazon App Store. Aktiviere den Entwicklermodus, installiere die Downloader-App und lade die TiviMate-APK über die angegebene Bezugsquelle. Die Premium-Lizenz erwirbst du separat über Google Play auf einem anderen Gerät.'],
      ['Welches Modell empfiehlt sich für IPTV?', 'Wenn dein Fernseher 4K unterstützt und das WLAN-Netz voll ausgelastet ist, lohnt sich der 4K Max wegen Wi-Fi 6. Für 1080p-Betrieb reicht der HD-Stick. Der 4K ist ein sinnvoller Mittelweg mit Dolby-Vision-Unterstützung.'],
    ],
    ['iptv-fire-tv-stick', 'stbemu-pro', 'iptv-android-tv', 'iptv-box']
  ),

  p('iptv-android-smartphone',
    'IPTV auf Android-Smartphone einrichten',
    'IPTV auf dem Android-Smartphone: Welche Apps aus dem Play Store geeignet sind, wie mobile Daten und Bildschirmübertragung funktionieren.',
    'Android-Smartphones bieten über den Google Play Store Zugang zu allen gängigen IPTV-Apps und lassen sich wahlweise als eigenständiges Wiedergabegerät oder als Bildschirmübertragungsquelle zum Fernseher nutzen.',
    [
      ['IPTV-Apps aus dem Play Store', 'Der Google Play Store stellt auf Android-Smartphones Apps wie TiviMate, GSE Smart IPTV und IPTV Smarters Pro bereit. Diese Apps werden direkt installiert, ohne dass Entwicklermodus oder Sideloading nötig wären. TiviMate ist auf Smartphones in einer eigenständigen Version verfügbar, die sich von der Android-TV-Version unterscheidet.', 'Nach der Installation richtest du die App mit deinen Zugangsdaten ein: M3U-URL, Xtream-Codes-Login oder Stalker-Portal, je nach Angebot deines Anbieters. Die Bedienung ist auf Touchscreens optimiert; für die Steuerung über den Fernseher empfiehlt sich die Bildschirmübertragung.'],
      ['WLAN und mobile Daten', 'IPTV über WLAN ist die zuverlässigste Option zu Hause. Über mobile Daten ist die Nutzung grundsätzlich möglich, aber datenintensiv. Eine Stunde HD-Stream verbraucht je nach Codec und Auflösung grob einen bis mehrere Gigabyte – prüfe dein Datenvolumen und frage deinen Anbieter nach genauen Bitraten, bevor du regelmäßig mobil streamst.', 'Bei schlechtem Mobilfunksignal bricht der Stream häufiger ab als zu Hause. VPN-Apps können die Verbindung zusätzlich belasten; teste ohne VPN, wenn Probleme auftreten.'],
      ['Bildschirmübertragung zum Fernseher', 'Wenn du IPTV vom Smartphone auf den Fernseher übertragen möchtest, gibt es mehrere Wege. Miracast ermöglicht eine kabellose Bildschirmspiegelung, sofern Fernseher und Smartphone das unterstützen. Alternativ kannst du das Smartphone-Display per Chromecast auf den Fernseher übertragen, wenn ein Chromecast oder Chromecast mit Google TV am Fernseher angeschlossen ist.', 'Manche IPTV-Apps unterstützen direktes Casting einzelner Streams an Chromecast-Geräte, ohne das gesamte Display zu spiegeln. Das spart Akkuleistung und ermöglicht die weitere Nutzung des Smartphones während der Wiedergabe.'],
      ['Hochformat und Querformat', 'Die meisten IPTV-Apps wechseln automatisch zwischen Hoch- und Querformat. Im Querformat wird das Videobild größer dargestellt; das Hochformat eignet sich für Programmlisten und Einstellungsmenüs. Wenn dein Gerät die Ausrichtung sperrt, prüfe die Rotationssperre in den Schnelleinstellungen des Smartphones.', 'Bei Problemen mit der App-Darstellung kann ein Neustart der App helfen. Prüfe außerdem, ob Energiesparmodi die Hintergrundaktivität der App einschränken, wenn der Bildschirm dunkel wird.'],
    ],
    [
      ['Kann ich IPTV auf dem iPhone und Android nutzen?', 'Ja, beide Plattformen unterstützen IPTV-Apps, aber die verfügbaren Apps unterscheiden sich. TiviMate ist nur für Android verfügbar. Für iOS gibt es GSE Smart IPTV, iMPlayer und Crystal IPTV.'],
      ['Wie viel Datenvolumen verbraucht IPTV?', 'Das hängt vom Codec und der Auflösung des Streams ab. Frage deinen IPTV-Anbieter nach der genauen Bitrate. Als Orientierung: HD-Streams verbrauchen mehr als SD-Streams. Teste die tatsächliche Nutzung in deinem Datentarif, bevor du mobil regelmäßig streamst.'],
    ],
    ['iptv-android-tv', 'gse-iptv', 'iptv-player', 'iptv-m3u-playlist']
  ),

  p('iptv-fire-tv-cube',
    'IPTV auf Fire TV Cube einrichten',
    'Fire TV Cube für IPTV nutzen: Ethernet-Anschluss, Alexa-Steuerung und App-Einrichtung über Amazon App Store und Sideloading erklärt.',
    'Der Fire TV Cube ist das leistungsstärkste Fire-OS-Gerät von Amazon und bietet gegenüber den Sticks einen Ethernet-Anschluss und freihändige Alexa-Steuerung – beides nützlich für IPTV.',
    [
      ['Vorteile gegenüber dem Fire TV Stick', 'Der Fire TV Cube verbindet sich anders als die Fire-TV-Sticks auch per Ethernet direkt mit dem Netzwerk. Eine kabelgebundene Verbindung ist stabiler als WLAN und vermeidet Schwankungen, die bei 4K-IPTV-Streams sichtbar werden. Wenn dein Router nahe am Fernseher steht, lohnt es sich, ein Netzwerkkabel zu legen.', 'Der Cube hat zudem mehr Arbeitsspeicher als die Stick-Modelle, was sich beim Wechseln zwischen Kanälen und Öffnen von Menüs bemerkbar macht. Die Alexa-Funktion ermöglicht freihändige Steuerung per Sprachbefehl, auch ohne die Fernbedienung in die Hand zu nehmen.'],
      ['App-Einrichtung unter Fire OS', 'Der Cube läuft unter Fire OS und nutzt denselben Amazon App Store wie die Sticks. IPTV Smarters Pro und STBEmu Pro sind dort direkt verfügbar. Für TiviMate gilt dasselbe wie beim Stick: Du musst den Entwicklermodus aktivieren (Einstellungen → Mein Fire TV → Entwickleroptionen) und die App über Downloader sideloaden.', 'Die Zugangsdaten – M3U-URL, Xtream-Codes-Login oder Stalker-Portal-Adresse – bekommst du von deinem IPTV-Anbieter. Die Einrichtung in der jeweiligen App ist dieselbe wie auf allen anderen Fire-OS-Geräten.'],
      ['Alexa und HDMI-CEC', 'Über Alexa kannst du mit Sprachbefehlen Sender wechseln, die Lautstärke regeln und Apps öffnen, sofern die IPTV-App Alexa-Befehle unterstützt. IPTV-Apps, die keinen Alexa-Skill haben, lassen sich trotzdem per Sprachbefehl starten. Über HDMI-CEC kann der Cube den Fernseher einschalten und die Eingangsquelle wechseln.', 'Prüfe in den HDMI-CEC-Einstellungen deines Fernsehers, ob diese Funktion aktiviert ist. Der Hersteller kann die Funktion unter unterschiedlichen Namen anbieten, z. B. Anynet+ bei Samsung oder Simplink bei LG.'],
      ['Aufstellung und Verkabelung', 'Der Cube wird auf eine Fläche nahe dem Fernseher gestellt und über HDMI verbunden, nicht wie ein Stick direkt in den HDMI-Anschluss gesteckt. Das erfordert ein HDMI-Kabel und einen freien Platz, z. B. auf dem Rack unter dem Fernseher. Plane die Kabelführung für Strom und HDMI vorab ein, damit keine Kabel offen sichtbar verlaufen.', 'Der Ethernet-Anschluss befindet sich am Gerät selbst. Wenn der Router weiter entfernt steht, kannst du ein Powerline-Adapter-Set nutzen, um Ethernet vom Router bis zum Fernseher zu bringen, ohne Kabel durch die Wohnung zu verlegen.'],
    ],
    [
      ['Ist der Fire TV Cube besser als der Stick für IPTV?', 'Für IPTV bietet der Cube den Vorteil eines Ethernet-Anschlusses und etwas mehr Leistung. Wenn du 4K-Streams über eine kabelgebundene Verbindung nutzen möchtest, ist der Cube die bessere Wahl. Für WLAN-Betrieb mit HD-Streams reicht der 4K Max Stick.'],
      ['Kann ich denselben IPTV-Zugang auf Cube und Stick nutzen?', 'Das hängt von der erlaubten Geräteanzahl deines Anbieters ab. Viele Zugänge erlauben eine festgelegte Anzahl gleichzeitiger Streams. Prüfe die Bedingungen bei deinem Anbieter, bevor du mehrere Geräte gleichzeitig nutzt.'],
    ],
    ['iptv-fire-tv-stick', 'iptv-fire-tv-stick-modelle', 'stbemu-pro', 'iptv-android-tv']
  ),

  p('iptv-google-tv-streamer',
    'IPTV auf Google TV Streamer 4K einrichten',
    'IPTV auf dem Google TV Streamer 4K einrichten: Android TV Apps, Play Store, HDMI 2.1 und Netzwerkoptionen des 2024er Google-Streamers im Überblick.',
    'Der Google TV Streamer 4K (2024) ist Googles Nachfolger des Chromecast mit Google TV und bietet mehr Leistung, HDMI 2.1 und die vollständige Play-Store-App-Auswahl.',
    [
      ['Google TV und der Play Store', 'Der Google TV Streamer läuft unter Google TV, dem aktuellen Android-TV-basierten Betriebssystem von Google. Über den integrierten Google Play Store stehen alle gängigen IPTV-Apps zur Verfügung: TiviMate, GSE Smart IPTV, STBEmu Pro und andere. Du benötigst kein Sideloading.', 'Nach der erstmaligen Einrichtung mit deinem Google-Konto suchst du im Play Store nach der gewünschten App und installierst sie direkt. Die Zugangsdaten deines IPTV-Anbieters – M3U-URL, Xtream-Codes oder Stalker-Portal – gibst du anschließend in der App ein.'],
      ['Vergleich zu Chromecast mit Google TV', 'Der Google TV Streamer hat mehr Arbeitsspeicher (4 GB RAM) als der Chromecast mit Google TV (2 GB RAM), was sich beim Navigieren durch Programmlisten und beim Öffnen mehrerer Apps bemerkbar macht. HDMI 2.1 ermöglicht 4K bei höherer Bildwiederholrate und ist für Gaming relevant, für IPTV aber weniger entscheidend.', 'Eine optionale Ethernet-Adapterlösung ist über USB-C möglich; der Streamer hat keinen eingebauten Ethernet-Port. Wer Ethernet benötigt, greift entweder zu einem passenden USB-C-Adapter oder zu einem Gerät mit eingebautem Netzwerkanschluss wie dem NVIDIA Shield.'],
      ['Google-TV-Oberfläche und Empfehlungen', 'Google TV zeigt auf der Startseite Inhaltsempfehlungen aus verschiedenen Diensten. IPTV-Apps erscheinen als eigene Apps im App-Bereich und sind nicht in die Google-TV-Empfehlungsleiste integriert, sofern die App dies nicht explizit unterstützt. Starte die IPTV-App direkt aus dem App-Bereich oder über eine Schnellstarttaste auf der Fernbedienung.', 'Du kannst IPTV-Apps im App-Drawer an einen bevorzugten Platz verschieben, um schneller darauf zuzugreifen. Die Google-Assistant-Taste auf der Fernbedienung öffnet die Sprachsuche, die jedoch nur in Apps mit Google-Assistant-Integration IPTV-spezifische Befehle versteht.'],
      ['Netzwerk und 4K-Streams', 'Für 4K-IPTV-Streams empfiehlt sich eine stabile Internetverbindung mit mindestens 25 Mbit/s. Der Google TV Streamer unterstützt Wi-Fi 6, was bei vielen gleichzeitig verbundenen Geräten im Heimnetz hilft. Wenn der WLAN-Empfang schwankt, prüfe in den Netzwerkeinstellungen die Signalstärke.', 'Streams in 1080p laufen auch mit weniger Bandbreite stabil. Wenn 4K-Streams regelmäßig unterbrochen werden, teste zunächst mit einem 1080p-Stream, um Netzwerk- und Anbieterprobleme zu unterscheiden.'],
    ],
    [
      ['Welche IPTV-Apps laufen auf dem Google TV Streamer?', 'Alle Android-TV-kompatiblen Apps aus dem Google Play Store, darunter TiviMate, GSE Smart IPTV und STBEmu Pro. Die App-Auswahl ist dieselbe wie auf anderen Google-TV- und Android-TV-Geräten.'],
      ['Brauche ich einen Ethernet-Adapter?', 'Für HD-Streams reicht WLAN in den meisten Haushalten. Für stabiles 4K-Streaming in einem dicht belegten WLAN-Netz kann ein USB-C-Ethernet-Adapter die Verbindung zuverlässiger machen. Der Adapter ist nicht im Lieferumfang enthalten.'],
    ],
    ['iptv-android-tv', 'iptv-chromecast-google-tv', 'iptv-nvidia-shield', 'iptv-fire-tv-stick']
  ),

  p('iptv-chromecast-google-tv',
    'IPTV auf Chromecast mit Google TV einrichten',
    'IPTV auf Chromecast mit Google TV: Play Store, App-Auswahl, Netzwerkanforderungen und Unterschiede zwischen 4K- und HD-Modell erklärt.',
    'Der Chromecast mit Google TV ist ein kompakter Streaming-Stick mit vollständigem Google Play Store und eignet sich für IPTV ohne Sideloading.',
    [
      ['Google TV und App-Installation', 'Der Chromecast mit Google TV läuft unter Google TV und bietet Zugang zum vollständigen Google Play Store. TiviMate, GSE Smart IPTV, STBEmu Pro und andere IPTV-Apps lassen sich direkt installieren. Richte zunächst dein Google-Konto ein, suche im Play Store nach der App und installiere sie.', 'Nach der Installation öffnest du die App und gibst deine Zugangsdaten ein: M3U-Playlist-URL, Xtream-Codes-Zugangsdaten oder Stalker-Portal-Adresse. Der Einrichtungsweg ist identisch mit dem auf anderen Android-TV- oder Google-TV-Geräten.'],
      ['Unterschiede zwischen 4K- und HD-Modell', 'Das 4K-Modell gibt Inhalte in bis zu 2160p mit HDR10, Dolby Vision und Dolby Atmos aus. Das HD-Modell ist auf 1080p begrenzt. Beide Modelle haben 2 GB RAM und identische App-Unterstützung. Wenn dein Fernseher 4K nicht unterstützt, ist das HD-Modell ausreichend.', 'Für 4K-Streams benötigst du einen HDMI-2.0-fähigen Anschluss am Fernseher sowie eine Internetverbindung von mindestens 25 Mbit/s. Wenn der Fernseher den HDR-Modus nicht automatisch aktiviert, prüfe die HDMI-Einstellungen des Fernsehers.'],
      ['Netzwerk und WLAN', 'Der Chromecast mit Google TV unterstützt Wi-Fi 5 (802.11ac). Es gibt keinen eingebauten Ethernet-Anschluss; Ethernet ist nur über einen USB-C-Adapter mit Power-Delivery-Funktion möglich. Für stabile 4K-Streams empfiehlt sich eine direkte Verbindung zum Router ohne viele WLAN-Hindernisse.', 'Wenn Streams regelmäßig puffern, prüfe die WLAN-Signalstärke in den Netzwerkeinstellungen und teste mit einem Gerät in Routernähe, ob das Problem netzwerk- oder anbieterbedingt ist.'],
      ['Einrichtung Schritt für Schritt', 'Stecke den Chromecast in den HDMI-Anschluss des Fernsehers und verbinde ihn mit Strom. Starte den Fernseher auf dem richtigen HDMI-Eingang. Die Einrichtungs-App Google Home auf dem Smartphone führt dich durch die WLAN-Verbindung und die Anmeldung mit deinem Google-Konto. Anschließend richtest du die IPTV-App direkt auf dem Chromecast ein.', 'Wenn die IPTV-App nicht in der Ergebnisliste des Play Stores erscheint, suche nach dem genauen App-Namen. Manche Apps sind nur im Android-TV-Bereich des Play Stores gelistet und erscheinen auf dem Fernseher, obwohl sie im Phone-Play-Store nicht sichtbar sind.'],
    ],
    [
      ['Kann ich TiviMate auf dem Chromecast mit Google TV nutzen?', 'Ja, TiviMate ist über den Google Play Store auf dem Chromecast mit Google TV verfügbar. Suche nach TiviMate im Play Store auf dem Gerät und installiere die App. Kein Sideloading erforderlich.'],
      ['Ist der Chromecast mit Google TV besser als der Fire TV Stick für IPTV?', 'Beide eignen sich für IPTV. Der Chromecast gibt dir direkten Play-Store-Zugang ohne Sideloading für TiviMate. Der Fire TV Stick erfordert Sideloading für TiviMate, hat aber den Amazon App Store. Welches Gerät besser passt, hängt davon ab, welche App du bevorzugst und welche du bereits nutzt.'],
    ],
    ['iptv-android-tv', 'iptv-google-tv-streamer', 'iptv-tcl-google-tv', 'iptv-fire-tv-stick']
  ),

  p('iptv-magenta-tv',
    'IPTV auf Telekom MagentaTV One und MagentaTV Stick',
    'MagentaTV One und MagentaTV Stick für IPTV: Was unter der Telekom-Oberfläche steckt, wo externe IPTV-Apps möglich sind und wo Grenzen liegen.',
    'Der MagentaTV One und der MagentaTV Stick sind primär für das Telekom-eigene MagentaTV-Dienst konzipiert; externe IPTV-Nutzung ist möglich, aber von der Firmware abhängig.',
    [
      ['MagentaTV als eigener IPTV-Dienst', 'MagentaTV ist ein Internetfernsehen-Angebot der Deutschen Telekom und kein Gerät für beliebige externe IPTV-Dienste. Der MagentaTV One und der MagentaTV Stick liefern diesen Dienst auf deinen Fernseher. Wenn du neben MagentaTV auch externe IPTV-Anbieter nutzen möchtest, musst du das getrennt einrichten.', 'Trenne diese beiden Ebenen klar: Der MagentaTV-Dienst kommt von Telekom und ist im Abonnement enthalten. Ein externer IPTV-Anbieter ist ein eigenständiger Dienst mit eigenen Zugangsdaten.'],
      ['Android TV unter der Telekom-Oberfläche', 'Beide Geräte laufen intern unter Android TV, das von Telekoms eigener Oberfläche verdeckt wird. Je nach Firmware-Version und Modell ist der Zugriff auf den Google Play Store oder das Sideloading von Apps eingeschränkt oder deaktiviert. Manche Firmwareversionen erlauben das Öffnen des Entwicklermodus; andere sperren dies.', 'Prüfe in den Einstellungen deines Geräts, ob ein Abschnitt Entwickleroptionen oder ein Android-TV-Startmenü erreichbar ist. Die Verfügbarkeit variiert zwischen Modellen und Firmware-Updates. Eine generelle Aussage für alle MagentaTV-Geräte ist nicht möglich.'],
      ['Optionen für externe IPTV-Apps', 'Wenn der Entwicklermodus zugänglich ist, kannst du Apps über ADB oder eine Downloader-App sideloaden – ähnlich wie beim Fire TV Stick. Ob das bei deinem Gerät funktioniert, findest du heraus, indem du in den Einstellungen nach Entwickleroptionen suchst. Ist dieser Bereich gesperrt, ist Sideloading auf dem Gerät nicht möglich.', 'Als Alternative kannst du einen separaten Android-TV-Box oder Fire TV Stick an einem zweiten HDMI-Eingang deines Fernsehers betreiben. So nutzt du MagentaTV über den Telekom-Stick und externe IPTV-Dienste über das andere Gerät, ohne eines ersetzen zu müssen.'],
      ['Empfehlung für externe IPTV-Nutzung', 'Wenn externe IPTV-Apps dein Hauptziel sind, ist ein dediziertes Android-TV-Gerät wie ein Chromecast mit Google TV, ein Xiaomi TV Box S oder eine vergleichbare Box die zuverlässigere Wahl. Diese Geräte bieten uneingeschränkten Play-Store-Zugang und sind nicht von anbieterspezifischen Firmware-Einschränkungen abhängig.', 'Der MagentaTV One und der MagentaTV Stick sind gut für das Telekom-eigene Angebot. Für freie App-Auswahl beim externen IPTV-Dienst ist ein eigenes dediziertes Gerät besser geeignet.'],
    ],
    [
      ['Kann ich auf dem MagentaTV Stick TiviMate installieren?', 'Das hängt von der installierten Firmware ab. Wenn der Entwicklermodus zugänglich ist, ist Sideloading theoretisch möglich. Prüfe in deinen Geräteeinstellungen, ob Entwickleroptionen verfügbar sind. Telekom garantiert externe App-Unterstützung nicht.'],
      ['Ist MagentaTV dasselbe wie ein externer IPTV-Dienst?', 'Nein. MagentaTV ist ein Telekom-eigenes Internetfernsehen-Angebot. Ein externer IPTV-Anbieter ist ein unabhängiger Dienst mit eigenen Zugangsdaten. Beide können theoretisch auf demselben Gerät laufen, wenn das Gerät externe Apps zulässt.'],
    ],
    ['iptv-android-tv', 'iptv-fire-tv-stick', 'iptv-box', 'iptv-smart-tv']
  ),

  p('iptv-vodafone-gigatv',
    'IPTV auf Vodafone GigaTV Box einrichten',
    'Vodafone GigaTV Box 4K für IPTV nutzen: Android TV unter der Vodafone-Oberfläche, App-Möglichkeiten und Alternativen für externe IPTV-Dienste.',
    'Die Vodafone GigaTV Box 4K ist primär für das Vodafone-Kabelfernsehangebot ausgelegt; externe IPTV-Nutzung ist von der Firmware-Version abhängig.',
    [
      ['GigaTV als Kabel-TV-Plattform', 'Die Vodafone GigaTV Box 4K ist ein Receiver für das Vodafone-Kabelfernsehangebot und nutzt intern Android TV als Basis. Sie ist primär für das Vodafone-Angebot konfiguriert und nicht als allgemeines Android-TV-Gerät vermarktet. Externe IPTV-Apps können nur dann genutzt werden, wenn der Zugriff auf den Play Store oder das Sideloading von Apps möglich ist.', 'Prüfe in den Einstellungen deines Geräts, ob ein Google Play Store zugänglich ist. Je nach Firmware und Region ist das bei manchen Modellen möglich, bei anderen nicht. Vodafone dokumentiert externe App-Nutzung nicht offiziell.'],
      ['Play-Store-Zugang prüfen', 'Öffne auf der GigaTV Box die Einstellungen und suche nach einem App Store oder Google-Play-Bereich. Wenn der Play Store vorhanden und angemeldet ist, kannst du IPTV-Apps wie GSE Smart IPTV oder STBEmu Pro direkt installieren. TiviMate ist ebenfalls im Play Store verfügbar, wenn der Zugang besteht.', 'Wenn kein Play Store zugänglich ist, prüfe, ob ein Entwicklermodus aktivierbar ist. Dies erlaubt das Sideloading von APK-Dateien über eine Downloader-App. Die Verfügbarkeit variiert je nach Box-Generation und Firmware-Update-Stand.'],
      ['Alternative: zweiter HDMI-Eingang', 'Wenn die GigaTV Box keinen freien App-Store-Zugang erlaubt, ist die einfachste Lösung ein separates Gerät am zweiten HDMI-Eingang des Fernsehers. Ein Chromecast mit Google TV, ein Xiaomi TV Box S oder ein Fire TV Stick gibt dir vollen Zugriff auf alle IPTV-Apps, ohne die GigaTV Box zu ersetzen.', 'So nutzt du die GigaTV Box für das Vodafone-Kabelangebot und das externe Gerät für deinen IPTV-Dienst. Die Fernbedienung des Fernsehers oder eine universelle Fernbedienung übernimmt dann das Umschalten zwischen den Eingängen.'],
      ['Netzwerkanforderungen', 'Wenn externe IPTV-Apps auf der GigaTV Box laufen, benötigen sie dieselbe Internetverbindung wie auf jedem anderen Gerät. HD-Streams benötigen eine stabile Verbindung; 4K-Streams mehr. Die GigaTV Box ist über das Kabelnetz verbunden, was eine stabile Leitung bietet.', 'Prüfe die Netzwerkeinstellungen der Box, wenn IPTV-Streams nach dem Kanalwechsel langsam starten. Eine direkte Kabelverbindung über das Vodafone-Kabelnetz ist in der Regel stabiler als WLAN-Verbindungen bei anderen Geräten.'],
    ],
    [
      ['Kann ich auf der GigaTV Box externe IPTV-Apps nutzen?', 'Das hängt von deiner Firmware-Version ab. Prüfe, ob der Google Play Store zugänglich ist oder ob ein Entwicklermodus aktivierbar ist. Vodafone garantiert keine externe App-Unterstützung. Als Alternative eignet sich ein separates Android-TV-Gerät am zweiten HDMI-Eingang.'],
      ['Ersetzt die GigaTV Box ein IPTV-Abonnement?', 'Nein. Die GigaTV Box liefert das Vodafone-Kabelfernsehangebot. Ein externer IPTV-Dienst ist ein eigenes Abonnement mit eigenen Zugangsdaten und erfordert eine kompatible App auf einem geeigneten Gerät.'],
    ],
    ['iptv-android-tv', 'iptv-box', 'iptv-magenta-tv', 'iptv-smart-tv']
  ),

  p('iptv-nvidia-shield',
    'IPTV auf NVIDIA Shield TV Pro einrichten',
    'NVIDIA Shield TV Pro für IPTV nutzen: Android TV mit Ethernet, vollem Play Store, TiviMate und Plex-Server-Funktion auf dem leistungsstärksten Android-TV-Gerät.',
    'Der NVIDIA Shield TV Pro ist das leistungsstärkste Android-TV-Gerät auf dem Markt und eignet sich besonders für 4K-IPTV, Kodi-Nutzung und gleichzeitigen Betrieb als Plex-Media-Server.',
    [
      ['Leistung und Hardware', 'Der Shield TV Pro nutzt den NVIDIA-Tegra-X1+-Chip mit 3 GB RAM. Das gibt ihm deutlich mehr Rechenleistung als einfache Android-TV-Boxen wie den Chromecast mit Google TV oder budget Android-TV-Sticks. Bei 4K-IPTV-Streams ist die Wiedergabe auch bei anspruchsvollen H.265-kodierten Inhalten flüssig.', 'Der Shield hat zwei USB-Ports für externe Speicher oder USB-Ethernet-Adapter sowie einen eingebauten Ethernet-Port. Eine kabelgebundene Netzwerkverbindung ist für 4K-Streams stabiler als WLAN und wird für den Shield empfohlen.'],
      ['Play Store und IPTV-Apps', 'Der Google Play Store ist vollständig zugänglich. TiviMate, GSE Smart IPTV, STBEmu Pro und Kodi mit IPTV Simple Client lassen sich direkt installieren. Kein Sideloading erforderlich. Der Shield ist für alle gängigen Android-TV-IPTV-Apps kompatibel.', 'TiviMate läuft auf dem Shield besonders flüssig, weil genug RAM für große EPG-Datenbanken und gleichzeitig geöffnete Kanallisten bereitsteht. Wenn du mit EPG-Problemen oder langsamen Ladezeiten auf anderen Geräten kämpfst, löst der Shield diese oft.'],
      ['Plex-Media-Server parallel betreiben', 'Eine einzigartige Funktion des NVIDIA Shield ist die Möglichkeit, Plex Media Server direkt auf dem Gerät auszuführen. Damit wird der Shield zum zentralen Medienserver deines Heimnetzes: Er verwaltet deine Medienbibliothek und streamt gleichzeitig IPTV. Andere Geräte im Netzwerk greifen dann auf den Shield als Server zu.', 'Diese Kombination aus IPTV-Client und Media-Server funktioniert gleichzeitig, da der Tegra-X1+-Chip genug Leistung für beide Aufgaben hat. Wenn dein Fokus rein auf IPTV liegt, ist diese Funktion optional.'],
      ['Vergleich zu günstigeren Geräten', 'Der Shield TV Pro ist deutlich teurer als ein Chromecast mit Google TV, ein Xiaomi TV Box S oder ein Fire TV Stick 4K Max. Wenn du IPTV in HD oder 4K ohne parallele Server-Funktion nutzen möchtest, bieten günstigere Geräte ein gutes Preis-Leistungs-Verhältnis. Der Shield lohnt sich vor allem, wenn Plex-Server-Betrieb, Gaming via GeForce Now oder sehr große EPG-Datenbanken gefragt sind.', 'Für reine IPTV-Nutzung in 4K ist ein Homatics Box R 4K Plus oder ein Mecool KM2 Plus eine günstigere Alternative mit ausreichend Leistung.'],
    ],
    [
      ['Welche IPTV-Apps laufen auf dem NVIDIA Shield?', 'Alle Android-TV-kompatiblen Apps aus dem Google Play Store, darunter TiviMate, GSE Smart IPTV, STBEmu Pro und Kodi. Kein Sideloading erforderlich.'],
      ['Ist der NVIDIA Shield wegen IPTV allein zu empfehlen?', 'Nur IPTV zu nutzen rechtfertigt den höheren Preis des Shield kaum. Für reine IPTV-Nutzung in 4K bieten Geräte wie der Homatics Box R 4K Plus oder der Mecool KM2 Plus ähnliche Wiedergabequalität zu geringeren Kosten.'],
    ],
    ['iptv-android-tv', 'iptv-google-tv-streamer', 'iptv-homatics-box', 'iptv-box']
  ),

  p('iptv-android-tablet',
    'IPTV auf Android-Tablet einrichten',
    'IPTV auf dem Android-Tablet: Play Store, Bildschirmübertragung und wichtige Unterschiede zu Amazon Fire HD Tablets erklärt.',
    'Android-Tablets bieten über den Google Play Store Zugang zu allen gängigen IPTV-Apps und lassen sich als eigenständiges Wiedergabegerät oder zur Bildschirmübertragung auf den Fernseher nutzen.',
    [
      ['App-Auswahl und Installation', 'Android-Tablets mit Google Play Store installieren IPTV-Apps direkt: TiviMate, GSE Smart IPTV, IPTV Smarters Pro und andere sind ohne Sideloading verfügbar. Die Einrichtung mit M3U-URL, Xtream-Codes-Zugangsdaten oder Stalker-Portal-Adresse ist identisch mit der auf Smartphones.', 'Tablets ohne Google Play Store – typischerweise ältere oder günstige Geräte ohne Google-Zertifizierung – benötigen APK-Sideloading. Aktiviere Unbekannte Quellen in den Sicherheitseinstellungen und lade die gewünschte APK direkt vom Entwickler herunter.'],
      ['Unterschied zu Amazon Fire HD Tablets', 'Amazon Fire HD Tablets laufen unter Fire OS, nicht Android. Sie haben keinen Google Play Store; der Amazon App Store bietet eine andere App-Auswahl. TiviMate ist auf Fire HD Tablets nicht direkt verfügbar und muss über Sideloading installiert werden – ähnlich wie beim Fire TV Stick.', 'Wenn du eine Amazon-Fire-HD-Einrichtungsanleitung benötigst, folge der Anleitung für Fire-TV-Geräte (Entwicklermodus, Downloader, Sideloading). Android-Tablet-Anleitungen gelten nicht für Fire HD.'],
      ['Bildschirmübertragung zum Fernseher', 'Miracast und Chromecast ermöglichen das Übertragen des Tablet-Bildschirms auf den Fernseher. Bei Miracast spiegelt das Tablet seinen Display kabellos, sofern der Fernseher oder ein angeschlossener Adapter dies unterstützt. Bei Chromecast können manche IPTV-Apps einzelne Streams direkt an einen Chromecast senden, ohne den gesamten Bildschirm zu spiegeln.', 'Das direkte Casting einzelner Streams ist energiesparender als Bildschirmspiegelung und erlaubt die gleichzeitige Nutzung des Tablets für andere Zwecke während der Wiedergabe am Fernseher.'],
      ['Akkubetrieb und Energiesparmodus', 'Im Akkubetrieb können Energiesparmodi die IPTV-Wiedergabe unterbrechen. Prüfe in den Akkueinstellungen, ob der IPTV-App eine Ausnahme gewährt ist. Manche Android-Versionen schränken Hintergrundprozesse aggressiv ein, was zu Aussetzern führt, wenn der Bildschirm nicht aktiv genutzt wird.', 'Für längere Wiedergabe am Fernseher empfiehlt sich ein Ladekabel. Viele Tablets drosseln die Leistung bei niedrigem Ladestand.'],
    ],
    [
      ['Kann ich IPTV auf einem Amazon Fire HD Tablet einrichten?', 'Ja, aber der Weg unterscheidet sich von einem Android-Tablet. Aktiviere den Entwicklermodus, installiere die Downloader-App aus dem Amazon App Store und lade die gewünschte IPTV-App per APK. Der Google Play Store ist auf Fire HD Tablets nicht verfügbar.'],
      ['Welche IPTV-App empfiehlt sich für Android-Tablets?', 'TiviMate, GSE Smart IPTV und IPTV Smarters Pro sind gängige Optionen. Alle sind im Google Play Store verfügbar und für Touch-Bedienung auf Tablets geeignet. Welche App besser passt, hängt von deinen Zugangsdaten und gewünschten Funktionen (EPG, Aufnahme, Multi-Screen) ab.'],
    ],
    ['iptv-android-smartphone', 'iptv-m3u-playlist', 'gse-iptv', 'iptv-player']
  ),

  p('iptv-sony-bravia',
    'IPTV auf Sony Bravia Fernseher (Google TV) einrichten',
    'IPTV auf Sony Bravia mit Google TV einrichten: Play Store, verfügbare IPTV-Apps und Besonderheiten der Bravia-Fernbedienung erklärt.',
    'Sony-Bravia-Fernseher ab 2021 laufen unter Google TV und bieten über den integrierten Google Play Store denselben IPTV-App-Zugang wie andere Android-TV-Geräte.',
    [
      ['Google TV auf dem Bravia', 'Sony-Bravia-Modelle ab 2021 (und einige aus 2020) laufen unter Google TV. Ältere Bravia-Modelle laufen unter Android TV – die Optik der Oberfläche unterscheidet sich, die App-Auswahl und der Einrichtungsweg sind jedoch identisch. Der Google Play Store ist auf beiden Systemen vollständig zugänglich.', 'TiviMate, GSE Smart IPTV und STBEmu Pro lassen sich direkt aus dem Play Store installieren. Kein Sideloading erforderlich. Melde dich mit deinem Google-Konto an und suche nach der App im Play Store auf dem Fernseher.'],
      ['IPTV-Apps einrichten', 'Öffne nach der App-Installation die IPTV-App und gib deine Zugangsdaten ein: M3U-URL, Xtream-Codes-Zugangsdaten oder Stalker-Portal-Adresse, je nach Angebot deines Anbieters. Die App lädt die Kanalliste und den EPG, sofern dein Anbieter eine EPG-URL bereitstellt.', 'Prüfe nach der Einrichtung, ob Bild und Ton in verschiedenen Auflösungen stabil sind. Bei Problemen mit HDR-Inhalten prüfe, ob der HDMI-Port, an dem das Gerät internen Video zuführt, für HDR konfiguriert ist. Bei einem direkt integrierten TV ist das irrelevant, da kein externer HDMI-Eingang genutzt wird.'],
      ['Bravia-Fernbedienung und Sprachsteuerung', 'Sony-Bravia-Fernbedienungen haben eine Google-Assistant-Taste. Mit einem Druck darauf kannst du per Sprache nach Inhalten suchen. IPTV-Apps, die Google Assistant unterstützen, lassen sich so steuern; Apps ohne Assistant-Integration starten dennoch per Sprachbefehl, können aber keine Kanalwechsel per Sprache ausführen.', 'Die Bravia-Fernbedienung hat häufig eine Kurzwahltaste für Netflix oder andere Dienste. Diese Tasten sind hardwareseitig festgelegt; du kannst sie nicht auf eine IPTV-App umbelegen. Starte deine IPTV-App aus dem App-Bereich oder weise ihr einen bevorzugten Platz auf dem Startbildschirm zu.'],
      ['Sony Bravia Core und IPTV nebeneinander', 'Sony Bravia Core ist Sonys eigener Streaming-Dienst für ausgewählte Filme in hoher Qualität. Er läuft als eigenständige App neben deiner IPTV-App. Beide können unabhängig voneinander installiert und genutzt werden. Es gibt keine Konflikte zwischen Bravia Core und einer IPTV-App.', 'Wenn du zwischen verschiedenen Diensten wechseln möchtest, drücke die Home-Taste auf der Fernbedienung und wähle die gewünschte App aus. Du kannst häufig genutzte Apps im Google-TV-Startmenü an bevorzugte Positionen verschieben.'],
    ],
    [
      ['Welche IPTV-Apps laufen auf Sony Bravia mit Google TV?', 'Alle Android-TV-kompatiblen Apps aus dem Google Play Store, darunter TiviMate, GSE Smart IPTV und STBEmu Pro. Die Auswahl ist identisch mit anderen Google-TV-Geräten wie Chromecast mit Google TV oder TCL-Fernseher mit Google TV.'],
      ['Wie finde ich heraus, ob mein Bravia Android TV oder Google TV hat?', 'Öffne Einstellungen auf dem Fernseher und suche nach der Systeminformation oder dem Software-Abschnitt. Wenn die Oberfläche Empfehlungen und einen Home-Feed mit Inhalten zeigt, ist es Google TV. Wenn die Oberfläche App-Reihen ohne personalisierten Feed zeigt, ist es Android TV. Für IPTV spielt der Unterschied keine Rolle – beide haben denselben Play Store.'],
    ],
    ['iptv-android-tv', 'iptv-tcl-google-tv', 'iptv-chromecast-google-tv', 'iptv-smart-tv']
  ),

  p('iptv-hisense-vidaa',
    'IPTV auf Hisense Smart-TV (VIDAA OS) einrichten',
    'IPTV auf Hisense mit VIDAA OS: Welche Apps möglich sind, warum VIDAA kein Android TV ist und wann ein externes Gerät sinnvoller ist.',
    'Hisense-Fernseher mit VIDAA OS bieten keine offene App-Plattform wie Android TV; für IPTV stehen nur wenige App-Optionen zur Verfügung, und ein externes Gerät ist oft die einfachere Lösung.',
    [
      ['VIDAA OS und sein geschlossenes App-System', 'VIDAA ist Hisenses eigenes Smart-TV-Betriebssystem und läuft auf vielen Hisense-Modellen der mittleren und unteren Preisklasse. VIDAA ist kein Android TV – es gibt keinen Google Play Store und keine Standard-APK-Installation. App-Auswahl und -Verfügbarkeit sind auf das begrenzt, was Hisense im VIDAA App Gallery anbietet.', 'Manche IPTV-Apps sind im VIDAA App Gallery verfügbar, andere nicht. Prüfe, ob eine von dir gewünschte IPTV-App in deiner Region im Hisense App Gallery gelistet ist, bevor du auf diesem Fernseher planst.'],
      ['Smart IPTV als Option für VIDAA', 'Smart IPTV ist ein Dienst, der auf vielen Smart-TV-Plattformen läuft, darunter auch VIDAA. Die Einrichtung erfolgt über die MAC-Adresse des Fernsehers: Du rufst die Website siptv.eu auf einem anderen Gerät auf, gibst die MAC-Adresse des Fernsehers ein und lädst dort deine M3U-Playlist hoch. Die App auf dem Fernseher lädt die Playlist dann automatisch.', 'Smart IPTV ist ein kostenpflichtiger Dienst (einmalige Aktivierung). Prüfe auf siptv.eu, ob dein Hisense-Modell unterstützt wird, bevor du kaufst. Nicht alle VIDAA-Versionen werden unterstützt.'],
      ['Hisense-Modelle mit Google TV', 'Neuere Hisense-Modelle der U7- und U8-Serie laufen unter Google TV statt VIDAA. Diese Modelle haben vollständigen Play-Store-Zugang und sind mit allen Android-TV-kompatiblen IPTV-Apps kompatibel. Prüfe auf deinem Fernseher, welches Betriebssystem installiert ist.', 'Wenn dein Hisense Google TV zeigt (erkennbar am Google-TV-Startscreen mit personalisierten Empfehlungen), folge der Einrichtungsanleitung für Android-TV-Geräte. Alle gängigen IPTV-Apps sind dann direkt im Play Store verfügbar.'],
      ['Externes Gerät als zuverlässige Alternative', 'Für VIDAA-Hisense-Fernseher ohne Google TV ist ein externes Gerät am HDMI-Eingang die zuverlässigste Lösung. Ein Fire TV Stick, ein Chromecast mit Google TV oder eine Android-TV-Box gibt dir vollständigen Zugang zu allen IPTV-Apps, unabhängig vom Fernseher-Betriebssystem.', 'Das externe Gerät verbindet sich mit HDMI; du wählst am Fernseher den entsprechenden Eingang. Die IPTV-App läuft dann auf dem externen Gerät, nicht auf dem Fernseher selbst. Der Fernseher wird zum reinen Bildschirm.'],
    ],
    [
      ['Hat mein Hisense VIDAA oder Google TV?', 'Öffne auf dem Fernseher die Einstellungen und suche nach der Systeminformation. VIDAA zeigt die VIDAA-Version. Google TV zeigt einen personalisierten Startscreen mit Inhaltsempfehlungen. Neuere Hisense U7- und U8-Modelle haben Google TV; ältere und günstigere Modelle meist VIDAA.'],
      ['Kann ich TiviMate auf einem VIDAA-Hisense installieren?', 'Nein, TiviMate ist für Android und Android TV und ist auf VIDAA nicht verfügbar. Prüfe, ob dein Fernseher im VIDAA App Gallery eine kompatible IPTV-App hat, oder nutze ein externes Android-TV-Gerät am HDMI-Eingang.'],
    ],
    ['iptv-smart-tv', 'smart-iptv-app', 'iptv-box', 'iptv-fire-tv-stick']
  ),

  p('iptv-tcl-google-tv',
    'IPTV auf TCL Smart-TV (Google TV) einrichten',
    'IPTV auf TCL-Fernseher mit Google TV: Play Store, App-Auswahl und Besonderheiten günstiger TCL-Modelle bei 4K-Streams erklärt.',
    'TCL-Fernseher mit Google TV bieten vollständigen Play-Store-Zugang und sind mit allen gängigen Android-TV-IPTV-Apps kompatibel.',
    [
      ['Google TV auf TCL-Fernsehern', 'Neuere TCL-Modelle laufen unter Google TV, dem aktuellen Android-TV-basierten Betriebssystem von Google. Ältere TCL-Modelle haben Android TV mit einer etwas anderen Oberfläche. Für IPTV spielt der Unterschied keine Rolle: Beide haben denselben Google Play Store mit denselben Apps.', 'Installiere deine IPTV-App direkt im Play Store auf dem Fernseher. TiviMate, GSE Smart IPTV und STBEmu Pro sind ohne Sideloading verfügbar. Gib anschließend deine Zugangsdaten ein.'],
      ['App-Einrichtung auf Google TV', 'Öffne den Google Play Store über die Einstellungen oder den App-Bereich auf deinem TCL-Fernseher. Suche nach der gewünschten IPTV-App und installiere sie. Nach der Installation öffnest du die App und richtest deine M3U-URL oder Xtream-Codes-Zugangsdaten ein.', 'Google-TV-Fernseher zeigen auf dem Startscreen Inhaltsempfehlungen aus verschiedenen Diensten. IPTV-Apps erscheinen als eigenständige Apps und sind nicht in den Empfehlungs-Feed integriert, sofern die App dies nicht unterstützt.'],
      ['Leistungsunterschiede zwischen TCL-Modellen', 'TCL bietet Fernseher in sehr unterschiedlichen Preisklassen an. Günstige Einstiegsmodelle haben oft weniger RAM und schwächere Prozessoren als teurere Modelle. Bei 4K-IPTV-Streams mit H.265-Kodierung kann das bei Einstiegsmodellen zu Ladezeiten oder Puffern führen.', 'Wenn 4K-Streams auf deinem TCL puffern, teste zunächst mit einem 1080p-Stream. Wenn 1080p stabil läuft, 4K aber nicht, liegt die Ursache entweder in der Netzwerkbandbreite oder in der Dekodierleistung des Fernsehers. Für ressourcenarme Modelle ist ein externer Android-TV-Stick eine Alternative.'],
      ['TCL-Besonderheiten und Smart-Features', 'Manche TCL-Modelle haben eigene Smart-Features wie TCL Channel oder eine eigene Fernseh-App. Diese laufen neben IPTV-Apps unabhängig. Es gibt keine Konflikte zwischen TCL-eigenen Apps und externen IPTV-Apps. Wenn TCL-spezifische Tasten auf der Fernbedienung vorhanden sind, starten diese die TCL-eigenen Dienste; deine IPTV-App erreichst du über die Home-Taste und den App-Bereich.', 'Google Assistant ist über eine Taste auf der TCL-Fernbedienung zugänglich. IPTV-Apps mit Assistant-Unterstützung lassen sich damit steuern; andere Apps starten per Sprache, können aber keine IPTV-spezifischen Befehle ausführen.'],
    ],
    [
      ['Welche IPTV-Apps laufen auf TCL mit Google TV?', 'Alle Android-TV-kompatiblen Apps aus dem Google Play Store, darunter TiviMate, GSE Smart IPTV und STBEmu Pro. Die Auswahl ist identisch mit anderen Google-TV-Geräten wie Chromecast mit Google TV oder Sony Bravia.'],
      ['Was ist der Unterschied zwischen TCL mit Android TV und Google TV?', 'Google TV ist die neuere Version der Android-TV-Plattform mit einem personalisierten Startscreen. Android TV hat einen App-basierten Startscreen. Für IPTV spielt der Unterschied keine Rolle – beide haben denselben Play Store.'],
    ],
    ['iptv-android-tv', 'iptv-sony-bravia', 'iptv-chromecast-google-tv', 'iptv-smart-tv']
  ),

  p('iptv-philips-smart-tv',
    'IPTV auf Philips Smart-TV einrichten',
    'IPTV auf Philips Smart-TV: Android TV, Google TV oder Titan OS – welches Betriebssystem dein Modell hat und welche IPTV-Optionen es bietet.',
    'Philips-Fernseher laufen je nach Modell und Markt unter Android TV, Google TV oder Titan OS – die IPTV-Möglichkeiten unterscheiden sich je nach Betriebssystem erheblich.',
    [
      ['Welches Betriebssystem hat dein Philips?', 'Viele Philips-Fernseher für den europäischen Markt (ab 2021) laufen unter Android TV oder Google TV. Diese Modelle haben vollständigen Play-Store-Zugang. Neuere Philips-Modelle in einigen Märkten werden mit Titan OS ausgeliefert, einem Linux-basierten System mit eigenem App-Store.', 'Prüfe in den Systemeinstellungen deines Fernsehers, welches Betriebssystem installiert ist. Android TV oder Google TV sind erkennbar am Google-Play-Store-Symbol und der Google-Anmeldung. Titan OS hat ein eigenes App-Store-Symbol ohne Google-Branding.'],
      ['IPTV auf Android TV / Google TV Philips', 'Wenn dein Philips Android TV oder Google TV hat, gilt dieselbe Einrichtung wie auf anderen Android-TV-Geräten: Öffne den Play Store, suche nach deiner IPTV-App (TiviMate, GSE Smart IPTV, STBEmu Pro), installiere und richte sie mit deinen Zugangsdaten ein. Kein Sideloading erforderlich.', 'Die Philips-Fernbedienung hat häufig eine Google-Assistant-Taste. Damit lassen sich Apps per Sprache öffnen. IPTV-Apps mit Assistant-Unterstützung können auch Kanalwechsel per Sprache ausführen.'],
      ['IPTV auf Philips mit Titan OS', 'Titan OS ist Philips\' neueres Linux-basiertes Betriebssystem. Der App-Store von Titan OS bietet eine andere Auswahl als Google Play. Ob gängige IPTV-Apps dort verfügbar sind, hängt von der Region und dem App-Store-Angebot ab. Titan OS unterstützt kein Standard-APK-Sideloading.', 'Wenn dein Philips mit Titan OS läuft und keine passende IPTV-App im Store verfügbar ist, ist ein externes Gerät am HDMI-Eingang die einfachste Lösung: Ein Fire TV Stick oder ein Chromecast mit Google TV gibt dir vollständigen App-Store-Zugang unabhängig vom Fernseher-Betriebssystem.'],
      ['Externes Gerät als Ergänzung', 'Unabhängig vom Philips-Betriebssystem kannst du einen externen IPTV-Player an einem HDMI-Eingang betreiben. Ein Chromecast mit Google TV, ein Fire TV Stick oder eine Android-TV-Box ergänzt den Fernseher und gibt dir vollständigen Zugang zu allen IPTV-Apps. Der Fernseher wird dabei zum Bildschirm.', 'Diese Lösung empfiehlt sich besonders bei Titan-OS-Modellen ohne passende IPTV-App im Store und bei älteren Philips-Modellen, die weder Android TV noch Google TV unterstützen.'],
    ],
    [
      ['Hat mein Philips Android TV oder Titan OS?', 'Öffne auf dem Fernseher die Einstellungen. Wenn dort ein Google-Play-Store und ein Google-Konto-Bereich sichtbar ist, läuft der Fernseher unter Android TV oder Google TV. Wenn ein eigenes App-Store-Symbol ohne Google-Branding erscheint, ist es Titan OS.'],
      ['Kann ich TiviMate auf Philips mit Titan OS installieren?', 'Nein, TiviMate ist für Android und Android TV und ist auf Titan OS nicht verfügbar. Prüfe, ob der Philips-eigene App-Store eine kompatible IPTV-App anbietet, oder nutze ein externes Android-TV-Gerät am HDMI-Eingang.'],
    ],
    ['iptv-android-tv', 'iptv-smart-tv', 'iptv-hisense-vidaa', 'iptv-box']
  ),

  p('iptv-panasonic-smart-tv',
    'IPTV auf Panasonic Smart-TV einrichten',
    'IPTV auf Panasonic: Unterschiede zwischen My Home Screen und Google TV und welche IPTV-Optionen je nach Betriebssystem möglich sind.',
    'Panasonic-Fernseher laufen je nach Baujahr unter My Home Screen (proprietär) oder Google TV; die IPTV-Möglichkeiten unterscheiden sich dadurch erheblich.',
    [
      ['My Home Screen und ältere Panasonic-Modelle', 'Panasonic-Fernseher bis etwa 2021 laufen unter My Home Screen, Panasonics eigenem Betriebssystem. Dieses System bietet keinen offenen App-Store; die App-Auswahl ist begrenzt auf das, was Panasonic vorab eingebaut hat. Standard-APK-Installation ist nicht möglich.', 'Für IPTV auf My-Home-Screen-Modellen ist Smart IPTV über die MAC-Adresse des Fernsehers eine Option: Rufe siptv.eu auf einem anderen Gerät auf, gib die TV-MAC-Adresse ein und lade deine M3U-Playlist hoch. Prüfe zuerst, ob dein Modell auf der Smart-IPTV-Kompatibilitätsliste steht.'],
      ['Neuere Panasonic-Modelle mit Google TV', 'Panasonic-Fernseher ab 2022 (und manche aus 2021) laufen zunehmend unter Google TV. Diese Modelle haben vollständigen Google-Play-Store-Zugang. Erkennbar ist Google TV am personalisierten Startscreen mit Inhaltsempfehlungen und dem Google-Konto-Bereich in den Einstellungen.', 'Wenn dein Panasonic Google TV hat, richtest du IPTV wie auf anderen Google-TV-Geräten ein: Play Store öffnen, IPTV-App installieren (TiviMate, GSE, STBEmu Pro), Zugangsdaten eingeben. Kein Sideloading erforderlich.'],
      ['Externes Gerät für ältere Panasonic', 'Für ältere Panasonic-Modelle mit My Home Screen ist ein externes Gerät am HDMI-Eingang die zuverlässigste IPTV-Lösung. Ein Fire TV Stick, ein Chromecast mit Google TV oder eine Android-TV-Box liefert vollständigen Zugang zu allen IPTV-Apps, unabhängig vom Fernseher-Betriebssystem.', 'Diese Lösung ist einfacher einzurichten als Smart IPTV über MAC-Adresse und gibt dir mehr Flexibilität bei der App-Auswahl. Der Fernseher wird dabei zum reinen Bildschirm.'],
      ['Modell prüfen und IPTV planen', 'Prüfe auf deinem Panasonic in den Systeminformationen, welches Betriebssystem installiert ist. Wenn My Home Screen erscheint: Nutzung über Smart IPTV (MAC-Adresse) oder externes Gerät. Wenn Google TV erscheint: direkter Play-Store-Zugang. Wenn unklar: Suche deine vollständige Modellnummer (z. B. TX-50JX800E) auf der Panasonic-Website unter Produktinformationen.', 'Neuere Panasonic-Modelle sind für IPTV durch den Google-TV-Zugang deutlich besser geeignet als ältere My-Home-Screen-Modelle.'],
    ],
    [
      ['Kann ich auf einem alten Panasonic mit My Home Screen IPTV nutzen?', 'Eingeschränkt. Smart IPTV über MAC-Adresse ist auf kompatiblen Modellen möglich. Prüfe die Kompatibilität auf siptv.eu. Für eine breitere App-Auswahl ist ein externes Gerät am HDMI-Eingang die bessere Lösung.'],
      ['Hat mein Panasonic Google TV?', 'Öffne die Einstellungen auf deinem Fernseher. Wenn ein Google-Konto-Bereich sichtbar ist und der Startscreen personalisierte Inhaltsempfehlungen zeigt, ist es Google TV. Wenn die Oberfläche unter dem Namen Mein Homescreen erscheint, ist es Panasonics eigenes System.'],
    ],
    ['iptv-smart-tv', 'iptv-fire-tv-stick', 'smart-iptv-app', 'iptv-box']
  ),

  p('iptv-fire-tv-fernseher',
    'IPTV auf Fire TV Fernseher einrichten (Grundig, JVC, Toshiba)',
    'IPTV auf Fire TV Edition Fernseher einrichten: Fire OS direkt im TV, App-Installation und Entwicklermodus für Grundig, JVC und Toshiba erklärt.',
    'Fernseher mit Fire TV Edition (Grundig, JVC, Toshiba, Hisense) haben Fire OS fest eingebaut und benötigen für IPTV keinen separaten Streaming-Stick.',
    [
      ['Fire OS direkt im Fernseher', 'Fire TV Edition Fernseher von Grundig, JVC, Toshiba und Hisense haben Fire OS direkt integriert. Du brauchst keinen separaten Fire TV Stick. Die Oberfläche, der Amazon App Store und das Einrichtungsverfahren sind identisch mit einem Fire TV Stick. Wenn du bereits einen Stick kennst, findest du dich hier sofort zurecht.', 'Der Unterschied zum Stick: Der Fernseher selbst ist der Prozessor. Manche Fire-TV-Fernseher haben weniger RAM als aktuelle Fire TV Sticks, was sich bei Zapp- und Menüzeiten bemerkbar machen kann.'],
      ['App-Installation über den Amazon App Store', 'Öffne den Amazon App Store über den Startscreen. IPTV Smarters Pro und STBEmu Pro sind dort direkt verfügbar. Suche nach dem App-Namen und installiere die App. Gib anschließend die Zugangsdaten deines IPTV-Anbieters ein: M3U-URL, Xtream-Codes-Login oder Stalker-Portal-Adresse.', 'TiviMate ist nicht im Amazon App Store verfügbar und muss über Sideloading installiert werden. Aktiviere dazu den Entwicklermodus und installiere die Downloader-App aus dem Amazon App Store.'],
      ['Entwicklermodus aktivieren und Sideloading', 'Um Apps außerhalb des Amazon App Stores zu installieren, öffne Einstellungen → Mein Fire TV → Entwickleroptionen. Aktiviere dort Unbekannte Quellen. Öffne anschließend die Downloader-App und lade die gewünschte APK-Datei herunter. TiviMate kann so auf dem Fernseher installiert werden.', 'Der Entwicklermodus ist auf Fire-TV-Fernsehern genauso zugänglich wie auf den Sticks. Die Schritte sind identisch. Wenn der Menüpfad leicht abweicht, suche in den Einstellungen nach Entwickleroptionen.'],
      ['Leistungsunterschiede zum Stick', 'Fire-TV-Fernseher sind in unterschiedlichen Preisklassen erhältlich. Günstigere Modelle haben oft ältere Prozessoren und weniger RAM als aktuelle Fire TV Sticks. Wenn die Oberfläche langsam reagiert oder Streams verzögert starten, kann das an der Geräteleistung liegen.', 'Wenn die Leistung des eingebauten Fire OS unzureichend ist, kannst du einen aktuellen Fire TV Stick 4K Max an einem anderen HDMI-Eingang des Fernsehers anschließen und als leistungsstärkere Alternative nutzen, während der eingebaute Fire TV weiterhin als Fernseh-Receiver dient.'],
    ],
    [
      ['Ist der Einrichtungsweg derselbe wie beim Fire TV Stick?', 'Ja. App Store, Entwicklermodus und Sideloading funktionieren auf Fire-TV-Fernsehern identisch zu Fire TV Sticks. Wenn du einen Stick bereits kennst, brauchst du keine neuen Schritte zu lernen.'],
      ['Kann ich TiviMate auf einem Grundig Fire TV Fernseher installieren?', 'Ja, über Sideloading. Aktiviere den Entwicklermodus (Einstellungen → Mein Fire TV → Entwickleroptionen → Unbekannte Quellen), installiere die Downloader-App und lade die TiviMate APK herunter. Dieser Weg ist identisch mit dem auf einem Fire TV Stick.'],
    ],
    ['iptv-fire-tv-stick', 'iptv-fire-tv-stick-modelle', 'stbemu-pro', 'iptv-smart-tv']
  ),

  p('iptv-xiaomi-tv-box',
    'IPTV auf Xiaomi TV Box S (3. Generation) einrichten',
    'Xiaomi TV Box S 3. Generation für IPTV: Android TV mit Google Play Store, Wi-Fi 6, 4K HDR und App-Auswahl ohne Sideloading erklärt.',
    'Die Xiaomi TV Box S 3. Generation läuft unter Android TV mit vollständigem Google Play Store und bietet Wi-Fi 6 und 4K-HDR-Unterstützung zu einem günstigen Preis.',
    [
      ['Android TV mit Play Store', 'Die Xiaomi TV Box S 3. Generation läuft unter Android TV mit vollständigem Google Play Store. TiviMate, GSE Smart IPTV und STBEmu Pro sind direkt verfügbar. Kein Sideloading erforderlich. Melde dich mit deinem Google-Konto an und installiere die gewünschte App.', 'Die Box nutzt denselben Einrichtungsweg wie andere Android-TV-Geräte: App aus dem Play Store installieren, Zugangsdaten eingeben (M3U-URL, Xtream-Codes oder Stalker-Portal) und Kanalliste laden. Für TiviMate Premium kaufst du die Lizenz separat über Google Play auf einem anderen Android-Gerät.'],
      ['Wi-Fi 6 und 4K-HDR', 'Die Box unterstützt Wi-Fi 6 (802.11ax) und profitiert davon in einem WLAN-Netz mit einem kompatiblen Wi-Fi-6-Router. Bei dichter Netzwerkauslastung ist die Verbindung stabiler als mit Wi-Fi 5. Für 4K-IPTV-Streams hilft das bei der Vermeidung von Pufferpausen.', 'Dolby Vision und Dolby Atmos werden unterstützt, sofern dein IPTV-Anbieter Streams in diesen Formaten liefert und dein Fernseher Dolby Vision erkennt. Für normale 4K-HDR10-Streams funktioniert die Box ohne Dolby-Vision-Zertifizierung ebenfalls.'],
      ['Kein Ethernet-Anschluss', 'Die Xiaomi TV Box S 3. Generation hat keinen eingebauten Ethernet-Port. Verbindung läuft ausschließlich über WLAN. Wenn du Ethernet bevorzugst, benötigst du einen USB-C-Ethernet-Adapter – prüfe die Kompatibilität, da nicht alle Adapter von der Box erkannt werden.', 'Für normale IPTV-Nutzung in 1080p und 4K reicht Wi-Fi 6 in den meisten Haushalten aus. Wenn Pufferprobleme auftreten, prüfe zunächst die WLAN-Signalstärke in den Netzwerkeinstellungen.'],
      ['Regionalverfügbarkeit und Play Store', 'Xiaomi-Produkte können je nach Verkaufsregion unterschiedliche Firmware haben. Einige Versionen der Box sind primär für den chinesischen Markt konzipiert und haben möglicherweise keinen vorinstallierten Google Play Store. Kaufe die Box aus einer deutschen oder europäischen Quelle, um sicherzustellen, dass der Play Store vorhanden und aktiviert ist.', 'Wenn der Play Store fehlt oder nicht anmeldefähig ist, ist Sideloading über APK-Dateien nötig. Wähle bei unsicherer Herkunft lieber ein Gerät mit garantiertem Play-Store-Zugang, z. B. einen Mecool KM2 Plus, der explizit für den europäischen Markt zertifiziert ist.'],
    ],
    [
      ['Hat die Xiaomi TV Box S den Google Play Store?', 'Europäische Versionen der Box haben den Google Play Store vorinstalliert. Achte beim Kauf auf eine europäische oder deutsche Bezugsquelle. Chinesische Marktversionen können einen anderen App-Store haben.'],
      ['Vergleich zu Fire TV Stick 4K Max?', 'Beide unterstützen 4K HDR und Wi-Fi 6/6E. Der wesentliche Unterschied: Die Xiaomi Box läuft unter Android TV mit vollständigem Play Store; für TiviMate kein Sideloading nötig. Der Fire TV Stick läuft unter Fire OS; TiviMate muss sidegeladen werden. Die Xiaomi Box ist auch kein Stick, sondern eine Box mit eigenem Netzteil.'],
    ],
    ['iptv-android-tv', 'iptv-xiaomi-tv-stick', 'iptv-mecool-km2', 'iptv-box']
  ),

  p('iptv-xiaomi-tv-stick',
    'IPTV auf Xiaomi TV Stick 4K einrichten',
    'Xiaomi TV Stick 4K für IPTV: Android TV mit vollständigem Play Store im Stick-Format, direkter Vergleich zum Fire TV Stick 4K.',
    'Der Xiaomi TV Stick 4K läuft unter Android TV mit vollem Google Play Store und ist damit eine Alternative zum Fire TV Stick ohne Sideloading für TiviMate.',
    [
      ['Android TV im Stick-Format', 'Der Xiaomi TV Stick 4K steckt direkt in den HDMI-Anschluss des Fernsehers und wird über den Micro-USB-Anschluss mit Strom versorgt. Er läuft unter Android TV mit vollständigem Google Play Store. TiviMate, GSE Smart IPTV und STBEmu Pro sind ohne Sideloading direkt aus dem Play Store installierbar.', 'Die Einrichtung: Google-Konto einrichten, App aus dem Play Store laden, Zugangsdaten des IPTV-Anbieters eingeben. Der Einrichtungsweg ist identisch mit anderen Android-TV-Geräten.'],
      ['Vergleich zum Fire TV Stick 4K', 'Fire TV Stick 4K und Xiaomi TV Stick 4K sind ähnliche Geräte im gleichen Formfaktor. Der wesentliche Unterschied für IPTV-Nutzer: Der Xiaomi Stick hat den Google Play Store; TiviMate ist direkt installierbar. Der Fire TV Stick hat den Amazon App Store; TiviMate benötigt Sideloading über den Entwicklermodus.', 'Wenn TiviMate deine bevorzugte App ist, sparst du dir den Sideloading-Schritt mit dem Xiaomi Stick. Wenn du bereits andere Amazon-Fire-Geräte hast und das Ökosystem kennst, bleibt der Fire TV Stick eine vertraute Wahl.'],
      ['2 GB RAM und Leistungsgrenzen', 'Der Xiaomi TV Stick 4K hat 2 GB RAM. Das reicht für 4K-IPTV-Streams und die meisten IPTV-Apps. Wenn TiviMate mit einer sehr großen EPG-Datenbank oder vielen gleichzeitig geladenen Kanallisten betrieben wird, kann die App bei 2 GB RAM gelegentlich langsam reagieren.', 'Für einfache IPTV-Nutzung mit einer normalen Kanalliste ist 2 GB RAM ausreichend. Wenn du sehr große EPG-Datenbanken oder Aufnahmefunktionen benötigst, lohnt sich eine Box mit mehr RAM, z. B. der Homatics Box R 4K Plus.'],
      ['Kein Ethernet', 'Der Stick verbindet sich ausschließlich über WLAN. Wi-Fi 5 (802.11ac) unterstützt 4K-Streams bei guter Signalstärke. Wenn WLAN-Schwankungen auftreten, prüfe die Signalstärke in den Netzwerkeinstellungen. Eine kabelgebundene Verbindung ist mit dem Stick nicht möglich.', 'Wenn Ethernet für dich wichtig ist, wähle eine Android-TV-Box mit eingebautem Netzwerkanschluss, z. B. den Mecool KM2 Plus oder den Homatics Box R 4K Plus.'],
    ],
    [
      ['Kann ich TiviMate direkt aus dem Play Store auf dem Xiaomi TV Stick 4K installieren?', 'Ja. Der Stick hat vollständigen Google Play Store Zugang. Suche nach TiviMate im Play Store auf dem Gerät und installiere die App direkt. Kein Sideloading erforderlich.'],
      ['Ist der Xiaomi TV Stick 4K besser als der Fire TV Stick für IPTV?', 'Für IPTV-Nutzer, die TiviMate bevorzugen, ist der Xiaomi Stick einfacher einzurichten, da kein Sideloading nötig ist. Beide Geräte liefern 4K-Streams. Welches besser passt, hängt davon ab, welche App du nutzen möchtest und welches Ökosystem du bevorzugst.'],
    ],
    ['iptv-android-tv', 'iptv-xiaomi-tv-box', 'iptv-fire-tv-stick-modelle', 'iptv-box']
  ),

  p('iptv-formuler-z11-z12',
    'IPTV auf Formuler Z11 Pro, Z11 Pro Max und Z12 Ultra einrichten',
    'Formuler Z11 Pro, Z11 Pro Max und Z12 Ultra für IPTV: MyTVOnline 4, Android 11 mit Google Play und Modellunterschiede erklärt.',
    'Die Formuler-Z11- und Z12-Modelle laufen unter Android 11 mit Google Play und haben MyTVOnline 4 als vorinstallierte IPTV-Oberfläche vorinstalliert.',
    [
      ['Modellunterschiede Z11 Pro, Z11 Pro Max und Z12 Ultra', 'Der Z11 Pro ist das Einstiegsmodell der Serie mit 4K HDR und Android 11. Der Z11 Pro Max ergänzt Dolby Vision, Wi-Fi 6 und mehr internen Speicher. Der Z12 Ultra hat weitere Hardware-Upgrades mit verbessertem Prozessor und erweiterter Speicherausstattung. Alle drei Modelle laufen unter Android 11 mit Google Play und haben MyTVOnline 4 vorinstalliert.', 'Für IPTV-Nutzung über MyTVOnline 4 sind die Unterschiede zwischen den Modellen in der täglichen Nutzung gering. Der Z11 Pro Max und Z12 Ultra profitieren bei großen EPG-Datenbanken und gleichzeitig geöffneten Apps stärker von mehr RAM.'],
      ['MyTVOnline 4 einrichten', 'MyTVOnline 4 ist Formulers eigene IPTV-App und auf allen drei Modellen vorinstalliert. Sie unterstützt drei Verbindungstypen: MAC-basiertes Stalker-Portal, Xtream-Codes-Login (Server-URL, Benutzername, Passwort) und M3U-Playlist-URL. Welcher Typ du benötigst, siehst du an den Zugangsdaten deines Anbieters.', 'Für ein Stalker-Portal gibst du die Portal-URL ein und aktivierst deinen Zugang mit der MAC-Adresse der Box bei deinem Anbieter. Für Xtream Codes gibst du Server-URL, Benutzernamen und Passwort ein. Für M3U gibst du die Playlist-URL direkt ein.'],
      ['TiviMate als Alternative zu MyTVOnline', 'Da alle drei Modelle unter Android 11 mit Google Play laufen, kannst du TiviMate direkt aus dem Play Store installieren und als Alternative zu MyTVOnline 4 nutzen. TiviMate unterstützt M3U und Xtream Codes, aber keine MAC-basierten Stalker-Portale. Wenn dein Anbieter nur Stalker-Portale anbietet, ist MyTVOnline 4 die passende App.', 'Beide Apps können nebeneinander installiert sein. Du kannst zwischen ihnen wechseln, indem du die jeweils andere App öffnest. Die Zugangsdaten bleiben in der jeweiligen App getrennt gespeichert.'],
      ['Google Play Store und weitere Apps', 'Neben IPTV-Apps nutzt du den Google Play Store für weitere Android-Apps. Der Z11 Pro, Z11 Pro Max und Z12 Ultra sind vollwertige Android-TV-Geräte mit Zugang zu allen kompatiblen Apps. Du kannst auf Formuler-Boxen auch Plex als Client-App installieren oder Browser nutzen.', 'Formuler bietet eigene Firmware-Updates über OTA (Over-the-Air). Prüfe regelmäßig in den Systemeinstellungen auf verfügbare Updates, die Stabilitäts- und Kompatibilitätsverbesserungen enthalten können.'],
    ],
    [
      ['Was ist der Unterschied zwischen MyTVOnline 4 und TiviMate auf Formuler?', 'MyTVOnline 4 unterstützt Stalker-Portale (MAC-basiert), Xtream Codes und M3U. TiviMate unterstützt M3U und Xtream Codes, aber keine Stalker-Portale. Wenn dein Anbieter Stalker-Portale nutzt, ist MyTVOnline 4 die einzige Option auf Formuler-Boxen.'],
      ['Kann ich den Formuler Z11 Pro als normale Android-TV-Box nutzen?', 'Ja. Alle Z11- und Z12-Modelle laufen unter Android 11 mit Google Play und sind vollwertige Android-TV-Geräte. Du kannst alle Android-TV-kompatiblen Apps installieren, nicht nur IPTV-Apps.'],
    ],
    ['formuler-mytvonline', 'formuler-box', 'iptv-android-tv', 'stbemu-pro']
  ),

  p('iptv-mag-5xx',
    'IPTV auf MAG 520w3, 524w3 und 544w3 einrichten',
    'MAG 520w3, 524w3 und 544w3 für IPTV: Stalker-Portal-Einrichtung, Unterschiede der Modelle und WLAN-Konfiguration erklärt.',
    'Die MAG-5xx-Modelle von Infomir sind dedizierte IPTV-Set-Top-Boxen mit eigenem Betriebssystem und sind auf Stalker-Portal-Zugänge ausgelegt.',
    [
      ['Modellunterschiede 520w3, 524w3 und 544w3', 'Der MAG 520w3 ist das Einstiegsmodell mit 4K HDR und Wi-Fi 5. Der MAG 524w3 fügt Wi-Fi 6 hinzu und hat mehr Arbeitsspeicher. Der MAG 544w3 ist das leistungsstärkste der drei Modelle mit nochmals mehr RAM und verbesserter Prozessorleistung. Für normale IPTV-Nutzung über Stalker-Portal sind die Unterschiede im Alltag gering; bei großen Kanallisten und schnellem EPG-Laden profitiert der 544w3 von mehr RAM.', 'Alle drei Modelle laufen unter dem MAG-eigenen Linux-Betriebssystem und sind primär auf Stalker-Portal-Zugänge ausgelegt. Sie unterstützen keinen Google Play Store; die Nutzung ist auf den eingebauten Mediaplayer und Stalker-Portal-Dienste beschränkt.'],
      ['Stalker-Portal einrichten', 'MAG-Boxen werden über eine Portal-URL eingerichtet, nicht über einen Benutzernamen und ein Passwort wie bei Xtream Codes. Dein IPTV-Anbieter aktiviert deinen Zugang anhand der MAC-Adresse der Box. Die MAC-Adresse findest du in den Systemeinstellungen unter Netzwerk oder auf einem Aufkleber auf der Unterseite der Box.', 'Teile deinem Anbieter die MAC-Adresse mit und gib die Portal-URL in den Einstellungen der Box unter Portal → Portal 1 → Portal-URL ein. Nach dem Speichern und Neustart lädt die Box die Kanalliste automatisch. Wenn dein Anbieter Xtream Codes oder M3U anstelle von Stalker-Portal nutzt, benötigst du eine andere App (z. B. STBEmu Pro), da die eingebaute MAG-Oberfläche ausschließlich Stalker-Portal unterstützt.'],
      ['STBEmu Pro als Erweiterung', 'Wenn dein Anbieter kein Stalker-Portal hat, kannst du STBEmu Pro auf der MAG-Box installieren. STBEmu emuliert eine MAG-Box und unterstützt M3U, Xtream Codes und Stalker-Portal. Die Installation erfolgt über den eingebauten Browser der Box: Lade die STBEmu-APK direkt herunter. Prüfe, ob der Entwicklermodus auf deiner Box zugänglich ist.', 'STBEmu Pro ist nicht auf allen MAG-5xx-Modellen problemlos installierbar, da das System stark eingeschränkt ist. Wenn STBEmu nicht installierbar ist, empfiehlt sich ein Gerät mit vollständigem Android TV, das alle Zugangsmethoden unterstützt.'],
      ['WLAN und Ethernet', 'Alle drei Modelle haben einen Ethernet-Anschluss und Wi-Fi. Für 4K-IPTV-Streams empfiehlt sich Ethernet gegenüber WLAN, wenn der Router nahe am Fernseher steht. Eine kabelgebundene Verbindung vermeidet Schwankungen, die bei 4K-Streams sichtbar werden.', 'Wenn WLAN genutzt wird, prüfe die Signalstärke in den Netzwerkeinstellungen der Box. Der 524w3 und 544w3 profitieren von Wi-Fi 6 mit einem kompatiblen Router stärker als der 520w3.'],
    ],
    [
      ['Welche Zugangsmethode benötige ich für einen MAG-5xx?', 'MAG-Boxen sind primär auf Stalker-Portal ausgelegt. Wenn dein Anbieter Xtream Codes oder M3U nutzt, benötigst du STBEmu Pro als zusätzliche App. Prüfe beim Kauf, welche Zugangsmethode dein Anbieter unterstützt.'],
      ['Wo finde ich die MAC-Adresse meiner MAG-Box?', 'In den Systemeinstellungen unter Netzwerk oder auf einem Aufkleber auf der Unterseite des Geräts. Teile diese MAC-Adresse deinem Anbieter mit, damit er deinen Zugang für die Box freischaltet.'],
    ],
    ['mag-iptv-portal', 'stbemu-pro', 'iptv-formuler-z11-z12', 'iptv-box']
  ),

  p('iptv-waipu-stick',
    'IPTV auf waipu.tv 4K Stick einrichten',
    'waipu.tv 4K Stick für IPTV: Android TV mit Google Play, Unterschied zu waipu.tv-Dienst und welche externen IPTV-Apps funktionieren.',
    'Der waipu.tv 4K Stick läuft unter Android TV mit vollständigem Google Play Store und lässt sich neben dem waipu.tv-Dienst auch für externe IPTV-Apps nutzen.',
    [
      ['Android TV im waipu.tv Stick', 'Der waipu.tv 4K Stick ist ein Android-TV-Streaming-Stick, der unter Android TV läuft und den vollständigen Google Play Store hat. Neben der vorinstallierten waipu.tv-App kannst du alle Android-TV-kompatiblen IPTV-Apps installieren. TiviMate, GSE Smart IPTV und STBEmu Pro sind direkt aus dem Play Store erhältlich.', 'Die Einrichtung eines externen IPTV-Dienstes ist identisch mit der auf anderen Android-TV-Geräten: Play Store öffnen, App installieren, Zugangsdaten eingeben. Die waipu.tv-App und externe IPTV-Apps laufen nebeneinander ohne Konflikte.'],
      ['waipu.tv-Dienst und externer IPTV', 'waipu.tv ist ein eigener Internetfernsehen-Dienst mit eigenem Abonnement. Er ist unabhängig von externen IPTV-Diensten. Der waipu.tv 4K Stick liefert den waipu.tv-Dienst und ist gleichzeitig ein vollständiges Android-TV-Gerät für weitere Apps.', 'Wenn du waipu.tv für deutsches Fernsehen und einen externen IPTV-Dienst für internationale Sender nutzt, kannst du zwischen beiden Apps auf demselben Gerät wechseln. Trenne die Zugangsdaten und Abonnements beider Dienste klar.'],
      ['Auflösung und HDR', 'Der Stick unterstützt 4K HDR. Prüfe, ob dein Fernseher 4K und HDR unterstützt. Bei einem 1080p-Fernseher gibt der Stick 1080p aus, unabhängig von der Auflösung des Streams. Für 4K-IPTV-Streams empfiehlt sich eine stabile Internetverbindung mit mindestens 25 Mbit/s.', 'waipu.tv selbst sendet in HD und 4K je nach Paket. Externe IPTV-Streams hängen vom Angebot deines Anbieters ab.'],
      ['Entwicklermodus und Sideloading', 'Als Android-TV-Gerät unterstützt der waipu.tv Stick den Entwicklermodus und Sideloading von APK-Dateien. Da TiviMate jedoch direkt im Play Store verfügbar ist, ist Sideloading für IPTV in der Regel nicht nötig. Wenn du eine App nutzen möchtest, die nicht im Play Store ist, aktiviere Entwickleroptionen in den Einstellungen und nutze die Downloader-App.', 'Prüfe vor dem Sideloading, ob die App nicht doch im Play Store erhältlich ist. Für TiviMate, GSE und STBEmu Pro ist kein Sideloading nötig.'],
    ],
    [
      ['Kann ich externen IPTV auf dem waipu.tv Stick nutzen?', 'Ja. Der Stick läuft unter Android TV mit vollständigem Google Play Store. Installiere deine IPTV-App direkt aus dem Play Store und richte sie mit den Zugangsdaten deines Anbieters ein. waipu.tv und externe IPTV-Apps laufen nebeneinander.'],
      ['Ist der waipu.tv Stick dasselbe wie ein Fire TV Stick?', 'Nein. Der waipu.tv Stick läuft unter Android TV mit Google Play. Der Fire TV Stick läuft unter Fire OS mit Amazon App Store. Für TiviMate-Nutzer ist Android TV einfacher, da kein Sideloading nötig ist.'],
    ],
    ['iptv-android-tv', 'iptv-fire-tv-stick-modelle', 'iptv-chromecast-google-tv', 'iptv-box']
  ),

  p('iptv-dreambox',
    'IPTV auf Dreambox (Enigma2 Sat-Receiver) einrichten',
    'Dreambox Enigma2-Receiver für IPTV nutzen: IPTV Simple Client in Enigma2 einrichten, M3U-Playlists laden und Besonderheiten des Sat-Empfängers.',
    'Dreambox-Receiver mit Enigma2 können IPTV-Streams über den eingebauten Mediaplayer oder über Erweiterungs-Plugins abspielen.',
    [
      ['Enigma2 und IPTV-Plugins', 'Dreambox-Receiver laufen unter Enigma2, einem Linux-basierten Betriebssystem für Sat-Receiver. Enigma2 unterstützt IPTV über Erweiterungs-Plugins. Das E2m3u2bouquet-Plugin ist das am häufigsten genutzte Werkzeug, um M3U-Playlists in Enigma2-Bouquets umzuwandeln. Es liest die M3U-URL deines Anbieters und erstellt daraus automatisch Senderlisten in der Enigma2-Oberfläche.', 'Als Alternative bietet IPTV Simple Client (wenn verfügbar) eine direkte M3U-Integration. Die Verfügbarkeit hängt von der Enigma2-Version und dem installierten Image ab.'],
      ['E2m3u2bouquet einrichten', 'Installiere das E2m3u2bouquet-Plugin über den Feed-Manager oder über SSH auf dem Receiver. Nach der Installation konfigurierst du die M3U-URL deines Anbieters in der Plugin-Konfiguration. Das Plugin lädt die Playlist und erstellt daraus Bouquets, die in der normalen Senderliste der Dreambox erscheinen.', 'Prüfe die Plugin-Version und die Kompatibilität mit deiner Dreambox-Firmware. Wenn das Plugin nicht im Standard-Feed verfügbar ist, suche auf Enigma2-Foren nach dem passenden Plugin-Repository für dein Modell.'],
      ['Sat-Empfang und IPTV parallel', 'Eine Dreambox empfängt gleichzeitig Satellitensignale und kann IPTV-Streams wiedergeben. Du kannst in der Senderliste zwischen Sat-Sendern und IPTV-Sendern wechseln, wenn beide als Bouquets eingerichtet sind. Sat-Empfang und IPTV stören sich nicht gegenseitig.', 'Timer-Aufnahmen und Timeshift funktionieren für Sat-Sender wie gewohnt. Für IPTV-Streams hängt die Aufnahmefunktion vom Plugin und der verfügbaren Festplattenkapazität ab.'],
      ['Einschränkungen und Alternativen', 'Die Einrichtung von IPTV auf Enigma2-Receivern ist technisch anspruchsvoller als auf Android-TV-Geräten. Wenn du primär IPTV ohne Sat-Empfang nutzen möchtest, bietet ein dediziertes Android-TV-Gerät (z. B. Formuler Z-Box, NVIDIA Shield oder Mecool KM2 Plus) eine einfachere Einrichtung und breitere App-Auswahl.', 'Wenn die Dreambox als Sat-Receiver bereits im Einsatz ist und IPTV ergänzend genutzt werden soll, ist E2m3u2bouquet die effizienteste Lösung ohne zusätzliche Hardware.'],
    ],
    [
      ['Welches Plugin empfiehlt sich für IPTV auf der Dreambox?', 'E2m3u2bouquet ist das am weitesten verbreitete Plugin für M3U-basiertes IPTV auf Enigma2. Es wandelt M3U-Playlists in Enigma2-Bouquets um. Prüfe die Verfügbarkeit für dein spezifisches Dreambox-Modell und Firmware-Image.'],
      ['Kann die Dreambox auch Xtream Codes?', 'Ja, über entsprechende Plugins oder über die URL-Konvertierungsfunktion vieler IPTV-Anbieter, die Xtream Codes auch als M3U-URL bereitstellen. Frage deinen Anbieter nach einer M3U-URL oder einem Xtream-Codes-kompatiblen Plugin für Enigma2.'],
    ],
    ['iptv-vu-plus', 'iptv-octagon-sf8008', 'stbemu-pro', 'iptv-m3u-playlist']
  ),

  p('iptv-vu-plus',
    'IPTV auf VU+ Uno 4K SE und Zero 4K (Enigma2) einrichten',
    'VU+ Uno 4K SE und Zero 4K für IPTV: Enigma2-Plugins, E2m3u2bouquet und IPTV parallel zum Sat-Empfang einrichten.',
    'VU+ Receiver mit Enigma2 unterstützen IPTV über Plugins und lassen sich parallel zum Satelliten-Empfang als vollständige IPTV-Clients nutzen.',
    [
      ['VU+ und Enigma2', 'VU+ Uno 4K SE und Zero 4K laufen unter OpenATV oder anderen Enigma2-basierten Firmware-Images. Die IPTV-Einrichtung folgt denselben Schritten wie auf anderen Enigma2-Receivern. E2m3u2bouquet ist das Standard-Plugin für M3U-basiertes IPTV.', 'VU+-Receiver haben einen aktiven Community-Support. Firmware-Images wie OpenATV, OpenPLI und VTi haben unterschiedliche Plugin-Feeds; prüfe, welches Image auf deinem Gerät installiert ist, bevor du nach Plugins suchst.'],
      ['E2m3u2bouquet auf VU+', 'Installiere E2m3u2bouquet über den Plugin-Manager in der Enigma2-Oberfläche oder über SSH. Starte die Konfiguration, gib die M3U-URL deines Anbieters ein und lass das Plugin die Bouquets erstellen. Die Senderliste wird automatisch in deine bestehende Enigma2-Senderstruktur eingefügt.', 'VU+-Receiver haben oft mehr RAM und Rechenleistung als einfache Enigma2-Boxen, was das Laden großer Senderlisten beschleunigt. Der VU+ Uno 4K SE hat einen 4K-HEVC-Decoder; prüfe, ob 4K-IPTV-Streams vom Plugin direkt unterstützt werden.'],
      ['Sat-Empfang und IPTV kombinieren', 'VU+-Receiver sind primär Sat-Receiver. IPTV ergänzt den Sat-Empfang: Du kannst in derselben Senderliste zwischen Sat-Sendern aus deiner Schüssel und IPTV-Sendern wechseln, wenn beide Bouquets eingerichtet sind. Timer und EPG können für beide Quellen genutzt werden.', 'Prüfe die EPG-Unterstützung deines IPTV-Anbieters. Wenn dein Anbieter eine EPG-URL bereitstellt, kann E2m3u2bouquet das EPG in Enigma2 einbinden.'],
      ['Alternative für einfachere Einrichtung', 'Wenn IPTV der Hauptzweck ist und du keinen Sat-Empfang benötigst, bietet ein Android-TV-Gerät eine einfachere Einrichtung mit mehr App-Auswahl. Für bestehende VU+-Nutzer, die IPTV ergänzen möchten, ist E2m3u2bouquet die effiziente Lösung ohne zusätzliche Hardware.', 'Community-Foren wie world-of-satellite.com und vu-plus.com bieten modellspezifische Anleitungen für VU+-Receiver mit aktuellen Plugin-Versionen.'],
    ],
    [
      ['Welches Firmware-Image läuft auf meinem VU+?', 'Öffne auf dem Receiver Einstellungen → System → Softwareinformationen. Dort ist das installierte Image (z. B. OpenATV, OpenPLI, VTi) mit Versionsnummer angegeben. Dies ist wichtig für die Auswahl des richtigen Plugin-Feeds.'],
      ['Unterstützt der VU+ Zero 4K auch 4K-IPTV?', 'Ja, wenn das IPTV-Plugin und der Stream H.265-codierte 4K-Inhalte liefern. Der Zero 4K hat einen HEVC-Hardware-Decoder. Prüfe, ob dein Anbieter 4K-Streams in H.265 anbietet und ob das verwendete Plugin diese Streams weitergeben kann.'],
    ],
    ['iptv-dreambox', 'iptv-octagon-sf8008', 'iptv-zgemma-h7', 'iptv-m3u-playlist']
  ),

  p('iptv-octagon-sf8008',
    'IPTV auf Octagon SF8008 (Enigma2) einrichten',
    'Octagon SF8008 für IPTV: Enigma2 mit OpenATV, E2m3u2bouquet, Dual-Tuner-Sat-Empfang und IPTV-Einrichtung Schritt für Schritt.',
    'Der Octagon SF8008 ist ein Enigma2-Sat-Receiver mit Dual-Tuner und eignet sich für die parallele Nutzung von Satelliten-TV und IPTV.',
    [
      ['Octagon SF8008 und OpenATV', 'Der Octagon SF8008 läuft unter OpenATV oder anderen Enigma2-basierten Images. Er hat zwei DVB-S2-Tuner für Sat-Empfang und unterstützt IPTV über Plugins parallel dazu. Die IPTV-Einrichtung folgt dem Enigma2-Standard: E2m3u2bouquet für M3U-basiertes IPTV.', 'Octagon wird in der Enigma2-Community gut unterstützt. Firmware-Updates und Plugin-Feeds sind für OpenATV auf dem SF8008 aktiv gepflegt. Prüfe die aktuelle Firmware-Version auf dem Octagon-Support-Forum.'],
      ['E2m3u2bouquet einrichten', 'Installiere E2m3u2bouquet über den Plugin-Manager unter OpenATV. Gib die M3U-URL deines Anbieters in der Plugin-Konfiguration ein. Das Plugin erstellt Bouquets in der Enigma2-Senderliste. EPG wird eingebunden, wenn dein Anbieter eine kompatible EPG-URL bereitstellt.', 'Wenn die M3U-Liste sehr groß ist (mehrere tausend Kanäle), kann das erstmalige Laden mehrere Minuten dauern. Bei Folgeaktualisierungen geht es schneller, da das Plugin nur Änderungen verarbeitet.'],
      ['Dual-Tuner nutzen', 'Der SF8008 hat zwei unabhängige DVB-S2-Tuner. Du kannst gleichzeitig zwei Sat-Sender aufnehmen oder einen aufnehmen und einen anderen anschauen. Bei IPTV-Nutzung werden die Tuner nicht beansprucht, da IPTV über das Netzwerk läuft. IPTV und gleichzeitige Sat-Aufnahme funktionieren parallel.', 'Prüfe die Lüftersteuerung und Temperatur, wenn du den Receiver dauerhaft betreibst. Dauerbetrieb für IPTV beansprucht weniger CPU als Sat-Decodierung, ist aber trotzdem thermisch relevant.'],
      ['Netzwerkanforderungen', 'Der SF8008 hat einen Ethernet-Anschluss und Wi-Fi (je nach Modellversion). Ethernet empfiehlt sich für 4K-IPTV-Streams. Prüfe die Netzwerkeinstellungen unter Einstellungen → System → Netzwerk. Eine stabile Verbindung mit mindestens 25 Mbit/s ist für 4K-Streams erforderlich.', 'Wenn IPTV-Streams häufig unterbrochen werden, prüfe zunächst den Puffer-Speicher in der Plugin-Konfiguration und anschließend die Netzwerkqualität.'],
    ],
    [
      ['Welches Image empfiehlt sich für den Octagon SF8008?', 'OpenATV ist das am weitesten verbreitete Image für den SF8008 und hat aktive Plugin-Feeds. OpenPLI ist eine weitere Option. Welches Image besser passt, hängt von persönlichen Präferenzen und gewünschten Funktionen ab.'],
      ['Kann der SF8008 UHD-IPTV-Streams wiedergeben?', 'Ja, wenn das Plugin die Streams unterstützt und die Netzwerkverbindung ausreichend ist. Der SF8008 hat einen 4K-UHD-fähigen Prozessor. Prüfe die Plugin-Kompatibilität mit dem verwendeten Stream-Format (H.264, H.265).'],
    ],
    ['iptv-dreambox', 'iptv-vu-plus', 'iptv-zgemma-h7', 'iptv-m3u-playlist']
  ),

  p('iptv-zgemma-h7',
    'IPTV auf Zgemma H7 (Enigma2) einrichten',
    'Zgemma H7 für IPTV: Enigma2-Setup, E2m3u2bouquet, Combo-Tuner für Sat und Kabel und IPTV über Netzwerk parallel nutzen.',
    'Der Zgemma H7 ist ein Enigma2-Combo-Receiver mit DVB-S2- und DVB-C-Tuner und unterstützt IPTV über Netzwerk-Plugins parallel zum Sat- und Kabelbetrieb.',
    [
      ['Zgemma H7 und Enigma2', 'Der Zgemma H7 läuft unter OpenATV oder OpenPLI. Er hat einen Combo-Tuner für DVB-S2 (Satellit) und DVB-C (Kabel) und ist damit für Haushalte interessant, die beide Empfangsarten nutzen. IPTV wird zusätzlich über das Netzwerk eingebunden.', 'Die Plugin-Unterstützung für Zgemma-Modelle ist in der Enigma2-Community breit. E2m3u2bouquet und andere M3U-Plugins sind für OpenATV auf dem H7 verfügbar.'],
      ['IPTV über E2m3u2bouquet', 'Installiere E2m3u2bouquet über den Plugin-Manager in deinem Firmware-Image. Konfiguriere die M3U-URL deines Anbieters und lass das Plugin Bouquets erstellen. Die IPTV-Sender erscheinen in der Senderliste neben deinen Sat- und Kabelsendern.', 'Für die EPG-Integration gibst du die EPG-URL deines Anbieters in der Plugin-Konfiguration ein. Nicht alle Anbieter liefern eine kompatible EPG-URL; prüfe dies beim Einrichten.'],
      ['Combo-Tuner und IPTV kombinieren', 'Der H7 kann gleichzeitig Sat-Signale (DVB-S2) und Kabelsignale (DVB-C) empfangen. IPTV über das Netzwerk läuft parallel dazu. Du kannst in der Senderliste zwischen Sat-, Kabel- und IPTV-Sendern wechseln, wenn alle drei als Bouquets eingerichtet sind.', 'Für simultane Aufnahmen von Sat oder Kabel während der IPTV-Wiedergabe ist genug Speicherplatz auf einer angeschlossenen Festplatte oder einem USB-Stick erforderlich.'],
      ['Netzwerk und Firmware-Updates', 'Der H7 hat einen Ethernet-Anschluss. Für stabile IPTV-Streams empfiehlt sich Ethernet gegenüber WLAN. Halte die Firmware aktuell, da neue Enigma2-Images regelmäßig Stabilitäts- und Plugin-Kompatibilitätsverbesserungen enthalten.', 'Community-Foren für Zgemma-Receiver bieten modellspezifische Anleitungen und sind bei Problemen mit Firmware oder Plugins die erste Anlaufstelle.'],
    ],
    [
      ['Welche Firmware empfiehlt sich für den Zgemma H7?', 'OpenATV und OpenPLI sind die verbreitetsten Images. Prüfe in Community-Foren, welches Image für den H7 aktuell besser gepflegt ist und welche Plugin-Feeds verfügbar sind.'],
      ['Kann der Zgemma H7 4K-IPTV-Streams wiedergeben?', 'Prüfe die technischen Daten deines Modells; der H7 ist ein HD/FHD-Receiver ohne 4K-Hardware-Decoder. Für 4K-IPTV-Streams ist ein 4K-fähiger Receiver wie der Octagon SF8008 oder eine dedizierte Android-TV-Box besser geeignet.'],
    ],
    ['iptv-dreambox', 'iptv-vu-plus', 'iptv-octagon-sf8008', 'iptv-m3u-playlist']
  ),

  p('iptv-homatics-box',
    'IPTV auf Homatics Box R 4K Plus einrichten',
    'Homatics Box R 4K Plus für IPTV: Android TV mit Dolby Vision, Ethernet, vollständigem Play Store und Vergleich zu NVIDIA Shield erklärt.',
    'Die Homatics Box R 4K Plus ist eine leistungsstarke Android-TV-Box mit Dolby Vision, Dolby Atmos, Ethernet und vollständigem Play-Store-Zugang.',
    [
      ['Hardware und Ausstattung', 'Die Homatics Box R 4K Plus läuft unter Android TV mit dem Amlogic-S905X4-Prozessor und 4 GB RAM. Sie unterstützt 4K HDR, Dolby Vision und Dolby Atmos. Ein eingebauter Ethernet-Anschluss ermöglicht kabelgebundene Netzwerkverbindung. Wi-Fi 6 ist ebenfalls integriert.', 'Gegenüber einfachen Android-TV-Sticks bietet die Box mehr RAM (4 GB) und einen schnelleren Prozessor, was sich bei großen EPG-Datenbanken in TiviMate und beim Zappen zwischen Kanälen bemerkbar macht.'],
      ['Play Store und IPTV-Apps', 'Der Google Play Store ist vollständig zugänglich. TiviMate, GSE Smart IPTV und STBEmu Pro sind ohne Sideloading direkt installierbar. Die Einrichtung ist identisch mit anderen Android-TV-Geräten: Google-Konto einrichten, App installieren, Zugangsdaten eingeben.', 'TiviMate läuft auf der Homatics Box mit 4 GB RAM sehr flüssig. Große EPG-Datenbanken mit mehreren tausend Kanälen laden schnell. Wenn du mit EPG-Problemen auf schwächeren Geräten kämpfst, ist die Homatics Box ein Upgrade.'],
      ['Ethernet für stabile 4K-Streams', 'Schließe die Box über Ethernet an, wenn der Router nahe am Fernseher steht. Eine kabelgebundene Verbindung ist für 4K-IPTV-Streams stabiler als WLAN und vermeidet Schwankungen, die bei hohen Bitraten sichtbar werden. Wi-Fi 6 ist als Alternative bei gutem Empfang ausreichend.', 'Prüfe nach dem Einrichten die Verbindungsgeschwindigkeit in den Netzwerkeinstellungen. Eine Verbindung mit mehr als 100 Mbit/s ist für 4K-Streams mehr als ausreichend.'],
      ['Vergleich zu NVIDIA Shield und Chromecast', 'Die Homatics Box R 4K Plus liegt preislich zwischen dem Chromecast mit Google TV und dem NVIDIA Shield TV Pro. Für reine IPTV-Nutzung bietet sie mehr Leistung als der Chromecast (mehr RAM, Ethernet) ohne den Aufpreis des Shield. Der Shield ist für Plex-Server oder GeForce-Now-Gaming interessanter; für IPTV allein ist die Homatics Box eine effizientere Wahl.', 'Im Vergleich zum Mecool KM2 Plus hat die Homatics Box Dolby Vision und Wi-Fi 6; der Mecool hat HDCP 2.2 und ist für Netflix in HD zertifiziert.'],
    ],
    [
      ['Ist die Homatics Box R 4K Plus besser als der Fire TV Stick für IPTV?', 'Für IPTV-Nutzung mit großen EPG-Datenbanken ja: mehr RAM, Ethernet-Anschluss und kein Sideloading für TiviMate. Der Fire TV Stick ist kompakter und günstiger; für einfache IPTV-Nutzung reicht er aus.'],
      ['Welche IPTV-Apps laufen auf der Homatics Box?', 'Alle Android-TV-kompatiblen Apps aus dem Google Play Store, darunter TiviMate, GSE Smart IPTV und STBEmu Pro. Die App-Auswahl ist identisch mit anderen Android-TV-Geräten.'],
    ],
    ['iptv-android-tv', 'iptv-nvidia-shield', 'iptv-mecool-km2', 'iptv-box']
  ),

  p('iptv-mecool-km2',
    'IPTV auf Mecool KM2 Plus einrichten',
    'Mecool KM2 Plus für IPTV: Android TV, Netflix-HD-Zertifizierung, Ethernet und Play Store für TiviMate und weitere IPTV-Apps erklärt.',
    'Der Mecool KM2 Plus ist eine Android-TV-Box mit Netflix-HD-Zertifizierung, Ethernet und vollständigem Play-Store-Zugang.',
    [
      ['Android TV und Netflix-Zertifizierung', 'Der Mecool KM2 Plus läuft unter Android TV und ist offiziell von Google für Netflix HD zertifiziert. Das bedeutet, Netflix läuft in Widevine-L1-Qualität (HD), nicht nur in Standard Definition wie auf nicht zertifizierten Geräten. Für IPTV hat diese Zertifizierung keinen direkten Einfluss, zeigt aber, dass das Gerät vollständig in das Google-Ökosystem integriert ist.', 'TiviMate, GSE Smart IPTV und STBEmu Pro sind direkt aus dem Play Store installierbar. Kein Sideloading nötig. Die Einrichtung mit M3U-URL, Xtream Codes oder Stalker-Portal ist identisch mit anderen Android-TV-Geräten.'],
      ['Ethernet und Netzwerk', 'Der KM2 Plus hat einen eingebauten Ethernet-Anschluss. Für 4K-IPTV-Streams empfiehlt sich die kabelgebundene Verbindung. Wi-Fi ist ebenfalls integriert, aber Ethernet vermeidet Verbindungsschwankungen bei hohen Bitraten.', '2 GB RAM ist weniger als bei der Homatics Box (4 GB), reicht aber für normale IPTV-Nutzung. Wenn TiviMate mit sehr großen EPG-Datenbanken genutzt wird, kann es bei 2 GB RAM gelegentlich langsam reagieren.'],
      ['Vergleich zu Homatics Box und Fire TV Stick', 'Gegenüber dem Fire TV Stick hat der Mecool KM2 Plus Ethernet und vollständigen Play-Store-Zugang ohne Sideloading. Gegenüber der Homatics Box (4 GB RAM, Dolby Vision) hat der Mecool KM2 Plus weniger RAM und kein Dolby Vision, ist aber günstiger.', 'Für Nutzer, die Netflix in HD und IPTV auf demselben Gerät nutzen möchten, ist der Mecool KM2 Plus wegen der Netflix-Zertifizierung eine sinnvolle Wahl. Für reine IPTV-Nutzung bietet die Homatics Box mehr Leistungsreserven.'],
      ['Einrichtung und erste Schritte', 'Stecke die Box über HDMI an den Fernseher und verbinde Strom und Ethernet. Bei der ersten Einrichtung meldest du dich mit deinem Google-Konto an. Öffne anschließend den Play Store, suche nach deiner IPTV-App und installiere sie. Gib die Zugangsdaten deines Anbieters ein.', 'Prüfe nach der Einrichtung, ob OTA-Updates verfügbar sind. Mecool veröffentlicht regelmäßig Firmware-Updates, die Stabilitätsverbesserungen und Security-Patches enthalten.'],
    ],
    [
      ['Ist der Mecool KM2 Plus für IPTV gut geeignet?', 'Ja. Android TV mit Play Store, Ethernet-Anschluss und Netflix-HD-Zertifizierung machen ihn zu einer soliden Wahl für IPTV. Wer mehr RAM für große EPG-Datenbanken braucht, greift zur Homatics Box R 4K Plus.'],
      ['Kann ich TiviMate direkt aus dem Play Store installieren?', 'Ja. Der Mecool KM2 Plus hat vollständigen Google Play Store Zugang. Suche nach TiviMate im Play Store und installiere die App direkt. Kein Sideloading erforderlich.'],
    ],
    ['iptv-android-tv', 'iptv-homatics-box', 'iptv-nvidia-shield', 'iptv-box']
  ),

  p('iptv-ugoos-am6b',
    'IPTV auf Ugoos AM6B Plus einrichten',
    'Ugoos AM6B Plus für IPTV: Android 11, Amlogic S922X-J, Ethernet, Dolby Vision und Play Store für leistungsstarke IPTV-Nutzung.',
    'Der Ugoos AM6B Plus ist eine leistungsstarke Android-11-Box mit dem Amlogic-S922X-J-Chip, Dolby-Vision-Unterstützung und vollständigem Play-Store-Zugang.',
    [
      ['Amlogic S922X-J und Leistung', 'Der Ugoos AM6B Plus nutzt den Amlogic S922X-J-Chip mit 4 GB RAM und 32 GB internem Speicher. Der S922X-J ist ein Hexacore-Prozessor mit dediziertem Dolby-Vision-Decoder. Das macht den AM6B Plus zu einem der leistungsstärksten Android-11-Boxen seiner Klasse.', 'Für IPTV zeigt sich die Leistung bei 4K-Streams mit H.265-Kodierung und Dolby Vision: Die Dekodierung läuft hardwareunterstützt, was CPU-Auslastung und Hitzeentwicklung im Vergleich zu Software-Dekodierung reduziert.'],
      ['Android 11 und Play Store', 'Der AM6B Plus läuft unter Android 11 (nicht Android TV, sondern Standard-Android mit Android-TV-Launcher). Der Google Play Store ist vollständig zugänglich. TiviMate, GSE Smart IPTV und STBEmu Pro lassen sich direkt installieren. Die Einrichtung mit M3U, Xtream Codes oder Stalker-Portal ist identisch mit anderen Android-Geräten.', 'Standard-Android und Android TV unterscheiden sich in der Oberfläche. Standard-Android hat eine phone-ähnliche Oberfläche, die auf Fernseh-Nutzung weniger optimiert ist. TiviMate und andere IPTV-Apps funktionieren trotzdem vollständig.'],
      ['Ethernet und Wi-Fi 6', 'Der AM6B Plus hat einen Gigabit-Ethernet-Anschluss und Wi-Fi 6. Für 4K-IPTV-Streams empfiehlt sich Ethernet. Die Gigabit-Verbindung reicht für jeden IPTV-Stream und gleichzeitig geöffnete Apps. Wi-Fi 6 bietet im drahtlosen Betrieb mit einem kompatiblen Router eine stabile Alternative.', 'Verbinde die Box über HDMI 2.1 mit dem Fernseher, wenn dieser HDMI 2.1 hat. Für IPTV in 4K HDR reicht HDMI 2.0 aus; HDMI 2.1 ist für Gaming mit höherer Bildrate relevant.'],
      ['Vergleich zur Konkurrenz', 'Der AM6B Plus konkurriert mit NVIDIA Shield TV und Homatics Box R 4K Plus. Er bietet Dolby-Vision-Hardware-Dekodierung auf dem Niveau des Shield, ist aber deutlich günstiger. Für reine IPTV-Nutzung mit Dolby-Vision-Streams ist der AM6B Plus eine kosteneffiziente Alternative zum Shield.', 'Für Nutzer, die nur HD-Streams nutzen, ist die Leistung über das Notwendige hinaus. Ein Chromecast mit Google TV oder Xiaomi TV Box S reicht für 1080p-IPTV aus.'],
    ],
    [
      ['Hat der Ugoos AM6B Plus Android TV oder normales Android?', 'Standard-Android 11 mit einem angepassten Android-TV-Launcher, nicht das reguläre Android TV. TiviMate und andere IPTV-Apps funktionieren vollständig. Die Oberfläche ist weniger TV-optimiert als echtes Android TV.'],
      ['Welche IPTV-Apps laufen auf dem Ugoos AM6B Plus?', 'Alle Apps aus dem Google Play Store, darunter TiviMate, GSE Smart IPTV und STBEmu Pro. Die App-Auswahl ist vergleichbar mit anderen Android-11-Geräten.'],
    ],
    ['iptv-android-tv', 'iptv-homatics-box', 'iptv-nvidia-shield', 'iptv-box']
  ),

  p('iptv-buzz-tv',
    'IPTV auf Buzz TV Box einrichten',
    'Buzz TV Box für IPTV: Android TV, eigener IPTV-Player, Xtream-Codes-Integration und Vergleich zu anderen Android-TV-Boxen.',
    'Buzz TV Boxen laufen unter Android TV und sind speziell für IPTV-Nutzung optimiert, mit eigenem Buzz TV App als integriertem IPTV-Player.',
    [
      ['Buzz TV und integrierter IPTV-Player', 'Buzz TV ist eine Android-TV-Box-Marke aus Kanada, die auf IPTV-Nutzung ausgelegt ist. Die Buzz-TV-App ist auf Buzz-TV-Boxen vorinstalliert und unterstützt M3U-Playlists, Xtream-Codes-Zugänge und EPG-Integration. Wer einen Anbieter mit Xtream-Codes-Zugang hat, richtet ihn direkt in der vorinstallierten App ein.', 'Neben der Buzz-TV-App ist auch der Google Play Store zugänglich. TiviMate, GSE Smart IPTV und andere IPTV-Apps können zusätzlich installiert werden. Du kannst zwischen Buzz-TV-App und externen Apps wechseln.'],
      ['Android TV und Play Store', 'Buzz TV Boxen laufen unter Android TV mit vollständigem Google Play Store. Alle Android-TV-kompatiblen Apps sind verfügbar. Die vorinstallierte Buzz-TV-App ist eine Ergänzung, kein Ersatz für externe Apps.', 'Prüfe die RAM-Ausstattung deines Modells. Buzz TV bietet verschiedene Modelle mit unterschiedlichen Prozessoren und RAM-Ausstattungen. Mehr RAM bedeutet flüssigere Navigation in großen Kanallisten.'],
      ['Buzz TV App einrichten', 'Öffne die Buzz-TV-App auf der Box. Wähle den Verbindungstyp: M3U-Playlist-URL, Xtream Codes (Server-URL, Benutzername, Passwort) oder EPG-URL. Gib deine Zugangsdaten ein und lass die App die Kanalliste laden. Die App zeigt Sender, EPG und Aufnahmefunktionen in einer einheitlichen Oberfläche.', 'Wenn dein Anbieter Stalker-Portal nutzt, prüfe, ob die Buzz-TV-App Stalker-Portale unterstützt. Falls nicht, ist STBEmu Pro eine Alternative für Stalker-Portal-Zugänge.'],
      ['Bezugsquellen und Verfügbarkeit', 'Buzz TV Boxen sind primär in Nordamerika verbreitet und werden über kanadische und US-amerikanische Händler vertrieben. In Deutschland sind sie weniger verbreitet. Prüfe die Verfügbarkeit und den Importpreis, bevor du eine Box bestellst.', 'Für europäische Käufer sind Alternativen wie Formuler Z11, Homatics Box R 4K Plus oder Mecool KM2 Plus ähnlich positioniert und einfacher zu beziehen.'],
    ],
    [
      ['Was ist der Unterschied zwischen Buzz TV App und TiviMate?', 'Buzz TV App ist auf den Buzz-TV-Boxen vorinstalliert und bietet eine integrierte IPTV-Oberfläche mit M3U, Xtream Codes und EPG. TiviMate ist eine unabhängige App aus dem Play Store. Du kannst beide nebeneinander nutzen. Welche besser passt, hängt von deinen Präferenzen und den Zugangsdaten deines Anbieters ab.'],
      ['Kann ich TiviMate auf der Buzz TV Box nutzen?', 'Ja. Buzz TV Boxen haben vollständigen Google Play Store Zugang. Installiere TiviMate direkt aus dem Play Store.'],
    ],
    ['iptv-android-tv', 'iptv-formuler-z11-z12', 'iptv-homatics-box', 'iptv-box']
  ),

  p('iptv-android-tv-box',
    'IPTV auf Android-TV-Box einrichten (X96, H96, Tanix)',
    'IPTV auf günstigen Android-TV-Boxen wie X96, H96 und Tanix: Was zu beachten ist, warum Zertifizierung und Google Play wichtig sind.',
    'Günstige Android-TV-Boxen wie X96, H96 und Tanix sind weit verbreitet, aber nicht alle haben einen vollständigen Google Play Store oder aktuelle Firmware.',
    [
      ['Zertifizierung und Play-Store-Zugang', 'Günstige Android-TV-Boxen wie X96 Max+, H96 Max und Tanix TX6 sind auf vielen Plattformen erhältlich. Viele dieser Geräte sind nicht offiziell von Google zertifiziert, was bedeuten kann, dass der Play Store fehlt oder eingeschränkt ist. Ohne Play Store ist TiviMate nicht direkt installierbar.', 'Prüfe beim Kauf, ob die Box Google-zertifiziert ist und ob der Play Store vollständig funktioniert. Zertifizierte Geräte zeigen beim Einschalten ein Play-Store-Symbol und ermöglichen eine normale Google-Anmeldung. Nicht-zertifizierte Geräte haben oft einen inoffiziellen Play-Store-Ersatz.'],
      ['Sideloading auf nicht-zertifizierten Boxen', 'Wenn der Play Store fehlt oder keine Anmeldung möglich ist, kannst du Apps über Sideloading installieren. Aktiviere Unbekannte Quellen in den Sicherheitseinstellungen und lade APK-Dateien von den offiziellen Entwickler-Websites. Für TiviMate Premium kaufst du die Lizenz separat über Google Play auf einem anderen Android-Gerät.', 'Sideloading ist zwar möglich, aber Firmware-Updates bleiben bei vielen günstigen Boxen aus. Das bedeutet, dass Sicherheitslücken nicht geschlossen werden und ältere Android-Versionen keine neuen App-Versionen unterstützen.'],
      ['Leistungsunterschiede', 'Günstige Boxen haben oft ältere Amlogic-Chips (S905, S912) mit wenig RAM. Bei 4K-IPTV-Streams mit H.265-Kodierung kann die Dekodierung ruckeln oder puffern. Für 1080p-HD-Streams reichen ältere Chips in der Regel aus.', 'Wenn du einen Neustart planst, greife zu einer aktuellen zertifizierten Box wie Mecool KM2 Plus, Homatics Box R 4K Plus oder Xiaomi TV Box S. Diese Geräte haben garantierten Play-Store-Zugang, aktuelle Firmware und bessere Leistung.'],
      ['Worauf beim Kauf achten', 'Achte auf: Google-Zertifizierung (Play-Store-Logo), Android-TV (nicht normales Android), Chip-Generation (S905X4 oder S922X sind aktuell), RAM (mindestens 2 GB für IPTV), Ethernet-Anschluss. Billigste Boxen ohne diese Eigenschaften sind für zuverlässiges IPTV oft nicht geeignet.', 'Kaufe von einem Händler, der Rückgabe ermöglicht. Teste den Play Store und eine IPTV-App sofort nach Erhalt. Wenn der Play Store fehlt oder die App nicht stabil läuft, retourniere die Box.'],
    ],
    [
      ['Warum funktioniert TiviMate auf meiner günstigen Android-Box nicht?', 'TiviMate benötigt den Google Play Store für Installation und Lizenzprüfung. Wenn deine Box keinen Play Store hat, ist Sideloading nötig. Kaufe die Lizenz separat über Google Play auf einem anderen Android-Gerät und logge dich in TiviMate mit deinem Google-Konto ein.'],
      ['Welche günstige Android-Box eignet sich am besten für IPTV?', 'Mecool KM2 Plus und Xiaomi TV Box S 3. Generation sind zuverlässige Optionen mit Google-Zertifizierung und vollem Play-Store-Zugang zu moderaten Preisen. Sie sind besser als unkertifizierte X96/H96-Boxen.'],
    ],
    ['iptv-android-tv', 'iptv-mecool-km2', 'iptv-xiaomi-tv-box', 'iptv-box']
  ),

  p('iptv-roku',
    'IPTV auf Roku einrichten (Streaming Stick 4K und Roku Ultra)',
    'IPTV auf Roku: Warum Roku für externe IPTV-Dienste nur eingeschränkt geeignet ist und welche Alternativen es gibt.',
    'Roku-Geräte bieten kaum native IPTV-Player-Apps und sind für externe IPTV-Dienste nur eingeschränkt nutzbar – eine Limitation des geschlossenen Roku-Systems.',
    [
      ['Roku und sein geschlossenes App-System', 'Roku läuft unter einem eigenen proprietären Betriebssystem, nicht unter Android oder Fire OS. Der Roku Channel Store hat eine eigene Auswahl an Apps. Für externe IPTV-Dienste gibt es im Roku Channel Store kaum native Optionen: TiviMate, GSE Smart IPTV und STBEmu existieren nicht für Roku.', 'Das liegt daran, dass Roku Apps in einer eigenen Programmiersprache (BrightScript) entwickelt werden müssen und das Ökosystem stärker kontrolliert wird als Android oder Fire OS. Viele IPTV-App-Entwickler unterstützen Roku daher nicht.'],
      ['Eingeschränkte IPTV-Möglichkeiten auf Roku', 'Im Roku Channel Store gibt es einige private Channels und drittanbieter Apps, die M3U-Playlists unterstützen, z. B. Channels. Diese Apps sind jedoch nicht mit dem Funktionsumfang von TiviMate oder GSE Smart IPTV vergleichbar. EPG-Unterstützung ist eingeschränkt.', 'Wenn dein IPTV-Anbieter einen nativen Roku Channel anbietet, ist das die beste Option. Prüfe, ob dein Anbieter im Roku Channel Store gelistet ist. Die meisten europäischen IPTV-Anbieter haben keinen eigenen Roku-Channel.'],
      ['Screen-Mirroring als Workaround', 'Roku unterstützt Screen-Mirroring von Android-Geräten. Du kannst einen IPTV-Stream auf deinem Smartphone starten und das Display auf den Roku spiegeln. Allerdings ist dies kein echtes Casting des Streams – der Stream läuft auf dem Smartphone, das Display wird gespiegelt. Das erhöht den Akkuverbrauch des Smartphones und die Verbindungsqualität hängt von Miracast ab.', 'Diese Lösung ist für gelegentliche Nutzung akzeptabel, aber für den Alltag nicht ideal. Wenn du regelmäßig IPTV auf dem Fernseher nutzen möchtest, ist ein geräte-natives Erlebnis komfortabler.'],
      ['Empfehlung: alternatives Gerät für IPTV', 'Für regelmäßige externe IPTV-Nutzung ist ein Fire TV Stick 4K Max, ein Chromecast mit Google TV oder eine Android-TV-Box die bessere Wahl gegenüber Roku. Diese Geräte haben TiviMate und GSE Smart IPTV direkt verfügbar, ohne Einschränkungen durch das Roku-Ökosystem.', 'Wenn du bereits einen Roku hast und hauptsächlich US-amerikanische Streaming-Dienste nutzt, für die Roku gut geeignet ist, kannst du für IPTV einen günstigen Fire TV Stick an einem zweiten HDMI-Eingang betreiben. So behältst du beide Geräte.'],
    ],
    [
      ['Kann ich TiviMate auf Roku nutzen?', 'Nein. TiviMate ist nur für Android und Android TV entwickelt. Roku unterstützt keine Android-Apps. Es gibt keine Roku-Version von TiviMate.'],
      ['Was ist die beste Alternative zu Roku für IPTV?', 'Fire TV Stick 4K, Fire TV Stick 4K Max, Chromecast mit Google TV oder eine Android-TV-Box wie Mecool KM2 Plus oder Xiaomi TV Box S. Alle bieten direkten Zugang zu IPTV-Apps wie TiviMate und GSE Smart IPTV.'],
    ],
    ['iptv-fire-tv-stick-modelle', 'iptv-chromecast-google-tv', 'iptv-android-tv', 'iptv-box']
  ),

  p('iptv-onn-4k-pro',
    'IPTV auf onn 4K Pro einrichten',
    'onn 4K Pro (Walmart) für IPTV: Google TV mit vollständigem Play Store, günstigster Einstieg in das Google-TV-Ökosystem für IPTV-Nutzung.',
    'Der onn 4K Pro ist Walmarts günstiges Google-TV-Gerät mit vollständigem Play-Store-Zugang und eignet sich für IPTV trotz des günstigen Preispunkts.',
    [
      ['Google TV auf dem onn 4K Pro', 'Der onn 4K Pro läuft unter Google TV und hat vollständigen Google Play Store Zugang. TiviMate, GSE Smart IPTV und STBEmu Pro sind ohne Sideloading direkt installierbar. Die Einrichtung ist identisch mit anderen Google-TV-Geräten.', 'Das Gerät ist primär in den USA über Walmart erhältlich und in Europa nicht offiziell verfügbar. Es ist eines der günstigsten Google-TV-Geräte überhaupt. Importpreise aus den USA sind bei Interesse auf Marktplätzen prüfbar.'],
      ['Leistung für IPTV', 'Der onn 4K Pro hat 2 GB RAM und einen Amlogic-S905Y4-Chip. Das reicht für normale IPTV-Nutzung in HD und 4K aus. Bei sehr großen EPG-Datenbanken in TiviMate können gelegentlich Ladezeiten auftreten, wie bei anderen 2-GB-RAM-Geräten.', 'Für 1080p-IPTV-Streams ist die Leistung problemlos ausreichend. Bei 4K-Streams mit H.265-Kodierung läuft die Wiedergabe bei normalen Bitraten stabil.'],
      ['Verfügbarkeit in Deutschland', 'Der onn 4K Pro ist in Deutschland nicht offiziell erhältlich. Für europäische Käufer sind Chromecast mit Google TV, Xiaomi TV Box S 3. Generation oder Mecool KM2 Plus besser erhältliche Alternativen mit vergleichbarem Funktionsumfang.', 'Wenn du bereits einen onn 4K Pro besitzt oder importiert hast, funktioniert die IPTV-Einrichtung über den Google Play Store genauso wie auf anderen Google-TV-Geräten. Spracheinstellungen können auf Deutsch umgestellt werden.'],
      ['App-Einrichtung', 'Öffne den Play Store, suche nach deiner IPTV-App und installiere sie. Gib deine M3U-URL, Xtream-Codes-Zugangsdaten oder Stalker-Portal-Adresse ein. Der Einrichtungsweg ist identisch mit anderen Android-TV- und Google-TV-Geräten. Für TiviMate kaufst du die Premium-Lizenz separat über Google Play.', 'Google Assistant ist auf dem Gerät verfügbar. IPTV-Apps mit Assistant-Unterstützung lassen sich per Sprache steuern; andere Apps starten per Sprachbefehl.'],
    ],
    [
      ['Kann ich den onn 4K Pro in Deutschland nutzen?', 'Wenn du ihn besitzt, ja. Er läuft unter Google TV mit vollem Play Store und funktioniert mit IPTV wie andere Google-TV-Geräte. Offiziell wird er in Deutschland nicht verkauft; für europäische Käufer gibt es bessere Alternativen wie Chromecast mit Google TV.'],
      ['Ist der onn 4K Pro besser als der Chromecast mit Google TV?', 'Beide sind Google-TV-Geräte mit vergleichbarem Funktionsumfang. Der onn 4K Pro ist in den USA oft günstiger. In Deutschland ist der Chromecast mit Google TV leichter erhältlich.'],
    ],
    ['iptv-chromecast-google-tv', 'iptv-android-tv', 'iptv-google-tv-streamer', 'iptv-fire-tv-stick']
  ),

  p('iptv-xbox',
    'IPTV auf Xbox Series X|S einrichten',
    'IPTV auf der Xbox Series X oder S: Was möglich ist, wo die Grenzen liegen und warum die Konsole kein ideales IPTV-Gerät ist.',
    'Die Xbox Series X|S kann IPTV über einige Apps aus dem Microsoft Store abspielen, ist aber primär eine Spielkonsole und kein optimales IPTV-Gerät.',
    [
      ['Xbox und der Microsoft Store', 'Die Xbox Series X und S laufen unter einem angepassten Xbox-Betriebssystem mit Zugang zum Microsoft Store. Der Microsoft Store hat eine eigene App-Auswahl, die sich von Android TV oder Fire OS unterscheidet. TiviMate, GSE Smart IPTV und STBEmu sind nicht im Microsoft Store verfügbar.', 'Plex ist im Microsoft Store für Xbox verfügbar. Wenn dein IPTV-Anbieter Plex-kompatible Streams anbietet oder du deine Medienbibliothek über Plex verwaltest, kannst du diese auf der Xbox nutzen. Plex ist kein direkter IPTV-Player.'],
      ['IPTV-Optionen auf der Xbox', 'Im Microsoft Store gibt es vereinzelte Apps, die M3U-Playlists abspielen können, z. B. manche Media-Player-Apps. Die Auswahl ist jedoch begrenzt und die Apps haben nicht den Funktionsumfang von TiviMate oder GSE Smart IPTV. EPG-Unterstützung ist selten.', 'Prüfe den Microsoft Store nach "IPTV" oder "M3U player", um die aktuelle Verfügbarkeit zu sehen. Das Angebot kann sich ändern. Verlasse dich nicht auf eine bestimmte App, wenn du die Xbox als primäres IPTV-Gerät einplanen möchtest.'],
      ['Microsoft Edge als Browser', 'Microsoft Edge ist auf der Xbox verfügbar. Manche IPTV-Anbieter bieten Web-Player an, die über einen Browser zugänglich sind. Du kannst über Edge auf einen solchen Web-Player deines Anbieters zugreifen. Die Bedienung mit Controller ist umständlich und die Wiedergabequalität hängt vom Web-Player des Anbieters ab.', 'Prüfe beim Anbieter, ob ein Web-Player angeboten wird. Diese Option ist ein Workaround, kein vollwertiger IPTV-Client auf der Xbox.'],
      ['Empfehlung: dediziertes Gerät', 'Wenn IPTV neben Gaming genutzt werden soll, empfiehlt sich ein separates Gerät am zweiten HDMI-Eingang des Fernsehers. Ein Fire TV Stick, Chromecast mit Google TV oder eine Android-TV-Box gibt dir vollständigen Zugang zu allen IPTV-Apps, ohne die Xbox als Gaming-Konsole zu belasten.', 'Die Xbox ist für Gaming optimiert; als IPTV-Gerät ist sie über umständliche Workarounds nutzbar, aber kein Ersatz für ein dediziertes Streaming-Gerät.'],
    ],
    [
      ['Kann ich TiviMate auf der Xbox installieren?', 'Nein. TiviMate ist nur für Android und Android TV entwickelt. Der Microsoft Store der Xbox unterstützt keine Android-Apps. TiviMate ist auf der Xbox nicht verfügbar.'],
      ['Was ist die beste Alternative zur Xbox für IPTV?', 'Ein Fire TV Stick 4K, ein Chromecast mit Google TV oder eine Android-TV-Box am selben Fernseher. Diese Geräte sind speziell für Streaming ausgelegt und haben TiviMate und andere IPTV-Apps direkt verfügbar.'],
    ],
    ['iptv-fire-tv-stick-modelle', 'iptv-chromecast-google-tv', 'iptv-android-tv', 'iptv-playstation-5']
  ),

  p('iptv-playstation-5',
    'IPTV auf PlayStation 5 einrichten',
    'IPTV auf der PS5: Welche Möglichkeiten es gibt, wo die Grenzen des PlayStation-Systems liegen und warum ein externes Gerät besser geeignet ist.',
    'Die PlayStation 5 bietet über Plex und einen Web-Browser eingeschränkte IPTV-Möglichkeiten, ist aber primär eine Spielkonsole und kein optimales IPTV-Gerät.',
    [
      ['PS5 und der PlayStation Store', 'Die PlayStation 5 läuft unter dem PlayStation-Betriebssystem und hat Zugang zum PlayStation Store. TiviMate, GSE Smart IPTV und STBEmu gibt es nicht im PlayStation Store. Apps für den PlayStation Store müssen für die PS5-Plattform entwickelt werden, was die meisten IPTV-App-Entwickler nicht tun.', 'Plex ist im PlayStation Store für die PS5 verfügbar. Wenn du Plex als Media-Server-Plattform nutzt, kannst du darüber Inhalte auf der PS5 abspielen. Plex ist kein direkter IPTV-Player im klassischen Sinne.'],
      ['Pluto TV und integrierte Dienste', 'Pluto TV und einige andere Free-to-Air-Streaming-Dienste sind im PlayStation Store für die PS5 verfügbar. Diese Dienste sind jedoch nicht dasselbe wie ein externer IPTV-Dienst mit eigenem Abonnement. Wenn dein Ziel ist, Streams über einen privaten IPTV-Anbieter zu nutzen, deckt Pluto TV das nicht ab.', 'Prüfe den PlayStation Store nach verfügbaren Media-Player- oder Streaming-Apps. Das Angebot kann sich ändern.'],
      ['Web-Browser und Web-Player', 'Die PS5 hat einen eingebauten Web-Browser (über PlayStation Store unter Media → Webbrowser). Manche IPTV-Anbieter bieten Web-Player an. Du kannst über den Browser auf einen solchen Web-Player zugreifen. Die Bedienung mit dem DualSense-Controller ist weniger komfortabel als mit einer Fernbedienung.', 'Die Wiedergabequalität im Browser hängt vom Web-Player des Anbieters und der Codec-Unterstützung ab. Volle EPG-Integration ist über den Browser nicht möglich.'],
      ['Empfehlung: externes Gerät', 'Für regelmäßige IPTV-Nutzung ist ein separates Gerät am zweiten HDMI-Eingang des Fernsehers deutlich komfortabler. Ein Fire TV Stick, Chromecast mit Google TV oder eine Android-TV-Box gibt dir vollständigen Zugang zu allen IPTV-Apps und einer vollwertigen IPTV-Oberfläche.', 'Die PS5 ist für Gaming optimiert; IPTV lässt sich nur über Umwege nutzen. Wenn du IPTV und Gaming am selben Fernseher nutzen möchtest, ist ein zweites Gerät am HDMI-Eingang die einfachere Lösung.'],
    ],
    [
      ['Kann ich IPTV auf der PS5 nutzen?', 'Eingeschränkt. Über Plex als Media-Server-Client oder über den Web-Browser des PS5 ist eingeschränkte Nutzung möglich. TiviMate und andere klassische IPTV-Apps sind auf der PS5 nicht verfügbar. Für vollwertiges IPTV empfiehlt sich ein separates Android-TV-Gerät.'],
      ['Ist Plex auf der PS5 ein IPTV-Player?', 'Plex ist ein Media-Server-Client und kein klassischer IPTV-Player. Wenn dein IPTV-Anbieter Plex-Integration anbietet, kannst du darüber Streams auf der PS5 abspielen. Die meisten externen IPTV-Dienste unterstützen keine direkte Plex-Integration.'],
    ],
    ['iptv-xbox', 'iptv-fire-tv-stick-modelle', 'iptv-chromecast-google-tv', 'iptv-android-tv']
  ),

  p('iptv-raspberry-pi',
    'IPTV auf Raspberry Pi mit Kodi und LibreELEC einrichten',
    'Raspberry Pi für IPTV mit Kodi und LibreELEC: IPTV Simple Client einrichten, M3U-Playlist laden und EPG konfigurieren.',
    'Ein Raspberry Pi mit LibreELEC und Kodi ist eine flexible IPTV-Lösung mit vollständiger EPG-Integration über den IPTV Simple Client-Add-on.',
    [
      ['LibreELEC und Kodi als Basis', 'LibreELEC ist ein schlankes Linux-Betriebssystem, das speziell für Kodi entwickelt wurde. Es läuft auf Raspberry Pi 4 und 5 und startet in Sekunden direkt in die Kodi-Oberfläche. Für IPTV nutzt du das Add-on IPTV Simple Client, das in Kodi integriert ist.', 'IPTV Simple Client unterstützt M3U-Playlists und EPG (XMLTV-Format). Du benötigst die M3U-URL deines Anbieters und optional eine EPG-URL. Beides gibst du in der Add-on-Konfiguration ein.'],
      ['IPTV Simple Client einrichten', 'Öffne Kodi → Einstellungen → Add-ons → Meine Add-ons → PVR-Clients → IPTV Simple Client. Aktiviere das Add-on und öffne die Einstellungen. Unter M3U-Quelldatei wähle Remote-Pfad und gib deine M3U-URL ein. Unter EPG-Quelldatei gibst du die EPG-URL deines Anbieters ein, wenn vorhanden.', 'Nach dem Speichern und dem Neustart von Kodi lädt der IPTV Simple Client die Kanalliste. Du findest die IPTV-Sender unter TV im Kodi-Hauptmenü. EPG erscheint im Programmführer, wenn die EPG-URL korrekt konfiguriert ist.'],
      ['Raspberry Pi 4 vs. Pi 5', 'Für IPTV in 1080p ist ein Raspberry Pi 4 ausreichend. 4K-IPTV-Streams mit H.265-Dekodierung sind auf dem Pi 4 eingeschränkt, da die GPU-Beschleunigung für H.265 auf dem Pi 4 nicht vollständig vorhanden ist. Der Raspberry Pi 5 hat bessere CPU-Leistung, aber auch keine vollständige Hardware-H.265-GPU-Beschleunigung für alle Streams.', 'Für 4K-IPTV-Streams ist ein dediziertes Android-TV-Gerät mit H.265-Hardware-Decoder (z. B. Amlogic S905X4) zuverlässiger. Für 1080p-HD-IPTV ist der Pi 4 eine gute Lösung, besonders wenn Kodi für weitere Medienfunktionen genutzt wird.'],
      ['Kodi-Plugins und Erweiterungen', 'Neben IPTV kannst du Kodi für lokale Medienwiedergabe, Podcasts und weitere Add-ons nutzen. Kodi ist eine vollständige Mediacenter-Lösung. Wenn du eine Kombination aus lokalem Medienserver und IPTV suchst, ist der Pi mit LibreELEC und Kodi flexibler als reine IPTV-Boxen.', 'Halte Kodi und LibreELEC aktuell. Regelmäßige Updates verbessern Stabilität und Codec-Unterstützung. LibreELEC bietet OTA-Updates direkt aus der Oberfläche.'],
    ],
    [
      ['Welches Image empfiehlt sich für IPTV auf Raspberry Pi?', 'LibreELEC mit Kodi ist die einfachste Lösung für einen Pi, der ausschließlich als Mediacenter genutzt wird. Es startet schnell und ist auf Kodi optimiert. Für einen Pi, der mehrere Aufgaben gleichzeitig erledigt, ist Raspberry Pi OS mit Kodi als installierter App flexibler.'],
      ['Kann Kodi auf Raspberry Pi auch aufnehmen?', 'Ja, wenn du einen Festplattenspeicher oder USB-Stick anschließt und die PVR-Aufnahmefunktion in Kodi aktivierst. IPTV Simple Client unterstützt Zeitplanung und manuelle Aufnahmen, wenn Kodi entsprechend konfiguriert ist.'],
    ],
    ['iptv-linux', 'kodi-iptv', 'iptv-m3u-playlist', 'iptv-android-tv']
  ),

  p('iptv-linux',
    'IPTV auf Linux-PC und Mini-PC einrichten',
    'IPTV auf Linux einrichten: VLC, Kodi und mpv als Player, M3U-Playlists öffnen und EPG-Integration für Ubuntu, Debian und andere Distributionen.',
    'Auf Linux lässt sich IPTV mit VLC, Kodi oder mpv einrichten; alle drei Optionen sind kostenlos und in den meisten Distributionen direkt installierbar.',
    [
      ['VLC für einfaches IPTV', 'VLC ist auf Linux per Paketmanager installierbar (z. B. sudo apt install vlc auf Ubuntu/Debian). Um eine M3U-Playlist zu öffnen, navigiere in VLC zu Medien → Netzwerkstream öffnen und gib deine M3U-URL ein. Alternativ lade die M3U-Datei herunter und öffne sie direkt in VLC.', 'VLC zeigt die Kanalliste und spielt den ausgewählten Stream ab. EPG-Integration ist in VLC nicht vorhanden; es ist ein reiner Mediaplayer ohne Programmführer. Für EPG und vollständigere IPTV-Funktionen empfiehlt sich Kodi.'],
      ['Kodi auf Linux', 'Kodi ist für Linux verfügbar und lässt sich auf Ubuntu/Debian über sudo apt install kodi installieren. Für ein Fernseh-Erlebnis mit EPG richtest du IPTV Simple Client ein: Kodi → Einstellungen → Add-ons → Meine Add-ons → PVR-Clients → IPTV Simple Client. Gib dort deine M3U-URL und EPG-URL ein.', 'Kodi auf dem Desktop-PC oder Mini-PC funktioniert identisch wie Kodi auf dem Raspberry Pi. Wenn du einen Mini-PC am Fernseher betreibst (z. B. einen Intel NUC oder ähnliches), ist Kodi mit LibreELEC oder auf Raspberry Pi OS eine vollständige IPTV-Lösung mit EPG.'],
      ['mpv als Alternative', 'mpv ist ein schlanker Mediaplayer für Linux, der über die Befehlszeile M3U-URLs abspielen kann. Öffne ein Terminal und starte mpv <deine-m3u-url>. mpv unterstützt viele Codecs einschließlich H.265 und HDR. Für einfachen Stream-Test ohne GUI ist mpv praktisch.', 'Eine GUI für mpv-basiertes IPTV bieten manche Frontend-Projekte. Für Alltagsnutzung ist VLC oder Kodi einfacher zu bedienen als mpv über die Befehlszeile.'],
      ['Mini-PC am Fernseher', 'Ein Intel NUC, ein Beelink Mini-PC oder ein ähnlicher kleiner Rechner mit Linux kann am Fernseher als vollständiges IPTV-Gerät betrieben werden. Installiere Kodi mit IPTV Simple Client oder nutze VLC über eine Fernbedienung mit Maus-Emulation. Manche Mini-PCs unterstützen CEC über HDMI, sodass die TV-Fernbedienung den PC steuert.', 'Für einen Mini-PC als reines IPTV- und Mediacenter-Gerät bietet LibreELEC direkt auf dem Mini-PC eine schlanke Alternative zu vollem Linux-Desktop mit Kodi als App. LibreELEC startet schneller und benötigt weniger Wartung.'],
    ],
    [
      ['Wie öffne ich eine M3U-Playlist in VLC auf Linux?', 'Starte VLC, gehe zu Medien → Netzwerkstream öffnen (Strg+N) und gib deine M3U-URL ein. Alternativ: Datei → Datei öffnen, wenn du die M3U-Datei lokal gespeichert hast.'],
      ['Kann ich EPG auf Linux nutzen?', 'Ja, über Kodi mit IPTV Simple Client. Konfiguriere dort die EPG-URL deines Anbieters (XMLTV-Format). VLC hat keine EPG-Unterstützung. Wenn EPG wichtig ist, nutze Kodi statt VLC.'],
    ],
    ['iptv-raspberry-pi', 'iptv-pc-vlc', 'kodi-iptv', 'iptv-m3u-playlist']
  ),
];
