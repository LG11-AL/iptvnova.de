const p = (slug, title, description, intro, sections, faq, related) => ({
  path: `/ratgeber/${slug}`, title, description, intro,
  sections: sections.map(([heading, ...paragraphs]) => ({ heading, paragraphs })),
  faq: faq.map(([q, a]) => ({ q, a })), related, group: 'Apps und Player',
});

export const APPS = [
  p(
    'ibo-player-pro',
    'IBO Player Pro: IPTV-App für Android und iOS einrichten',
    'IBO Player Pro unterstützt M3U-Playlists und Xtream Codes auf Android und iOS. So richtest du die App mit deinem IPTV-Anbieter ein.',
    'IBO Player Pro ist ein IPTV-Player für Android und iOS, der M3U-Playlists sowie Xtream-Codes-Zugangsdaten unterstützt.',
    [
      [
        'IBO Player Pro herunterladen und installieren',
        'IBO Player Pro ist im Google Play Store (Android) und im Apple App Store (iOS) erhältlich. Auf Android ist die App in der Regel kostenlos, auf iOS kostenpflichtig. Wichtig: Die App enthält selbst keine IPTV-Inhalte – du benötigst einen eigenen IPTV-Anbieter mit M3U-URL oder Xtream-Codes-Zugangsdaten.',
        'Lade die App aus dem offiziellen Store herunter und starte sie nach der Installation. Beim ersten Start wirst du aufgefordert, eine Playlist oder ein Konto hinzuzufügen.',
      ],
      [
        'Playlist per M3U-URL hinzufügen',
        'Tippe in der App auf „Playlist hinzufügen" oder das Plus-Symbol. Wähle die Option „M3U-URL" und gib die von deinem Anbieter bereitgestellte M3U-Adresse ein. Für EPG (Programm­vorschau) kannst du zusätzlich eine XMLTV-URL im EPG-Einstellungsbereich eintragen.',
        'Nach dem Laden der Playlist werden alle Sender in Gruppen aufgelistet. Die Ladezeit hängt von der Größe der Playlist und deiner Internetverbindung ab.',
      ],
      [
        'Xtream Codes einrichten',
        'Viele IPTV-Anbieter stellen statt einer M3U-URL separate Xtream-Codes-Zugangsdaten bereit: Server-URL, Benutzername und Passwort. Wähle in IBO Player Pro beim Hinzufügen einer Playlist die Option „Xtream Codes" und trage diese drei Angaben ein.',
        'Der Vorteil von Xtream Codes: Die App lädt Sender, VOD und Serien strukturiert und zeigt auch Catch-up-Inhalte an, sofern dein Anbieter diese Funktion unterstützt.',
      ],
      [
        'Häufige Probleme und Lösungen',
        'Wenn Sender nicht laden oder ruckeln, prüfe zuerst deine Internetverbindung. Eine stabile Verbindung mit mindestens 10 Mbit/s ist für HD-Streams empfehlenswert. Stelle sicher, dass die eingegebene URL oder die Xtream-Codes-Daten korrekt sind.',
        'Sollte die App abstürzen oder keine Verbindung herstellen, lösche den App-Cache in den Geräteeinstellungen und starte die App neu. Bei anhaltenden Problemen wende dich an deinen IPTV-Anbieter, da häufig serverseitige Probleme die Ursache sind.',
      ],
    ],
    [
      ['Ist IBO Player Pro kostenlos?', 'Auf Android ist IBO Player Pro in der Regel kostenlos verfügbar, auf iOS handelt es sich um eine kostenpflichtige App. Die App selbst enthält keine IPTV-Inhalte – ein separater Anbieter mit M3U-URL oder Xtream Codes ist erforderlich.'],
      ['Was ist der Unterschied zu IPTV Smarters Pro?', 'IBO Player Pro und IPTV Smarters Pro sind funktional ähnlich: Beide unterstützen M3U und Xtream Codes auf Android und iOS. Der Unterschied liegt vor allem im Design und in kleinen Feature-Details. Probiere beide aus, um herauszufinden, welche Oberfläche dir besser gefällt.'],
    ],
    ['iptv-smarters-pro', 'gse-iptv', 'iptv-m3u-playlist', 'xtream-codes']
  ),

  p(
    'ott-navigator',
    'OTT Navigator: IPTV-Player für Android und Fire TV einrichten',
    'OTT Navigator ist ein kostenloser IPTV-Player für Android und Fire TV mit Unterstützung für M3U, Xtream Codes und Stalker. So richtest du ihn ein.',
    'OTT Navigator ist ein kostenloser Android-IPTV-Player mit ansprechender Kanaloberfläche, der M3U-Playlists, Xtream Codes und das Stalker-Protokoll unterstützt.',
    [
      [
        'OTT Navigator installieren',
        'OTT Navigator ist im Google Play Store für Android-Smartphones, -Tablets und Android-TV-Geräte kostenlos verfügbar. Für den Amazon Fire TV Stick kann die App über den Amazon App Store installiert oder per Sideload (APK-Installation) eingerichtet werden.',
        'Eine iOS-Version existiert nicht. Wenn du ein iPhone oder iPad nutzt, sieh dir alternativ GSE Smart IPTV oder Sparkle TV an.',
      ],
      [
        'Playlist oder Xtream-Konto hinzufügen',
        'Starte OTT Navigator und tippe auf „Playlist hinzufügen". Du kannst zwischen einer M3U-URL, einem Xtream-Codes-Konto (Server, Benutzername, Passwort) oder einer Stalker-/MAG-Portal-URL wählen. Gib die entsprechenden Daten deines Anbieters ein und bestätige.',
        'OTT Navigator lädt dann die Kanalliste und zeigt Senderlogos sowie Kanalgruppen übersichtlich an. EPG (Programmvorschau) wird automatisch aus der Playlist geladen, sofern dein Anbieter EPG-Daten bereitstellt.',
      ],
      [
        'Oberfläche und Funktionen',
        'OTT Navigator zeichnet sich durch eine optisch ansprechende Oberfläche mit Kanalogos und Miniaturbildern aus. Favoriten und Gruppen lassen sich individuell anpassen. Die App unterstützt auch VOD (Video on Demand) und Serien, wenn dein Anbieter diese Inhalte anbietet.',
        'Im Vergleich zu TiviMate bietet OTT Navigator ähnliche Funktionen vollständig kostenlos an. TiviMate hat für bestimmte Zusatzfunktionen eine kostenpflichtige Premium-Version.',
      ],
      [
        'Tipps für Fire TV und Android TV',
        'Auf dem Fire TV Stick läuft OTT Navigator als vollwertige TV-App, die sich mit der Fernbedienung bedienen lässt. Stelle in den App-Einstellungen sicher, dass die richtige Videoauflösung für dein TV-Gerät eingestellt ist.',
        'Bei ruckelnden Streams auf dem Fire TV Stick kann es helfen, die Puffergröße in den OTT-Navigator-Einstellungen zu erhöhen.',
      ],
    ],
    [
      ['Ist OTT Navigator wirklich kostenlos?', 'Ja, OTT Navigator ist komplett kostenlos und ohne In-App-Käufe nutzbar. Die App enthält keine IPTV-Inhalte – du benötigst einen eigenen IPTV-Anbieter.'],
      ['Funktioniert OTT Navigator auf dem Fire TV Stick?', 'Ja, OTT Navigator kann auf dem Fire TV Stick über den Amazon App Store installiert werden. Die Oberfläche ist für TV-Fernbedienungen optimiert.'],
    ],
    ['tivimate', 'iptv-android-tv', 'iptv-m3u-playlist', 'iptv-smarters-pro']
  ),

  p(
    'vlc-player-iptv',
    'VLC als IPTV-Player: Netzwerkstreams auf allen Geräten öffnen',
    'Mit VLC lassen sich M3U-URLs und einzelne Streams auf Android, iOS, Windows, Mac und Linux öffnen. So nutzt du VLC als IPTV-Player.',
    'VLC Media Player ist auf nahezu allen Plattformen verfügbar und kann IPTV-Streams über eine Netzwerk-URL direkt abspielen.',
    [
      [
        'Einzelne Streams in VLC öffnen',
        'Auf dem Desktop (Windows/Mac/Linux) öffnest du in VLC das Menü „Medien" und wählst „Netzwerkstream öffnen". Gib dort die Stream-URL ein – das kann eine direkte .ts- oder .m3u8-Adresse sein, die dir dein IPTV-Anbieter nennt.',
        'Auf Android und iOS tippst du in VLC auf das Netzwerk-Symbol (Kegel-Icon) und wählst „Netzwerkstream". Dann gibst du die Stream-URL ein und tippst auf Abspielen.',
      ],
      [
        'M3U-Playlists in VLC laden',
        'VLC kann M3U-Dateien öffnen: Lade die M3U-Datei deines Anbieters herunter und öffne sie mit VLC (Doppelklick auf Desktop, oder „Datei öffnen"). VLC listet dann alle Einträge der Playlist in der Wiedergabeliste auf.',
        'Allerdings zeigt VLC keine übersichtliche Kanalübersicht mit Logos oder Gruppen wie ein dedizierter IPTV-Player. Für einfachen Test-Zugriff auf einzelne Streams oder gelegentliches Streamen reicht VLC aus – für den täglichen IPTV-Gebrauch sind spezialisierte Apps wie TiviMate oder IPTV Smarters besser geeignet.',
      ],
      [
        'Einschränkungen von VLC als IPTV-Player',
        'VLC hat keine integrierte EPG-Unterstützung (Programmvorschau). Kanalgruppen, Favoriten oder eine Suche nach Kanalnamen gibt es in VLC nicht. Xtream-Codes-Zugangsdaten können nicht direkt in VLC eingegeben werden.',
        'VLC eignet sich deshalb am besten zum Testen, ob ein einzelner Stream grundsätzlich funktioniert, oder für gelegentliches Abspielen. Für das regelmäßige Fernsehen per IPTV empfiehlt sich ein dedizierter Player.',
      ],
      [
        'VLC auf verschiedenen Plattformen',
        'VLC ist kostenlos für Windows, macOS, Linux, Android und iOS verfügbar. Die Desktop-Versionen bieten mehr Einstellungsmöglichkeiten als die mobilen Versionen. Auf Apple TV ist VLC ebenfalls verfügbar.',
        'Wenn du IPTV speziell auf dem Mac nutzen möchtest, gibt es mit IPTVX auch eine native macOS-App, die eine bessere Kanalverwaltung bietet.',
      ],
    ],
    [
      ['Kann VLC M3U-Playlists mit vielen Sendern abspielen?', 'Ja, VLC kann M3U-Playlists öffnen und alle Einträge in der Wiedergabeliste anzeigen. Allerdings gibt es keine Kanalgruppen, Logos oder EPG wie in dedizierten IPTV-Apps. Für große Playlists mit Hunderten von Sendern ist ein spezialisierter Player komfortabler.'],
      ['Warum ruckelt der Stream in VLC?', 'Ruckeln kann an der Internetverbindung, an der Puffergröße in VLC oder am Stream selbst liegen. Versuche in VLC unter Einstellungen → Eingabe/Codec die Netzwerkpuffergröße zu erhöhen. Wenn der Stream in einem dedizierten IPTV-Player läuft, aber nicht in VLC, liegt es meist an den VLC-Einstellungen.'],
    ],
    ['iptv-pc-vlc', 'kodi-iptv', 'iptv-m3u-playlist', 'iptv-player']
  ),

  p(
    'televizo-iptv',
    'Televizo: IPTV-Player für Android und Amazon Fire TV einrichten',
    'Televizo ist ein kostenloser IPTV-Player für Android und Fire TV mit M3U- und Xtream-Codes-Unterstützung. Einrichtung Schritt für Schritt.',
    'Televizo ist ein kostenloser, aktiv weiterentwickelter IPTV-Player für Android und Amazon Fire TV mit übersichtlicher Fernbedienungs-Oberfläche.',
    [
      [
        'Televizo installieren',
        'Televizo ist im Google Play Store (Android, Android TV) und im Amazon App Store (Fire TV) kostenlos erhältlich. Eine iOS-Version gibt es nicht. Für iPhone und iPad empfehlen sich alternativ GSE Smart IPTV oder Flix IPTV.',
        'Nach der Installation startest du Televizo und tippst auf das Plus-Symbol, um deine erste Playlist hinzuzufügen.',
      ],
      [
        'Playlist per M3U-URL oder Xtream Codes hinzufügen',
        'Tippe auf „Playlist hinzufügen" und wähle „M3U-URL", wenn dein Anbieter eine direkte Playlist-Adresse bereitstellt. Gib die URL ein und vergib einen Namen für die Playlist.',
        'Alternativ wähle „Xtream Codes", wenn dein Anbieter eine Server-URL sowie Benutzername und Passwort bereitstellt. Nach dem Laden der Playlist werden Sender, VOD und Serien in separaten Bereichen angezeigt.',
      ],
      [
        'EPG einrichten',
        'Televizo kann EPG-Daten (Programm­vorschau) über eine XMLTV-URL laden. Gehe in die Einstellungen deiner Playlist und trage dort die EPG-URL ein, die dein Anbieter bereitstellt. Oft ist die EPG-URL in der Xtream-Codes-Verbindung bereits automatisch enthalten.',
        'Die Programm­vorschau lässt sich im EPG-Bereich der App aufrufen und zeigt aktuelle und geplante Sendungen für jeden Kanal.',
      ],
      [
        'Vergleich mit TiviMate',
        'Televizo ist eine gute kostenlose Alternative zu TiviMate. TiviMate bietet für bestimmte Funktionen wie das Aufzeichnen oder erweiterte EPG-Ansichten eine kostenpflichtige Premium-Version. Televizo ist dagegen vollständig kostenlos und bietet ebenfalls eine saubere, fernbedienungsfreundliche Oberfläche.',
        'Wenn du IPTV auf Android TV oder Fire TV kostenlos und ohne Einschränkungen nutzen möchtest, ist Televizo eine empfehlenswerte Wahl.',
      ],
    ],
    [
      ['Funktioniert Televizo auf dem Fire TV Stick?', 'Ja, Televizo ist im Amazon App Store verfügbar und lässt sich direkt auf dem Fire TV Stick installieren. Die Oberfläche ist für TV-Fernbedienungen optimiert.'],
      ['Ist Televizo wirklich kostenlos?', 'Ja, Televizo ist kostenlos und ohne In-App-Käufe nutzbar. Du benötigst jedoch einen IPTV-Anbieter mit einer M3U-URL oder Xtream-Codes-Zugangsdaten.'],
    ],
    ['tivimate', 'ott-navigator', 'iptv-android-tv', 'iptv-fire-tv-stick']
  ),

  p(
    'duplex-play',
    'Duplex Play: IPTV-App einrichten (Stalker, M3U, Xtream Codes)',
    'Duplex Play unterstützt Stalker-Protokoll, Xtream Codes und M3U – ideal für Anbieter, die STBEmu-kompatible Portale verwenden.',
    'Duplex Play ist ein Android- und Fire-TV-IPTV-Player, der alle drei gängigen Verbindungsarten unterstützt: Stalker/MAC, Xtream Codes und M3U-Playlists.',
    [
      [
        'Duplex Play installieren',
        'Duplex Play ist im Google Play Store für Android-Geräte und Android TV erhältlich. Für den Fire TV Stick kann die App per Sideload (APK-Datei) installiert werden, da sie nicht direkt im Amazon App Store verfügbar ist.',
        'Für das Sideloading auf dem Fire TV Stick aktiviere in den Geräteeinstellungen die Option „Apps aus unbekannten Quellen". Lade dann die APK über einen Dateimanager herunter und installiere sie.',
      ],
      [
        'Stalker-Protokoll (MAC-Adresse) einrichten',
        'Wenn dein IPTV-Anbieter das Stalker-Middleware-Protokoll verwendet (ähnlich wie MAG-Boxen), wähle in Duplex Play die Option „Stalker Portal". Gib die Portal-URL ein; die App generiert eine virtuelle MAC-Adresse, die du bei deinem Anbieter registrieren musst.',
        'Diese Funktion macht Duplex Play zu einer guten Alternative zu STBEmu Pro, insbesondere wenn STBEmu beim Verbindungsaufbau Probleme mit deinem Anbieter hat.',
      ],
      [
        'Xtream Codes und M3U einrichten',
        'Für Xtream-Codes-Anbieter wähle „Xtream Codes" und gib Server-URL, Benutzername und Passwort ein. Die App lädt dann automatisch Sender, VOD und Serien.',
        'Für einfache M3U-Playlists wähle „M3U-Playlist" und gib die URL ein. Duplex Play zeigt die Kanäle in Gruppen an und bietet EPG-Unterstützung.',
      ],
      [
        'Oberfläche und Catch-up',
        'Die Oberfläche von Duplex Play ähnelt der eines STBEmu-Players und ist für TV-Fernbedienungen ausgelegt. VOD-Inhalte und Serien werden in separaten Bereichen dargestellt.',
        'Catch-up (zeitversetztes Fernsehen) wird unterstützt, sofern dein Anbieter diese Funktion für das jeweilige Verbindungsprotokoll bereitstellt.',
      ],
    ],
    [
      ['Was ist der Unterschied zwischen Duplex Play und STBEmu Pro?', 'Beide Apps unterstützen das Stalker-Protokoll für MAG-Box-Emulation. Duplex Play bietet zusätzlich nativen Xtream-Codes- und M3U-Support in einer App. Wenn STBEmu nicht mit deinem Anbieter verbindet, ist Duplex Play einen Versuch wert.'],
      ['Muss ich für Duplex Play bezahlen?', 'Duplex Play ist kostenlos als Basisversion verfügbar. Es gibt eine kostenpflichtige Premium-Version mit Zusatzfunktionen. Für den grundlegenden IPTV-Betrieb reicht die kostenlose Version aus.'],
    ],
    ['stbemu-pro', 'iptv-smarters-pro', 'iptv-m3u-playlist', 'iptv-android-tv']
  ),

  p(
    'net-iptv',
    'Net IPTV: App für Samsung und LG Smart-TV einrichten',
    'Net IPTV ist eine IPTV-App für Samsung (Tizen) und LG (webOS) Smart-TVs mit MAC-Adress-Aktivierung über das Web-Portal.',
    'Net IPTV ermöglicht es, M3U-Playlists auf Samsung- und LG-Smart-TVs abzuspielen – ähnlich wie Smart IPTV, mit Aktivierung über ein Web-Portal.',
    [
      [
        'Net IPTV auf dem Smart-TV installieren',
        'Net IPTV ist im Samsung App Store (Tizen) und im LG Content Store (webOS) verfügbar. Suche auf deinem Smart-TV im App Store nach „Net IPTV" und installiere die App kostenlos.',
        'Nach dem Start der App zeigt Net IPTV eine MAC-Adresse an. Diese MAC-Adresse ist der Schlüssel zur Einrichtung über das Web-Portal.',
      ],
      [
        'Playlist über das Web-Portal verknüpfen',
        'Öffne auf einem Computer oder Smartphone die Website von Net IPTV. Gib dort die MAC-Adresse ein, die die App auf deinem TV anzeigt. Dann kannst du deine M3U-Playlist-URL eingeben oder eine M3U-Datei hochladen.',
        'Nach dem Speichern im Web-Portal starte Net IPTV auf dem TV neu. Die App lädt jetzt die verknüpfte Playlist und zeigt alle Sender an.',
      ],
      [
        'EPG einrichten',
        'Im Web-Portal kannst du neben der M3U-URL auch eine XMLTV-URL für EPG-Daten (Programm­vorschau) eintragen. Viele IPTV-Anbieter stellen eine EPG-URL bereit, die du hier eintragen kannst.',
        'Die Programm­vorschau wird dann direkt in der Net-IPTV-App auf deinem Smart-TV angezeigt.',
      ],
      [
        'Net IPTV vs. Smart IPTV',
        'Net IPTV und Smart IPTV funktionieren auf Samsung und LG nach demselben Prinzip: MAC-Adresse aus der App ablesen, Playlist über das Web-Portal verknüpfen. Net IPTV ist eine Alternative, wenn Smart IPTV in deiner Region nicht verfügbar ist oder Probleme bereitet.',
        'Beide Apps sind kostenlos, können aber eine einmalige Aktivierungsgebühr für bestimmte Funktionen verlangen.',
      ],
    ],
    [
      ['Muss ich auf Net IPTV etwas bezahlen?', 'Net IPTV ist grundsätzlich kostenlos. Für bestimmte Zusatzfunktionen kann eine einmalige Aktivierungsgebühr anfallen. Die Grundfunktion (Playlist laden und ansehen) ist kostenlos.'],
      ['Net IPTV zeigt „MAC not registered" – was tun?', 'Diese Meldung erscheint, wenn die MAC-Adresse noch nicht im Web-Portal mit einer Playlist verknüpft wurde. Öffne das Net-IPTV-Web-Portal, gib die MAC-Adresse ein und trage deine M3U-URL ein.'],
    ],
    ['smart-iptv-app', 'iptv-samsung', 'iptv-lg', 'iptv-m3u-playlist']
  ),

  p(
    'flix-iptv',
    'Flix IPTV: App für Apple TV und iOS einrichten',
    'Flix IPTV ist ein IPTV-Player für Apple TV (tvOS) und iPhone/iPad (iOS) mit M3U- und Xtream-Codes-Unterstützung sowie EPG.',
    'Flix IPTV ist eine der wenigen vollwertigen IPTV-Apps für Apple TV und iPhone, die M3U-Playlists, Xtream Codes und EPG unterstützt.',
    [
      [
        'Flix IPTV installieren',
        'Flix IPTV ist im Apple App Store für iPhone und iPad sowie im tvOS App Store für Apple TV erhältlich. Die App ist kostenpflichtig; der genaue Preis kann sich ändern. Installiere die App getrennt für iOS und tvOS – beide Stores werden separat bedient.',
        'Nach dem Kauf und der Installation öffnest du Flix IPTV und tippst auf das Plus-Symbol, um deine Playlist hinzuzufügen.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Wähle „M3U-URL" und gib die von deinem Anbieter bereitgestellte Playlist-URL ein. Vergib einen Namen und speichere. Flix IPTV lädt die Kanalliste und zeigt sie in Gruppen an.',
        'Eine XMLTV-URL für EPG-Daten kannst du in den Playlist-Einstellungen eintragen. Damit wird in der App die Programm­vorschau für jeden Sender angezeigt.',
      ],
      [
        'Xtream Codes einrichten',
        'Falls dein Anbieter Xtream Codes verwendet, wähle beim Hinzufügen einer Playlist „Xtream Codes" und gib Server-URL, Benutzername und Passwort ein. Flix IPTV lädt dann automatisch Live-TV, VOD und Serien aus deinem Xtream-Konto.',
        'Catch-up wird ebenfalls unterstützt, wenn dein Anbieter diese Funktion aktiviert hat.',
      ],
      [
        'Nutzung auf Apple TV',
        'Auf dem Apple TV lässt sich Flix IPTV bequem mit der Siri Remote bedienen. Die Oberfläche ist für TV-Bildschirme optimiert. Wenn du dieselbe Apple-ID wie auf dem iPhone verwendest, musst du die App nicht erneut kaufen.',
        'Da der App Store von Apple IPTV-Apps streng reguliert, ist die Auswahl auf tvOS begrenzt. Flix IPTV ist neben GSE Smart IPTV und Infuse eine der verlässlichsten Optionen für Apple TV.',
      ],
    ],
    [
      ['Ist Flix IPTV für iPhone und Apple TV derselbe Kauf?', 'Nein, iOS- und tvOS-Apps werden im App Store getrennt verkauft. Du musst die App für jede Plattform separat kaufen, es sei denn, es handelt sich um eine Universal Purchase, die beide einschließt. Prüfe dies beim Kauf im App Store.'],
      ['Warum kann ich keine IPTV-Apps kostenlos im Apple App Store finden?', 'Apple prüft Apps streng vor der Aufnahme in den Store. Viele IPTV-Player sind deshalb kostenpflichtig oder werden mit eingeschränkten Funktionen angeboten. Flix IPTV, GSE Smart IPTV und iPlayTV sind etablierte Optionen.'],
    ],
    ['iptv-apple-tv-iphone', 'implayer', 'gse-iptv', 'sparkle-tv-iptv']
  ),

  p(
    'set-iptv',
    'Set IPTV: Samsung Smart-TV App einrichten (Tizen)',
    'Set IPTV ist eine IPTV-App für Samsung Smart-TVs (Tizen) mit MAC-Adress-Aktivierung über das Web-Portal. Einrichtung Schritt für Schritt.',
    'Set IPTV ist ausschließlich für Samsung-Smart-TVs mit Tizen-Betriebssystem verfügbar und wird über eine MAC-Adresse mit dem Web-Portal verknüpft.',
    [
      [
        'Set IPTV auf dem Samsung Smart-TV installieren',
        'Öffne auf deinem Samsung Smart-TV den Samsung App Store (auch: Smart Hub). Suche nach „Set IPTV" und installiere die App kostenlos. Set IPTV ist nur für Samsung-TVs mit Tizen-OS erhältlich – nicht für LG oder andere Hersteller.',
        'Starte die App nach der Installation. Set IPTV zeigt auf dem Bildschirm eine MAC-Adresse an – notiere sie.',
      ],
      [
        'Playlist über das Web-Portal einrichten',
        'Öffne auf einem Computer oder Smartphone die offizielle Set-IPTV-Website. Gib die MAC-Adresse ein, die die App auf deinem TV anzeigt. Trage dann deine M3U-Playlist-URL ein und speichere.',
        'Starte Set IPTV auf dem Samsung TV neu. Die App lädt jetzt die Kanalliste aus der verknüpften Playlist.',
      ],
      [
        'EPG einrichten',
        'Im Web-Portal kannst du zusätzlich zur M3U-URL eine XMLTV-URL für die Programm­vorschau (EPG) eintragen. Viele IPTV-Anbieter stellen eine solche EPG-URL bereit.',
        'Nach dem Neustart der App wird die Programm­vorschau für die jeweiligen Sender direkt im TV angezeigt.',
      ],
      [
        'Set IPTV vs. Smart IPTV und Bay IPTV',
        'Set IPTV, Smart IPTV und Bay IPTV funktionieren alle nach demselben Prinzip auf Samsung-TVs: MAC-Adresse ablesen, Playlist über Web-Portal verknüpfen. Sie sind gute Alternativen füreinander, falls eine der Apps im Samsung Store nicht verfügbar ist oder technische Probleme auftreten.',
        'Alle drei Apps unterstützen M3U-Playlists und EPG. Der Unterschied liegt vor allem im Design der Benutzeroberfläche.',
      ],
    ],
    [
      ['Warum zeigt Set IPTV „No Playlist" an?', 'Die Meldung erscheint, wenn noch keine Playlist mit der MAC-Adresse im Web-Portal verknüpft wurde. Rufe die Set-IPTV-Website auf, gib die MAC-Adresse ein und trage deine M3U-URL ein.'],
      ['Funktioniert Set IPTV auch auf LG-TVs?', 'Nein, Set IPTV ist ausschließlich für Samsung-TVs (Tizen-OS) verfügbar. Für LG (webOS) empfehlen sich Smart IPTV, Net IPTV oder HotPlayer.'],
    ],
    ['smart-iptv-app', 'iptv-samsung', 'bay-iptv-samsung', 'iptv-m3u-playlist']
  ),

  p(
    'bay-iptv-samsung',
    'Bay IPTV: Samsung Smart-TV App für Tizen einrichten',
    'Bay IPTV ist eine weitere Samsung-Tizen-IPTV-App mit MAC-Adress-Aktivierung – ideal als Alternative zu Set IPTV oder Smart IPTV.',
    'Bay IPTV funktioniert auf Samsung Smart-TVs (Tizen) und wird wie Set IPTV und Smart IPTV über eine MAC-Adresse mit dem Web-Portal verknüpft.',
    [
      [
        'Bay IPTV auf Samsung Smart-TV installieren',
        'Öffne den Samsung App Store auf deinem Smart-TV und suche nach „Bay IPTV". Installiere die App kostenlos. Bay IPTV ist nur auf Samsung-TVs mit Tizen-Betriebssystem verfügbar.',
        'Starte die App nach der Installation. Bay IPTV zeigt eine MAC-Adresse an – notiere diese Adresse für die Einrichtung über das Web-Portal.',
      ],
      [
        'Playlist verknüpfen',
        'Rufe die Bay-IPTV-Website auf einem Computer oder Smartphone auf. Gib die MAC-Adresse deines TVs ein und trage deine M3U-Playlist-URL ein. Klicke auf Speichern.',
        'Starte Bay IPTV auf dem Samsung TV neu. Die App lädt nun die Kanalliste aus deiner Playlist. Der Vorgang ist identisch mit Set IPTV und Smart IPTV.',
      ],
      [
        'EPG (Programm­vorschau) einrichten',
        'Im Web-Portal von Bay IPTV gibt es ein Feld für eine XMLTV-URL. Trage dort die EPG-URL deines Anbieters ein, damit die Programm­vorschau im TV angezeigt wird.',
        'EPG-Daten werden in der Regel stündlich oder täglich aktualisiert.',
      ],
      [
        'Wann Bay IPTV statt Smart IPTV oder Set IPTV?',
        'Alle drei Apps – Smart IPTV, Set IPTV und Bay IPTV – funktionieren nach demselben Prinzip auf Samsung-TVs. Bay IPTV ist sinnvoll, wenn Smart IPTV oder Set IPTV in deiner Region im Samsung Store nicht verfügbar sind oder wenn du mit einer der anderen Apps technische Probleme hast.',
        'Probiere ruhig alle drei aus: Da alle kostenlos sind, entstehen keine zusätzlichen Kosten beim Testen.',
      ],
    ],
    [
      ['Was ist der Unterschied zwischen Bay IPTV und Smart IPTV?', 'Beide Apps funktionieren auf Samsung-TVs nach demselben Prinzip (MAC-Adresse, Web-Portal, M3U-Playlist). Der Unterschied liegt im Design und in kleinen Funktionsdetails. Bay IPTV ist eine sinnvolle Alternative, falls Smart IPTV nicht verfügbar ist.'],
      ['Ist Bay IPTV kostenlos?', 'Ja, Bay IPTV ist kostenlos im Samsung App Store erhältlich. Für bestimmte erweiterte Funktionen kann eine optionale Zahlung anfallen.'],
    ],
    ['smart-iptv-app', 'set-iptv', 'iptv-samsung', 'net-iptv']
  ),

  p(
    'hotplayer-iptv',
    'HotPlayer: IPTV-App für LG Smart-TV (webOS) einrichten',
    'HotPlayer ist eine LG-webOS-IPTV-App im LG Content Store – Einrichtung über MAC-Adresse und Web-Portal, ähnlich wie Smart IPTV.',
    'HotPlayer ist eine IPTV-App für LG Smart-TVs mit webOS-Betriebssystem und wird wie Smart IPTV über eine MAC-Adresse mit einer M3U-Playlist verknüpft.',
    [
      [
        'HotPlayer auf LG Smart-TV installieren',
        'Öffne auf deinem LG Smart-TV den LG Content Store. Suche nach „HotPlayer" und installiere die App kostenlos. HotPlayer ist für LG-TVs mit webOS konzipiert.',
        'Starte die App nach der Installation. Auf dem Bildschirm wird eine MAC-Adresse angezeigt. Notiere diese Adresse.',
      ],
      [
        'Playlist über das Web-Portal verknüpfen',
        'Rufe die HotPlayer-Website auf einem Computer oder Smartphone auf. Gib die MAC-Adresse deines LG-TVs ein und trage deine M3U-Playlist-URL ein. Speichere die Einstellungen.',
        'Starte HotPlayer auf dem LG TV neu. Die App lädt nun die Kanalliste aus deiner Playlist.',
      ],
      [
        'EPG einrichten',
        'Im Web-Portal kannst du zusätzlich eine XMLTV-URL für die Programm­vorschau (EPG) eintragen. Die Programm­vorschau wird nach dem Neustart der App in deinem LG-TV angezeigt.',
        'Viele IPTV-Anbieter stellen eine EPG-URL direkt zur Verfügung. Du findest sie in der Regel in deinem Kundenkonto beim Anbieter.',
      ],
      [
        'HotPlayer als Alternative zu Smart IPTV auf LG',
        'Smart IPTV ist die bekannteste IPTV-App für LG-TVs, aber nicht immer in allen Regionen im LG Content Store verfügbar. HotPlayer funktioniert nach demselben Prinzip und ist eine sinnvolle Alternative.',
        'Falls weder Smart IPTV noch HotPlayer in deinem Store auftauchen, prüfe, ob der Store auf deinem TV auf eine andere Region umgestellt werden kann.',
      ],
    ],
    [
      ['Warum ist HotPlayer nicht im LG Content Store zu finden?', 'Die Verfügbarkeit von Apps im LG Content Store kann je nach Region variieren. Versuche, die Store-Region deines LG-TVs in den Einstellungen zu ändern, oder suche nach alternativen Apps wie Net IPTV oder Smart IPTV.'],
      ['Funktioniert HotPlayer auch auf Samsung oder anderen Smart-TVs?', 'Nein, HotPlayer ist für LG Smart-TVs (webOS) konzipiert. Für Samsung (Tizen) empfehlen sich Smart IPTV, Set IPTV oder Bay IPTV.'],
    ],
    ['smart-iptv-app', 'iptv-lg', 'net-iptv', 'iptv-m3u-playlist']
  ),

  p(
    'purple-player-iptv',
    'Purple Player: IPTV für Android und Smart-TV einrichten',
    'Purple Player nutzt ein "Purple Code"-Aktivierungssystem für IPTV auf Android, iOS und Smart-TVs – so richtest du ihn mit deinem Anbieter ein.',
    'Purple Player ist ein IPTV-Player mit eigenem Code-basierten Aktivierungssystem, der auf Android, iOS und einigen Smart-TVs verfügbar ist.',
    [
      [
        'Purple Player installieren',
        'Purple Player ist im Google Play Store für Android und im Apple App Store für iOS erhältlich. Zudem gibt es Versionen für einige Smart-TV-Plattformen. Suche in deinem App Store nach „Purple Player".',
        'Starte die App nach der Installation. Purple Player zeigt einen Code oder eine Geräte-ID an, die du für die Aktivierung benötigst.',
      ],
      [
        'Einrichtung über das Purple-Player-Portal',
        'Purple Player nutzt ein eigenes Aktivierungssystem: Rufe die Purple-Player-Website auf und gib den angezeigten Code ein. Dort trägst du die Zugangsdaten deines IPTV-Anbieters ein – entweder als M3U-URL oder als Xtream-Codes-Zugangsdaten.',
        'Nach der Verknüpfung starte die App neu. Sie lädt die Kanalliste und zeigt Sender, VOD und Serien an.',
      ],
      [
        'Xtream Codes und MAG-Portal',
        'Purple Player unterstützt Xtream Codes sowie das MAC-Adress-basierte Portal-System (ähnlich wie Stalker). Über das Web-Portal kannst du zwischen diesen Verbindungsarten wählen.',
        'EPG-Daten werden automatisch aus dem Xtream-Konto geladen, sofern dein Anbieter EPG unterstützt.',
      ],
      [
        'Oberfläche und Nutzung',
        'Die Oberfläche von Purple Player ist für die Nutzung mit TV-Fernbedienungen ausgelegt. Sender werden in Gruppen angezeigt, Favoriten können gespeichert werden.',
        'VOD-Inhalte und Serien (wenn vom Anbieter unterstützt) werden in separaten Bereichen dargestellt.',
      ],
    ],
    [
      ['Was ist der „Purple Code"?', 'Der Purple Code ist eine gerätespezifische ID, die Purple Player anzeigt. Du gibst diesen Code im Purple-Player-Web-Portal ein und verknüpfst ihn dort mit deinen IPTV-Zugangsdaten. Es ist ein alternatives Aktivierungssystem statt einer direkten URL-Eingabe in der App.'],
      ['Funktioniert Purple Player auf dem Fire TV Stick?', 'Purple Player kann auf dem Fire TV Stick per Sideload installiert werden. Eine direkte Verfügbarkeit im Amazon App Store ist nicht garantiert.'],
    ],
    ['stbemu-pro', 'iptv-smarters-pro', 'iptv-android-tv', 'iptv-m3u-playlist']
  ),

  p(
    'lazy-iptv-deluxe',
    'Lazy IPTV Deluxe: Android IPTV-Player einrichten',
    'Lazy IPTV Deluxe ist ein einfacher, kostenloser M3U-Player für Android ohne Xtream Codes – ideal für unkompliziertes IPTV-Streaming.',
    'Lazy IPTV Deluxe ist ein schlanker, kostenloser IPTV-Player für Android, der M3U-Playlists unterstützt und ohne komplexe Kontoeinrichtung auskommt.',
    [
      [
        'Lazy IPTV Deluxe installieren',
        'Lazy IPTV Deluxe ist im Google Play Store kostenlos erhältlich. Suche nach „Lazy IPTV Deluxe" und installiere die App. Sie funktioniert auf Android-Smartphones, -Tablets und Android-TV-Geräten.',
        'Eine iOS-Version gibt es nicht. Für iPhone und iPad empfehlen sich GSE Smart IPTV oder Sparkle TV.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Starte die App und tippe auf das Menü oder das Plus-Symbol, um eine Playlist hinzuzufügen. Wähle „URL hinzufügen" und gib die M3U-URL deines Anbieters ein. Du kannst auch eine M3U-Datei direkt aus dem Gerätespeicher importieren.',
        'Lazy IPTV Deluxe unterstützt ausschließlich das M3U-Format – es gibt keine Xtream-Codes-Anmeldung oder Stalker-Portal-Option. Wenn dein Anbieter nur Xtream Codes anbietet, frage nach einer M3U-URL als Alternative.',
      ],
      [
        'EPG einrichten',
        'Für EPG-Daten (Programm­vorschau) kannst du in den App-Einstellungen eine XMLTV-URL eintragen. Viele M3U-Playlists enthalten bereits einen Verweis auf EPG-Daten, der automatisch erkannt wird.',
        'Die Programm­vorschau lässt sich in der App aufrufen, sobald EPG-Daten geladen wurden.',
      ],
      [
        'Für wen ist Lazy IPTV Deluxe geeignet?',
        'Lazy IPTV Deluxe eignet sich besonders für Nutzer, die eine einfache M3U-Playlist ohne komplexe Einrichtung abspielen möchten. Die App ist schlank, schnell und kostenlos.',
        'Wer erweiterte Funktionen wie EPG-Kalender, Catch-up oder eine modern gestaltete Oberfläche sucht, ist mit TiviMate, OTT Navigator oder Televizo besser bedient.',
      ],
    ],
    [
      ['Unterstützt Lazy IPTV Deluxe Xtream Codes?', 'Nein, Lazy IPTV Deluxe unterstützt nur M3U-Playlists (URL oder Datei). Wenn dein Anbieter Xtream Codes verwendet, frage nach einer M3U-URL oder nutze einen Player wie IPTV Smarters Pro oder OTT Navigator.'],
      ['Ist Lazy IPTV Deluxe wirklich kostenlos?', 'Ja, Lazy IPTV Deluxe ist kostenlos ohne In-App-Käufe. Du benötigst einen IPTV-Anbieter mit M3U-Playlist.'],
    ],
    ['iptv-m3u-playlist', 'iptv-android-tv', 'ott-navigator', 'iptv-player']
  ),

  p(
    'sparkle-tv-iptv',
    'Sparkle TV: IPTV-Player für iPhone, iPad und Apple TV einrichten',
    'Sparkle TV ist ein IPTV-Player für iOS und tvOS mit M3U- und Xtream-Codes-Unterstützung – eine saubere Alternative zu GSE IPTV auf Apple-Geräten.',
    'Sparkle TV ist ein übersichtlicher IPTV-Player für iPhone, iPad und Apple TV, der M3U-Playlists sowie Xtream Codes unterstützt.',
    [
      [
        'Sparkle TV installieren',
        'Sparkle TV ist im Apple App Store für iOS (iPhone, iPad) und im tvOS App Store für Apple TV erhältlich. Die App ist kostenpflichtig. Kaufe sie jeweils für die gewünschte Plattform – iOS und tvOS werden im App Store separat verkauft.',
        'Starte die App nach dem Kauf. Du wirst aufgefordert, eine Playlist oder ein IPTV-Konto hinzuzufügen.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Tippe auf „Add Playlist" und wähle „M3U URL". Gib die von deinem Anbieter bereitgestellte M3U-Adresse ein und vergib einen Namen. Sparkle TV lädt dann alle Sender und gruppiert sie.',
        'Für EPG (Programm­vorschau) kannst du in den Playlist-Einstellungen eine XMLTV-URL eintragen.',
      ],
      [
        'Xtream Codes einrichten',
        'Wenn dein Anbieter Xtream Codes verwendet, wähle „Xtream Codes" beim Hinzufügen einer Playlist. Trage Server-URL, Benutzername und Passwort ein. Sparkle TV lädt Live-TV, VOD und Serien aus deinem Xtream-Konto.',
        'Catch-up wird unterstützt, sofern dein Anbieter diese Funktion aktiviert hat.',
      ],
      [
        'Nutzung auf Apple TV',
        'Auf dem Apple TV lässt sich Sparkle TV mit der Siri Remote steuern. Die Oberfläche ist für TV-Bildschirme optimiert und zeigt Kanalgruppen, Sender und EPG übersichtlich an.',
        'Sparkle TV ist eine saubere Alternative zu GSE Smart IPTV oder Flix IPTV auf Apple-Plattformen – alle drei erfüllen ähnliche Funktionen, unterscheiden sich aber im Design.',
      ],
    ],
    [
      ['Ist Sparkle TV für iPhone und Apple TV derselbe Kauf?', 'Nein, iOS- und tvOS-Apps werden im Apple App Store separat verkauft. Es sei denn, es handelt sich um eine Universal Purchase. Prüfe vor dem Kauf, welche Plattformen die App abdeckt.'],
      ['Was ist der Unterschied zwischen Sparkle TV und GSE Smart IPTV?', 'Beide unterstützen M3U und Xtream Codes auf Apple-Plattformen. Sparkle TV hat eine modernere Oberfläche, GSE Smart IPTV ist seit Längerem auf dem Markt. Probiere beide aus, da persönliche Vorlieben entscheiden.'],
    ],
    ['gse-iptv', 'flix-iptv', 'implayer', 'iptv-apple-tv-iphone']
  ),

  p(
    'iptv-pro',
    'IPTV Pro (Alexander Sofronov): Android-Player einrichten',
    'IPTV Pro von Alexander Sofronov ist einer der ältesten M3U-Player für Android – kostenlos, zuverlässig und ohne Xtream-Codes-Login.',
    'IPTV Pro von Alexander Sofronov ist ein bewährter, kostenloser Android-IPTV-Player für M3U-Playlists mit EPG-Unterstützung.',
    [
      [
        'IPTV Pro installieren',
        'IPTV Pro ist im Google Play Store kostenlos erhältlich. Suche nach „IPTV Pro" von Alexander Sofronov und installiere die App. Sie funktioniert auf Android-Smartphones, -Tablets und Android-TV-Geräten.',
        'IPTV Pro war eine der ersten IPTV-Apps für Android und wird noch heute aktiv genutzt, obwohl modernere Alternativen wie TiviMate mehr Funktionen bieten.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Starte die App und tippe auf das Plus-Symbol oder gehe zu „Playlist hinzufügen". Wähle „URL" und gib die M3U-URL deines Anbieters ein. Alternativ kannst du eine M3U-Datei aus dem Gerätespeicher importieren.',
        'IPTV Pro unterstützt ausschließlich M3U-Playlists – es gibt keine Xtream-Codes-Anmeldung. Wenn dein Anbieter Xtream Codes nutzt, frage nach einer M3U-URL.',
      ],
      [
        'EPG einrichten',
        'In den Einstellungen der Playlist kannst du eine XMLTV-URL für EPG (Programm­vorschau) eintragen. IPTV Pro lädt dann die Programm­daten und zeigt sie in der App an.',
        'EPG-Daten werden in regelmäßigen Abständen aktualisiert. Bei Problemen mit veralteten EPG-Daten kann ein manuelles Neuladen in den Einstellungen helfen.',
      ],
      [
        'IPTV Pro im Vergleich zu neueren Apps',
        'IPTV Pro ist eine bewährte, stabile Wahl für einfaches M3U-IPTV. Die Oberfläche ist funktional, aber schlicht im Vergleich zu TiviMate oder OTT Navigator.',
        'Der Entwickler Alexander Sofronov hat auch Lazy IPTV entwickelt, das eine noch schlankere Alternative darstellt. Für Nutzer, die eine einfache und zuverlässige M3U-Wiedergabe suchen, ist IPTV Pro eine solide Wahl.',
      ],
    ],
    [
      ['Unterstützt IPTV Pro Xtream Codes?', 'Nein, IPTV Pro unterstützt nur M3U-Playlists. Für Xtream-Codes-Verbindungen empfehlen sich IPTV Smarters Pro, TiviMate oder OTT Navigator.'],
      ['Was ist der Unterschied zwischen IPTV Pro und Lazy IPTV Deluxe?', 'Beide Apps sind vom selben Entwickler und unterstützen nur M3U. Der Unterschied liegt im Interface: IPTV Pro bietet etwas mehr Einstellungsmöglichkeiten, Lazy IPTV Deluxe ist noch schlanker. Beide sind kostenlos.'],
    ],
    ['lazy-iptv-deluxe', 'iptv-m3u-playlist', 'iptv-android-tv', 'ott-navigator']
  ),

  p(
    'prog-tv',
    'ProgTV: IPTV-Player für Android einrichten',
    'ProgTV ist ein Android-IPTV-Player mit M3U-Unterstützung, Kanalgruppen und EPG – kostenlose Basisversion mit optionalem Upgrade.',
    'ProgTV ist ein Android-IPTV-Player mit bewährter M3U-Unterstützung, Kanalgruppen und EPG-Anzeige für Smartphones, Tablets und Android TV.',
    [
      [
        'ProgTV installieren',
        'ProgTV ist im Google Play Store für Android erhältlich. Es gibt eine kostenlose Version mit Werbung und eine kostenpflichtige Werbefreiversion. Suche nach „ProgTV" und installiere die gewünschte Version.',
        'ProgTV läuft auf Android-Smartphones, Tablets und Android-TV-Geräten.',
      ],
      [
        'Playlist hinzufügen',
        'Starte ProgTV und gehe in das Menü. Tippe auf „Playliste hinzufügen" und wähle „Internet (URL)". Gib die M3U-URL deines Anbieters ein und vergib einen Namen.',
        'ProgTV lädt die Kanalliste und zeigt Sender in Gruppen an. Favoriten können gespeichert werden.',
      ],
      [
        'EPG einrichten',
        'Für EPG (Programm­vorschau) gehe in die Einstellungen und trage eine XMLTV-URL ein. ProgTV lädt dann die Programm­daten und zeigt sie bei jedem Sender an.',
        'Bei großen EPG-Dateien kann das Laden etwas Zeit in Anspruch nehmen. ProgTV speichert EPG-Daten lokal zwischen, damit sie nicht bei jedem Start neu heruntergeladen werden müssen.',
      ],
      [
        'ProgTV im Vergleich zu TiviMate und OTT Navigator',
        'ProgTV ist funktional und zuverlässig, hat aber ein etwas älteres Interface im Vergleich zu neueren Apps wie TiviMate oder OTT Navigator. TiviMate bietet für bestimmte Funktionen eine kostenpflichtige Premium-Version, ist dafür aber moderner gestaltet.',
        'ProgTV ist eine solide Wahl, wenn du eine stabile App mit M3U-Unterstützung und EPG suchst, die auch mit älteren Android-Geräten gut funktioniert.',
      ],
    ],
    [
      ['Unterstützt ProgTV Xtream Codes?', 'ProgTV unterstützt primär M3U-Playlists. Für vollständige Xtream-Codes-Unterstützung empfehlen sich TiviMate, OTT Navigator oder IPTV Smarters Pro.'],
      ['Was ist der Unterschied zwischen der kostenlosen und kostenpflichtigen Version?', 'Die kostenlose Version enthält Werbung. Die kostenpflichtige Version (ProgTV Pro) entfernt die Werbung. Die grundlegenden Funktionen sind in beiden Versionen identisch.'],
    ],
    ['tivimate', 'ott-navigator', 'iptv-m3u-playlist', 'iptv-android-tv']
  ),

  p(
    'ottplayer',
    'OttPlayer: Web-Portal und IPTV-App für alle Geräte einrichten',
    'OttPlayer verwaltet IPTV-Playlists zentral über ein Web-Portal – so nutzt du dieselbe Playlist auf Android, iOS und Smart-TVs gleichzeitig.',
    'OttPlayer ist eine plattformübergreifende IPTV-Lösung, bei der Playlists über ein zentrales Web-Portal verwaltet und mit beliebig vielen Geräten verknüpft werden.',
    [
      [
        'OttPlayer-Konto erstellen',
        'Rufe die OttPlayer-Website auf und registriere dich kostenlos mit einer E-Mail-Adresse. Das Web-Portal ist der zentrale Ort, an dem du deine M3U-Playlists verwaltest und mit deinen Geräten verknüpfst.',
        'OttPlayer-Apps sind für Android und iOS sowie für einige Smart-TV-Plattformen verfügbar. Installiere die App auf deinem Gerät und melde dich mit deinem Konto an.',
      ],
      [
        'Playlist im Web-Portal hinzufügen',
        'Melde dich im OttPlayer-Web-Portal an. Klicke auf „Playlist hinzufügen" und trage die M3U-URL deines Anbieters ein. Du kannst mehrere Playlists für verschiedene Anbieter speichern.',
        'Alle Geräte, die mit deinem OttPlayer-Konto verknüpft sind, haben automatisch Zugriff auf diese Playlists. Du musst die URL also nur einmal eingeben.',
      ],
      [
        'Gerät mit dem Konto verbinden',
        'Öffne die OttPlayer-App auf deinem Gerät (Smartphone, Tablet, Smart-TV) und melde dich mit deinen Kontodaten an. Die im Web-Portal gespeicherten Playlists werden automatisch geladen.',
        'Dieser zentrale Ansatz ist besonders praktisch, wenn du IPTV auf mehreren Geräten nutzt: eine Änderung im Portal gilt sofort für alle verknüpften Geräte.',
      ],
      [
        'Einschränkungen von OttPlayer',
        'OttPlayer unterstützt nur M3U-Playlists, keine direkten Xtream-Codes-Verbindungen. Wenn dein Anbieter Xtream Codes verwendet, frage nach einer M3U-URL.',
        'Die Apps sind funktional, aber weniger feature-reich als spezialisierte Player wie TiviMate. EPG-Unterstützung ist vorhanden, aber die Möglichkeiten sind im Vergleich zu dedizierten Playern eingeschränkt.',
      ],
    ],
    [
      ['Was ist der Vorteil des Web-Portals gegenüber direkter URL-Eingabe in der App?', 'Bei OttPlayer gibst du die M3U-URL nur einmal im Web-Portal ein. Alle verknüpften Geräte synchronisieren sich automatisch. Das ist praktisch, wenn du viele Geräte nutzt oder die Playlist-URL ändert – du musst nur das Portal aktualisieren.'],
      ['Unterstützt OttPlayer Xtream Codes?', 'OttPlayer unterstützt nur M3U-Playlists. Für Xtream Codes nutze einen Player wie IPTV Smarters Pro, TiviMate oder OTT Navigator.'],
    ],
    ['iptv-m3u-playlist', 'net-iptv', 'smart-iptv-app', 'iptv-player']
  ),

  p(
    'smart-stb',
    'Smart STB: Stalker-Portal-Emulator für Android einrichten',
    'Smart STB emuliert eine MAG-Box auf Android und verbindet sich über das Stalker-Protokoll mit IPTV-Portalen – ähnlich wie STBEmu Pro.',
    'Smart STB ist eine Android-App, die eine MAG-STB über das Stalker-Middleware-Protokoll emuliert und sich mit IPTV-Portalen verbindet.',
    [
      [
        'Smart STB installieren',
        'Smart STB ist im Google Play Store für Android erhältlich. Suche nach „Smart STB" und installiere die App. Sie funktioniert auf Android-Smartphones, -Tablets und Android-TV-Geräten.',
        'Smart STB ist eine Alternative zu STBEmu Pro für Nutzer, deren IPTV-Anbieter das Stalker-Middleware-Protokoll (MAG-Box-kompatibel) verwendet.',
      ],
      [
        'Portal-URL einrichten',
        'Starte Smart STB und gehe zu den Einstellungen. Trage die Portal-URL deines IPTV-Anbieters ein. Die App generiert automatisch eine virtuelle MAC-Adresse.',
        'Diese virtuelle MAC-Adresse musst du bei deinem IPTV-Anbieter registrieren lassen, damit der Server die Verbindung autorisiert. Manche Anbieter erlauben die MAC-Registrierung im Kundenkonto, andere benötigen einen manuellen Support-Kontakt.',
      ],
      [
        'Oberfläche und Nutzung',
        'Nach erfolgreicher Verbindung lädt Smart STB das Portal-Interface deines Anbieters. Die Oberfläche ähnelt einer echten MAG-Box und zeigt Sender, EPG und VOD so an, wie es das Portal des Anbieters vorgibt.',
        'Die Bedienung mit Fernbedienung (auf Android TV) ist direkt möglich. Auf Smartphones und Tablets nutzt du die Touch-Steuerung.',
      ],
      [
        'Smart STB vs. STBEmu Pro',
        'Sowohl Smart STB als auch STBEmu Pro emulieren das Stalker-Protokoll für MAG-Box-kompatible IPTV-Portale. Sie unterscheiden sich in der Implementierung – wenn einer der beiden Player nicht mit deinem Anbieter verbindet, ist der andere einen Versuch wert.',
        'Duplex Play ist eine dritte Alternative, die neben Stalker auch Xtream Codes und M3U in einer App vereint.',
      ],
    ],
    [
      ['Was ist der Unterschied zwischen Smart STB und STBEmu Pro?', 'Beide Apps emulieren eine MAG-Box über das Stalker-Protokoll. Sie unterscheiden sich in technischen Details der Implementierung. Wenn STBEmu Pro nicht mit deinem Anbieter verbindet, ist Smart STB einen Versuch wert – und umgekehrt.'],
      ['Muss ich die MAC-Adresse bei meinem Anbieter registrieren?', 'Ja, für das Stalker-Protokoll muss die von Smart STB generierte virtuelle MAC-Adresse bei deinem Anbieter registriert sein. Ohne Registrierung verweigert das Portal die Verbindung.'],
    ],
    ['stbemu-pro', 'duplex-play', 'mag-iptv-portal', 'iptv-android-tv']
  ),

  p(
    'iptvx',
    'IPTVX: IPTV-Player für macOS und Apple TV einrichten',
    'IPTVX ist ein nativer IPTV-Player für macOS und Apple TV mit M3U- und Xtream-Codes-Unterstützung – eine komfortablere Alternative zu VLC auf dem Mac.',
    'IPTVX ist ein native SwiftUI-IPTV-Player exklusiv für macOS und Apple TV, der M3U-Playlists sowie Xtream Codes mit EPG-Unterstützung bietet.',
    [
      [
        'IPTVX installieren',
        'IPTVX ist im Mac App Store (macOS) und im tvOS App Store (Apple TV) als kostenpflichtige App erhältlich. iOS (iPhone/iPad) wird nicht unterstützt – für mobile Apple-Geräte empfehlen sich GSE Smart IPTV oder Flix IPTV.',
        'Kaufe IPTVX im jeweiligen Store für deine Plattform. Starte die App nach der Installation.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Tippe oder klicke in IPTVX auf „Playlist hinzufügen" und wähle „M3U URL". Gib die M3U-Adresse deines Anbieters ein. IPTVX lädt die Kanalliste und zeigt Sender in Gruppen an.',
        'Für EPG kannst du in den Playlist-Einstellungen eine XMLTV-URL eintragen. Die Programm­vorschau wird dann in der App angezeigt.',
      ],
      [
        'Xtream Codes einrichten',
        'Wenn dein Anbieter Xtream Codes verwendet, wähle beim Hinzufügen einer Playlist die Option „Xtream Codes" und trage Server-URL, Benutzername und Passwort ein. IPTVX lädt dann Live-TV, VOD und Serien aus deinem Xtream-Konto.',
      ],
      [
        'IPTVX auf dem Mac vs. VLC',
        'VLC kann zwar M3U-URLs öffnen, bietet aber keine Kanalverwaltung mit Gruppen, Favoriten oder EPG. IPTVX ist speziell für IPTV entwickelt und bietet all das in einer nativen macOS-Oberfläche.',
        'Für Mac-Nutzer, die regelmäßig IPTV nutzen, ist IPTVX deshalb deutlich komfortabler als VLC. IPTVX nutzt die nativen macOS-APIs und ist für Apple Silicon (M-Chip-Macs) optimiert.',
      ],
    ],
    [
      ['Ist IPTVX auch für iPhone verfügbar?', 'Nein, IPTVX ist ausschließlich für macOS und Apple TV verfügbar. Für iPhone und iPad empfehlen sich GSE Smart IPTV, Flix IPTV oder Sparkle TV.'],
      ['Muss ich IPTVX für Mac und Apple TV separat kaufen?', 'Ja, Mac App Store und tvOS App Store sind getrennte Stores. Prüfe beim Kauf, ob eine Universal Purchase angeboten wird, die beide Plattformen abdeckt.'],
    ],
    ['iptv-pc-vlc', 'iptv-apple-tv-iphone', 'iplaytv', 'gse-iptv']
  ),

  p(
    'iplaytv',
    'iPlayTV: IPTV-Player für macOS und iPhone einrichten',
    'iPlayTV ist ein nativer IPTV-Player für macOS und iOS mit M3U-Playlists und EPG-Unterstützung – ideal für Apple-Nutzer auf Mac und iPhone.',
    'iPlayTV ist eine native IPTV-App für macOS und iOS, die M3U-Playlists und EPG unterstützt und sich besonders für Apple-Nutzer eignet, die IPTV auf Mac und iPhone nutzen möchten.',
    [
      [
        'iPlayTV installieren',
        'iPlayTV ist im Mac App Store (macOS) und im Apple App Store (iOS/iPadOS) als kostenpflichtige App erhältlich. Kaufe die App für die gewünschte Plattform – Mac und iPhone/iPad werden in separaten Stores verkauft.',
        'Starte iPlayTV nach der Installation. Du wirst aufgefordert, deine erste Playlist hinzuzufügen.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Tippe oder klicke auf „Playlist hinzufügen" und wähle „M3U URL". Gib die M3U-Adresse deines IPTV-Anbieters ein. iPlayTV lädt alle Sender und zeigt sie in Gruppen an.',
        'Für EPG (Programm­vorschau) kannst du in den Playlist-Einstellungen eine XMLTV-URL eintragen. Die Programm­vorschau wird dann direkt in der App angezeigt.',
      ],
      [
        'iPlayTV auf dem Mac vs. IPTVX',
        'Sowohl iPlayTV als auch IPTVX sind native macOS-IPTV-Apps. iPlayTV ist auch für iOS verfügbar, was es zur besseren Wahl macht, wenn du dieselbe App auf Mac und iPhone nutzen möchtest. IPTVX unterstützt stattdessen Apple TV.',
        'Beide Apps sind deutlich komfortabler als VLC für regelmäßiges IPTV, da sie Kanalgruppen, Favoriten und EPG direkt in einer für macOS optimierten Oberfläche anbieten.',
      ],
      [
        'Häufige Fragen zur Einrichtung',
        'Wenn die Playlist nicht lädt, prüfe zunächst, ob die M3U-URL korrekt ist. Manche Anbieter stellen eine URL bereit, die eine begrenzte Gültigkeit hat und nach einiger Zeit neu generiert werden muss.',
        'Bei ruckelnden Streams kann eine langsamere Internetverbindung die Ursache sein. IPTV-Streams in HD benötigen eine stabile Leitung mit ausreichend Bandbreite.',
      ],
    ],
    [
      ['Ist iPlayTV auch für Apple TV verfügbar?', 'Nein, iPlayTV unterstützt macOS und iOS/iPadOS, aber kein tvOS (Apple TV). Für Apple TV empfehlen sich IPTVX, Flix IPTV oder Sparkle TV.'],
      ['Was ist der Unterschied zwischen iPlayTV und IPTVX?', 'iPlayTV ist für macOS und iOS verfügbar, IPTVX für macOS und Apple TV. Wenn du IPTV auf iPhone und Mac nutzen möchtest, ist iPlayTV die bessere Wahl. Für Mac und Apple TV wähle IPTVX.'],
    ],
    ['iptvx', 'flix-iptv', 'sparkle-tv-iptv', 'vlc-player-iptv']
  ),

  p(
    'uhf-iptv',
    'UHF IPTV: Leichtgewichtiger Android-Player einrichten',
    'UHF IPTV ist ein schlanker Android-IPTV-Player mit M3U- und Xtream-Codes-Unterstützung – einfach zu bedienen ohne überflüssige Funktionen.',
    'UHF IPTV ist ein leichtgewichtiger Android-IPTV-Player, der M3U-Playlists und Xtream Codes unterstützt und sich durch eine einfache Bedienung auszeichnet.',
    [
      [
        'UHF IPTV installieren',
        'UHF IPTV ist im Google Play Store für Android kostenlos erhältlich. Suche nach „UHF IPTV" und installiere die App auf deinem Smartphone, Tablet oder Android-TV-Gerät.',
        'Starte die App nach der Installation und tippe auf „Playlist hinzufügen", um deine erste Verbindung einzurichten.',
      ],
      [
        'M3U-URL oder Xtream Codes eingeben',
        'Wähle beim Hinzufügen einer Playlist zwischen „M3U-URL" für eine direkte Playlist-Adresse oder „Xtream Codes" für Server-URL, Benutzername und Passwort. Gib die Daten deines Anbieters ein und bestätige.',
        'UHF IPTV lädt die Kanalliste und zeigt Sender in Gruppen an. EPG-Daten werden automatisch aus der Playlist oder Xtream-Verbindung geladen, sofern dein Anbieter EPG bereitstellt.',
      ],
      [
        'Für wen eignet sich UHF IPTV?',
        'UHF IPTV eignet sich besonders für Nutzer, die einen einfachen und unkomplizierten IPTV-Player ohne umfangreiche Einstellungen suchen. Die App ist schlank und benötigt wenig Speicherplatz.',
        'Wer erweiterte Funktionen wie Catch-up, umfangreiche EPG-Kalender oder eine sehr anpassbare Oberfläche sucht, ist mit TiviMate oder OTT Navigator besser bedient.',
      ],
      [
        'Vergleich mit anderen Android-Playern',
        'Im Vergleich zu TiviMate oder OTT Navigator ist UHF IPTV schlanker und hat weniger Einstellungsmöglichkeiten. Das kann ein Vorteil sein, wenn du eine einfache, schnell startende App bevorzugst.',
        'Für Einsteiger, die IPTV auf Android ausprobieren möchten, ist UHF IPTV ein guter Startpunkt neben Televizo oder OTT Navigator.',
      ],
    ],
    [
      ['Ist UHF IPTV kostenlos?', 'Ja, UHF IPTV ist kostenlos im Google Play Store erhältlich. Du benötigst einen eigenen IPTV-Anbieter mit M3U-URL oder Xtream-Codes-Zugangsdaten.'],
      ['Funktioniert UHF IPTV auf Android TV?', 'UHF IPTV kann auf Android-TV-Geräten und dem Fire TV Stick genutzt werden. Prüfe die aktuelle Verfügbarkeit im jeweiligen Store.'],
    ],
    ['ott-navigator', 'televizo-iptv', 'iptv-pro', 'lazy-iptv-deluxe']
  ),

  p(
    'rocket-streams-iptv',
    'Rocket Streams: IPTV-App für Android und Fire TV einrichten',
    'Rocket Streams ist ein IPTV-Player für Android und Amazon Fire TV mit Unterstützung für M3U-Playlists und Xtream Codes.',
    'Rocket Streams ist ein Android- und Fire-TV-IPTV-Player, der M3U-Playlists und Xtream Codes unterstützt und eine übersichtliche Kanaloberfläche bietet.',
    [
      [
        'Rocket Streams installieren',
        'Rocket Streams kann im Google Play Store für Android-Geräte und Android TV heruntergeladen werden. Für den Amazon Fire TV Stick prüfe den Amazon App Store oder installiere die App per Sideload (APK).',
        'Starte die App nach der Installation und wähle „Playlist hinzufügen", um deine IPTV-Verbindung einzurichten.',
      ],
      [
        'Playlist per M3U oder Xtream Codes einrichten',
        'Wähle die Option „M3U-URL" und gib die Playlist-Adresse deines Anbieters ein. Alternativ wähle „Xtream Codes" und gib Server-URL, Benutzername und Passwort ein.',
        'Rocket Streams lädt die Kanalliste und zeigt Sender in Gruppen an. VOD (Video on Demand) und Serien werden in separaten Bereichen dargestellt, wenn dein Anbieter diese Inhalte anbietet.',
      ],
      [
        'EPG einrichten',
        'Für EPG (Programm­vorschau) trage in den Playlist-Einstellungen eine XMLTV-URL ein. Bei Xtream-Codes-Verbindungen wird EPG oft automatisch aus dem Konto geladen.',
        'Die Programm­vorschau zeigt aktuelle und geplante Sendungen für jeden Kanal.',
      ],
      [
        'Nutzung auf dem Fire TV Stick',
        'Auf dem Amazon Fire TV Stick ist die Oberfläche für TV-Fernbedienungen optimiert. Stelle in den Einstellungen die korrekte Videoauflösung ein, damit Streams in der bestmöglichen Qualität abgespielt werden.',
        'Bei Pufferproblemen kann es helfen, die Puffergröße in den App-Einstellungen zu erhöhen oder den Fire TV Stick mit dem WLAN-Router näher zusammenzustellen.',
      ],
    ],
    [
      ['Ist Rocket Streams kostenlos?', 'Prüfe die aktuelle Preisgestaltung im App Store. Die App selbst enthält keine IPTV-Inhalte – ein eigener IPTV-Anbieter ist erforderlich.'],
      ['Funktioniert Rocket Streams auf dem Fire TV Stick?', 'Rocket Streams ist für Android und Fire TV verfügbar. Die Oberfläche ist für TV-Fernbedienungen ausgelegt.'],
    ],
    ['ott-navigator', 'televizo-iptv', 'duplex-play', 'iptv-smarters-pro']
  ),

  p(
    'megacubo',
    'Megacubo: IPTV-Player für Windows und Linux einrichten',
    'Megacubo ist ein kostenloser Open-Source-IPTV-Player für Windows und Linux mit M3U-Playlist-Unterstützung – ideal für PC-Nutzer.',
    'Megacubo ist ein freier, quelloffener IPTV-Player für Windows und Linux, der M3U-Playlists unterstützt und eine saubere Desktop-Oberfläche bietet.',
    [
      [
        'Megacubo installieren',
        'Megacubo steht auf der offiziellen Website als kostenloser Download für Windows und Linux bereit. Für Windows gibt es einen Installer; für Linux stehen AppImage und andere Paketformate zur Verfügung.',
        'Nach der Installation startest du Megacubo und kannst sofort eine M3U-Playlist hinzufügen.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Klicke in Megacubo auf das Menü und wähle „Liste hinzufügen" oder „Kanal hinzufügen". Gib die M3U-URL deines Anbieters ein. Megacubo lädt alle Sender und zeigt sie in einer übersichtlichen Liste.',
        'Du kannst auch eine M3U-Datei direkt importieren. Megacubo unterstützt M3U- und M3U8-Formate.',
      ],
      [
        'EPG und weitere Funktionen',
        'Megacubo bietet EPG-Unterstützung über XMLTV-URLs. Die Programm­vorschau lässt sich in den Einstellungen konfigurieren.',
        'Als Open-Source-Projekt wird Megacubo von einer Community weiterentwickelt. Es ist eine gute Wahl für PC-Nutzer, die einen kostenlosen IPTV-Player ohne proprietäre Abhängigkeiten suchen.',
      ],
      [
        'Megacubo im Vergleich zu VLC und anderen PC-Playern',
        'Im Gegensatz zu VLC ist Megacubo speziell für IPTV entwickelt und bietet Kanalgruppen, Favoriten und EPG. VLC eignet sich eher für das gelegentliche Öffnen einzelner Streams.',
        'Für Windows gibt es außerdem My IPTV Player als Alternative, das ebenfalls M3U-Playlists unterstützt und als moderne Windows-Store-App verfügbar ist.',
      ],
    ],
    [
      ['Ist Megacubo kostenlos?', 'Ja, Megacubo ist kostenlos und Open Source. Du benötigst einen eigenen IPTV-Anbieter mit M3U-Playlist.'],
      ['Gibt es Megacubo für macOS?', 'Megacubo ist primär für Windows und Linux verfügbar. Für macOS empfehlen sich IPTVX oder iPlayTV als native macOS-IPTV-Apps.'],
    ],
    ['vlc-player-iptv', 'myiptv-player', 'iptv-pc-vlc', 'kodi-iptv']
  ),

  p(
    'myiptv-player',
    'My IPTV Player: Windows-App für IPTV einrichten',
    'My IPTV Player ist eine moderne Windows-Store-App für IPTV mit M3U-Playlist- und EPG-Unterstützung – einfach einzurichten auf Windows 10 und 11.',
    'My IPTV Player ist eine Windows-Store-App für IPTV-Streaming, die M3U-Playlists und EPG unterstützt und sich nahtlos in das Windows-Ökosystem einfügt.',
    [
      [
        'My IPTV Player installieren',
        'My IPTV Player ist im Microsoft Store für Windows 10 und Windows 11 erhältlich. Suche dort nach „My IPTV Player" und installiere die App. Sie kann kostenlos oder gegen eine geringe Einmalzahlung angeboten werden.',
        'Nach der Installation öffnest du die App und kannst direkt eine Playlist hinzufügen.',
      ],
      [
        'M3U-Playlist hinzufügen',
        'Klicke in My IPTV Player auf „Playlist hinzufügen". Wähle „URL" und gib die M3U-Adresse deines Anbieters ein. Du kannst auch eine lokal gespeicherte M3U-Datei importieren.',
        'Die App lädt alle Sender und zeigt sie in Gruppen an. Favoriten können gespeichert werden.',
      ],
      [
        'EPG einrichten',
        'Für EPG-Daten (Programm­vorschau) gehe in die Einstellungen und trage eine XMLTV-URL ein. My IPTV Player lädt dann die Programm­daten und zeigt sie bei jedem Sender an.',
        'Die Programm­vorschau lässt sich im EPG-Bereich der App aufrufen.',
      ],
      [
        'My IPTV Player als Windows-Alternative',
        'Für Windows-Nutzer, die einen nativen, in den Store integrierten IPTV-Player suchen, ist My IPTV Player eine komfortable Wahl. Alternativ gibt es Megacubo als Open-Source-Option und VLC für einfachen Stream-Zugriff.',
        'My IPTV Player unterstützt ausschließlich M3U-Playlists. Für Xtream-Codes-Verbindungen direkt in Windows ist Kodi mit dem PVR-IPTV-Simple-Client-Plugin eine Möglichkeit.',
      ],
    ],
    [
      ['Unterstützt My IPTV Player Xtream Codes?', 'My IPTV Player unterstützt primär M3U-Playlists. Wenn dein Anbieter Xtream Codes verwendet, frage nach einer M3U-URL als Alternative.'],
      ['Ist My IPTV Player auch für Mac verfügbar?', 'Nein, My IPTV Player ist eine Windows-Store-App. Für macOS empfehlen sich IPTVX oder iPlayTV.'],
    ],
    ['megacubo', 'vlc-player-iptv', 'kodi-iptv', 'iptv-pc-vlc']
  ),

  p(
    'hypnotix',
    'Hypnotix: Linux-IPTV-Player (Linux Mint) einrichten',
    'Hypnotix ist der vorinstallierte IPTV-Player in Linux Mint mit M3U-Unterstützung – so richtest du ihn mit deiner eigenen Playlist ein.',
    'Hypnotix ist ein GNOME-basierter Open-Source-IPTV-Player, der in Linux Mint vorinstalliert ist und M3U-Playlists sowie IPTV-Dienste unterstützt.',
    [
      [
        'Hypnotix finden und starten',
        'In Linux Mint ist Hypnotix im Menü unter „Multimedia" bereits vorinstalliert. Auf anderen Linux-Distributionen kann Hypnotix über den jeweiligen Paketmanager oder als Flatpak installiert werden.',
        'Starte Hypnotix aus dem Anwendungsmenü. Beim ersten Start kannst du direkt eine M3U-Playlist hinzufügen.',
      ],
      [
        'Eigene M3U-Playlist hinzufügen',
        'Klicke in Hypnotix auf das Einstellungs-Symbol oder gehe in das Menü. Wähle „Neue IPTV-Quelle hinzufügen" und wähle den Typ „M3U". Gib die M3U-URL deines Anbieters ein und speichere.',
        'Hypnotix lädt die Kanalliste und zeigt Sender, Filme und Serien in separaten Bereichen an. Die Oberfläche ist schlicht und intuitiv gestaltet.',
      ],
      [
        'EPG und weitere Funktionen',
        'Hypnotix unterstützt EPG (Programm­vorschau) über XMLTV. In den Einstellungen der Playlist kannst du eine XMLTV-URL eintragen.',
        'Als Open-Source-Projekt kann Hypnotix über die Paketverwaltung oder direkt von GitHub installiert und aktualisiert werden.',
      ],
      [
        'Hypnotix auf anderen Linux-Distributionen',
        'Obwohl Hypnotix primär für Linux Mint entwickelt wurde, läuft es auf anderen GNOME-basierten Distributionen wie Ubuntu oder Fedora. Auf KDE-basierten Systemen gibt es mit Kodi oder VLC verbreitete Alternativen.',
        'Für Linux-Nutzer, die einen leichtgewichtigen, nativen IPTV-Player ohne Browser-Abhängigkeit suchen, ist Hypnotix eine saubere Lösung.',
      ],
    ],
    [
      ['Ist Hypnotix kostenlos?', 'Ja, Hypnotix ist kostenlos und Open Source (MIT-Lizenz). In Linux Mint ist es vorinstalliert. Auf anderen Distributionen kann es über Paketmanager oder als Flatpak installiert werden.'],
      ['Unterstützt Hypnotix Xtream Codes?', 'Hypnotix unterstützt M3U-Playlists. Für Xtream-Codes-Verbindungen unter Linux ist Kodi mit dem PVR-IPTV-Simple-Client eine etablierte Lösung.'],
    ],
    ['kodi-iptv', 'megacubo', 'vlc-player-iptv', 'iptv-pc-vlc']
  ),

  p(
    'jellyfin-iptv',
    'Jellyfin: Live-TV und IPTV im selbst gehosteten Medienserver',
    'Jellyfin kann mit einem HDHomeRun-Tuner oder M3U-Streams als kostenloser Open-Source-Medienserver Live-TV und IPTV streamen.',
    'Jellyfin ist ein kostenloser, selbst gehosteter Open-Source-Medienserver, der neben Filmen und Serien auch Live-TV und IPTV über eingebundene Tuner oder M3U-Playlists unterstützt.',
    [
      [
        'Jellyfin installieren',
        'Jellyfin kann als Server auf Windows, macOS, Linux oder in einem Docker-Container installiert werden. Die Installation wird auf der offiziellen Jellyfin-Website dokumentiert. Clients gibt es für nahezu alle Plattformen: Android, iOS, Web-Browser, Android TV, Fire TV und Roku.',
        'Wichtig: Jellyfin selbst enthält keine IPTV-Inhalte. Du benötigst entweder einen IPTV-Anbieter mit M3U-Playlist oder einen Netzwerktuner.',
      ],
      [
        'Live-TV über M3U-Playlist einrichten',
        'Im Jellyfin-Administrationspanel gehst du zu „Live TV" und fügst einen neuen Tuner hinzu. Wähle als Tuner-Typ „M3U Tuner" und gib die M3U-URL deines Anbieters ein. Jellyfin lädt die Kanalliste und macht die Sender im Live-TV-Bereich verfügbar.',
        'Für EPG (Programm­vorschau) fügst du im Bereich „TV-Führung" eine XMLTV-URL ein. Jellyfin lädt dann die Programm­daten für alle Kanäle.',
      ],
      [
        'Clients und Zugriff',
        'Auf dem Live-TV-Bereich in Jellyfin können alle verbundenen Clients – Web-Browser, Smartphone-App, Smart-TV-App – zugreifen. Das ist ideal, wenn du IPTV zentral verwalten und auf mehreren Geräten gleichzeitig nutzen möchtest.',
        'Jellyfin kann auch DVR-Funktionen bereitstellen, wenn der verwendete Tuner das Aufzeichnen unterstützt.',
      ],
      [
        'Jellyfin vs. dedizierte IPTV-Player',
        'Jellyfin als IPTV-Lösung ist deutlich komplexer einzurichten als ein dedizierter Player wie TiviMate oder OTT Navigator. Der Vorteil: Jellyfin verwaltet gleichzeitig die lokale Medienbibliothek und Live-TV zentral auf einem Server im Heimnetzwerk.',
        'Wenn du nur IPTV auf einem Gerät nutzen möchtest, ist ein dedizierter Player einfacher. Jellyfin lohnt sich, wenn du bereits einen Medienserver betreibst oder mehrere Geräte gleichzeitig versorgen möchtest.',
      ],
    ],
    [
      ['Ist Jellyfin kostenlos?', 'Ja, Jellyfin ist komplett kostenlos und Open Source. Es gibt keine Bezahlschranken oder Premium-Funktionen. Du benötigst eigene Hardware für den Server und einen IPTV-Anbieter mit M3U-Playlist.'],
      ['Was ist der Unterschied zwischen Jellyfin und Emby?', 'Jellyfin ist ein Free-Fork von Emby. Emby bietet eine kostenpflichtige Emby Premiere-Version mit Zusatzfunktionen wie DVR und bestimmten Client-Funktionen. Jellyfin ist vollständig kostenlos, Emby hat eine kostenlose Basisversion mit optionalem Upgrade.'],
    ],
    ['emby-iptv', 'kodi-iptv', 'iptv-m3u-playlist', 'iptv-gratis-testen']
  ),

  p(
    'emby-iptv',
    'Emby: Live-TV und IPTV im selbst gehosteten Medienserver',
    'Emby unterstützt Live-TV und IPTV über M3U-Tuner mit DVR-Funktion – so richtest du IPTV im Emby-Medienserver ein.',
    'Emby ist ein selbst gehosteter Medienserver mit Live-TV- und IPTV-Unterstützung über M3U-Tuner sowie DVR-Funktionalität in der Premium-Version.',
    [
      [
        'Emby installieren',
        'Emby Server kann auf Windows, macOS, Linux und als Docker-Container installiert werden. Die Installationsanleitung findet sich in der Emby-Dokumentation. Clients gibt es für Android, iOS, Web-Browser, Android TV, Fire TV, Roku und Smart-TVs.',
        'Emby ist kostenlos nutzbar; Emby Premiere (kostenpflichtig, monatlich oder einmalig) schaltet zusätzliche Funktionen frei, darunter erweiterte DVR-Optionen und bestimmte mobile Client-Funktionen.',
      ],
      [
        'Live-TV über M3U einrichten',
        'Im Emby-Administrationspanel navigiere zu „Live TV" und füge einen Tuner hinzu. Wähle „M3U Tuner" und gib die M3U-URL deines Anbieters ein. Emby lädt die Kanalliste.',
        'Für EPG (Programm­vorschau) füge unter „TV-Guide" eine XMLTV-URL hinzu. Emby kann EPG-Daten in regelmäßigen Abständen automatisch aktualisieren.',
      ],
      [
        'DVR-Funktion',
        'Mit Emby Premiere kannst du Live-TV-Sendungen aufzeichnen, sofern der verwendete Tuner das unterstützt. DVR-Aufzeichnungen werden lokal gespeichert und können jederzeit angeschaut werden.',
        'Diese Funktion ist besonders nützlich für das zeitversetzte Fernsehen oder das Festhalten von Sendungen, die zu ungünstigen Zeiten ausgestrahlt werden.',
      ],
      [
        'Emby vs. Jellyfin für IPTV',
        'Jellyfin ist ein kostenloser Fork von Emby mit ähnlichem Funktionsumfang. Emby Premiere bietet zusätzliche Funktionen gegen Bezahlung. Wenn du alle Funktionen kostenlos nutzen möchtest, ist Jellyfin die erste Wahl. Wenn du Wert auf kommerzielle Entwicklung und Support legst, ist Emby eine Option.',
        'Beide Lösungen erfordern eigene Server-Hardware und sind deutlich komplexer einzurichten als ein dedizierter IPTV-Player.',
      ],
    ],
    [
      ['Ist Emby für IPTV kostenlos?', 'Die Basisversion von Emby ist kostenlos und unterstützt M3U-Tuner für Live-TV. Emby Premiere (kostenpflichtig) schaltet erweiterte DVR- und Client-Funktionen frei.'],
      ['Was ist der Unterschied zwischen Emby und Jellyfin?', 'Jellyfin ist ein kostenloser Open-Source-Fork von Emby. Emby hat eine Premium-Version (Emby Premiere) mit Zusatzfunktionen. Jellyfin ist vollständig kostenlos, bietet aber keine Garantien für kommerziellen Support.'],
    ],
    ['jellyfin-iptv', 'kodi-iptv', 'iptv-m3u-playlist', 'iptv-gratis-testen']
  ),

  p(
    'mx-player-iptv',
    'MX Player: IPTV-Streams auf Android öffnen',
    'MX Player kann M3U-Dateien und einzelne Stream-URLs auf Android öffnen – ideal zum Testen einzelner IPTV-Streams, kein vollständiger IPTV-Player.',
    'MX Player ist ein populärer Android-Videoplayer, der M3U-Dateien und direkte Stream-URLs abspielen kann, aber keine IPTV-spezifischen Funktionen wie Kanalgruppen oder EPG bietet.',
    [
      [
        'MX Player installieren',
        'MX Player ist im Google Play Store für Android kostenlos als werbegestützte Version erhältlich; MX Player Pro ist eine kostenpflichtige werbefreie Version. Suche nach „MX Player" und installiere die App.',
        'MX Player ist ein allgemeiner Videoplayer und kein dedizierter IPTV-Player. Er kann jedoch M3U-Dateien und IPTV-Streams öffnen.',
      ],
      [
        'Einzelne Streams öffnen',
        'Tippe in MX Player auf das Netzwerk-Symbol oder nutze „URL öffnen". Gib die direkte Stream-URL ein – das kann eine .m3u8- oder .ts-Adresse sein, die dir dein Anbieter nennt.',
        'MX Player spielt den Stream ab, bietet aber keine Kanalauswahl, keine Gruppen, keine Favoriten und kein EPG. Er eignet sich am besten zum Testen, ob ein einzelner Stream grundsätzlich funktioniert.',
      ],
      [
        'M3U-Dateien öffnen',
        'Lade eine M3U-Datei auf dein Gerät herunter und öffne sie mit MX Player. MX Player zeigt dann alle Einträge der Playlist in der Wiedergabeliste an.',
        'Bei großen Playlists mit Hunderten von Sendern ist MX Player unübersichtlich, da es keine Gruppenansicht gibt. Für komfortables IPTV-Fernsehen eignet sich ein dedizierter Player wie TiviMate, OTT Navigator oder IPTV Smarters Pro deutlich besser.',
      ],
      [
        'MX Player als Extern-Player',
        'Manche IPTV-Apps wie TiviMate oder OTT Navigator erlauben es, MX Player als externen Videoplayer zu verwenden. Das heißt: Die IPTV-App wählt den Kanal aus, startet dann aber MX Player zur Wiedergabe. Das kann hilfreich sein, wenn der eingebaute Player einer IPTV-App Probleme mit bestimmten Stream-Formaten hat.',
        'Für diese Funktion muss MX Player auf dem Gerät installiert sein. In den Einstellungen der IPTV-App wählst du „Externer Player" und dann MX Player.',
      ],
    ],
    [
      ['Kann MX Player IPTV-Streams abspielen?', 'Ja, MX Player kann direkte Stream-URLs und M3U-Dateien öffnen. Es handelt sich aber um einen allgemeinen Videoplayer ohne IPTV-spezifische Funktionen. Für komfortables IPTV empfehlen sich dedizierte Apps wie TiviMate oder OTT Navigator.'],
      ['Wie öffne ich eine M3U-Playlist in MX Player?', 'Lade die M3U-Datei auf dein Gerät herunter und öffne sie mit MX Player (Datei-Manager, dann „Öffnen mit MX Player"). MX Player zeigt dann alle Einträge als Wiedergabeliste an.'],
    ],
    ['tivimate', 'ott-navigator', 'vlc-player-iptv', 'iptv-android-tv']
  ),

  p(
    'smarters-player-lite',
    'IPTV Smarters Player Lite: Kostenlose Version einrichten',
    'IPTV Smarters Player Lite ist die kostenlose Version von Smarters für Android und iOS – so richtest du sie mit M3U-URL oder Xtream Codes ein.',
    'IPTV Smarters Player Lite ist die kostenlose Einstiegsversion von Smarters, die grundlegende M3U- und Xtream-Codes-Funktionen ohne Kaufkosten bietet.',
    [
      [
        'IPTV Smarters Player Lite installieren',
        'IPTV Smarters Player Lite ist im Google Play Store (Android) und im Apple App Store (iOS) kostenlos erhältlich. Suche nach „IPTV Smarters Lite" und installiere die App.',
        'Im Unterschied zu IPTV Smarters Pro ist die Lite-Version kostenlos, hat aber einen eingeschränkteren Funktionsumfang. Sie eignet sich besonders für Einsteiger, die IPTV ausprobieren möchten, bevor sie in eine kostenpflichtige App investieren.',
      ],
      [
        'Einrichtung per M3U-URL oder Xtream Codes',
        'Beim ersten Start wähle „Benutzer hinzufügen". Für Xtream Codes wähle „Login mit Xtream Codes API" und gib Server-URL, Benutzername und Passwort ein. Für M3U wähle „Playlist laden" und gib die URL ein.',
        'Die App lädt dann alle Sender, VOD-Inhalte und Serien aus deinem Xtream-Konto oder deiner M3U-Playlist.',
      ],
      [
        'Unterschied zwischen Lite und Pro',
        'Die Pro-Version von IPTV Smarters bietet zusätzliche Funktionen wie erweiterte EPG-Ansichten, mehr gleichzeitige Verbindungen und Catch-up. Die Lite-Version deckt den Grundbedarf ab: Live-TV schauen, Sender suchen und VOD nutzen.',
        'Wenn du IPTV regelmäßig nutzt und einen komfortableren Player suchst, lohnt sich ein Blick auf TiviMate (Android) oder die Pro-Version von Smarters.',
      ],
      [
        'Häufige Probleme',
        'Bei Verbindungsproblemen prüfe, ob Server-URL, Benutzername und Passwort korrekt sind. Stelle sicher, dass dein IPTV-Anbieter die Verbindung von deiner IP-Adresse aus erlaubt.',
        'Wenn Streams häufig ruckeln oder puffern, liegt das oft an der Internetverbindung oder am Server des Anbieters. Teste den Stream in einem anderen Player, um die Ursache einzugrenzen.',
      ],
    ],
    [
      ['Was kann die Lite-Version nicht, die Pro kann?', 'IPTV Smarters Pro bietet im Vergleich zur Lite-Version erweiterte Funktionen wie umfangreichere EPG-Ansichten, Catch-up und weitere Personalisierungsoptionen. Für einfaches Live-TV-Streamen reicht die Lite-Version aber aus.'],
      ['Ist IPTV Smarters Lite für Android und iOS kostenlos?', 'Ja, IPTV Smarters Lite ist für Android und iOS kostenlos erhältlich. Du benötigst einen IPTV-Anbieter mit M3U-URL oder Xtream-Codes-Zugangsdaten.'],
    ],
    ['iptv-smarters-pro', 'ott-navigator', 'tivimate', 'iptv-gratis-testen']
  ),

  p(
    'magentatv-app',
    'MagentaTV App: Was ist das und wie unterscheidet es sich von IPTV?',
    'MagentaTV von Telekom ist ein geschlossener Streaming-Dienst – keine IPTV-App für externe Playlists. Was MagentaTV bietet und worin der Unterschied liegt.',
    'MagentaTV ist der offizielle Streaming-Dienst der Deutschen Telekom – ein geschlossenes Plattform-Angebot, das sich grundlegend von externen IPTV-Diensten unterscheidet.',
    [
      [
        'Was ist MagentaTV?',
        'MagentaTV ist das Fernseh- und Streaming-Angebot der Deutschen Telekom. Die MagentaTV App steht auf Smart-TVs (Samsung, LG, Hisense), Android, iOS, Fire TV und weiteren Geräten zur Verfügung.',
        'Wichtig: MagentaTV ist ein geschlossener Dienst. Du kannst keine eigenen M3U-Playlists oder externe IPTV-Anbieter in die MagentaTV App einbinden. Die App zeigt ausschließlich die Inhalte, die Telekom über ihr Netz und ihre Partner-Sender bereitstellt.',
      ],
      [
        'Was bietet MagentaTV?',
        'MagentaTV umfasst Live-TV mit deutschen Sendern, Mediatheken der öffentlich-rechtlichen Sender (ARD, ZDF, Arte etc.) sowie optionale Pakete für Pay-TV-Sender (z.B. Sky Sport, Eurosport). Dazu kommen Streaming-Dienste wie Netflix oder Disney+ als optionale Add-ons.',
        'Das genaue Angebot hängt vom gebuchten Tarif ab. MagentaTV richtet sich in erster Linie an Telekom-Kunden, kann aber auch ohne Telekom-Netzanschluss gebucht werden.',
      ],
      [
        'Unterschied zu externen IPTV-Diensten',
        'Externe IPTV-Anbieter stellen eine M3U-Playlist bereit, die du in Apps wie TiviMate, IPTV Smarters oder OTT Navigator einladen kannst. Du wählst die App selbst und kannst zwischen vielen Anbietern wechseln.',
        'MagentaTV funktioniert nur innerhalb der eigenen App und des Telekom-Ökosystems. Die Auswahl an Sendern und Inhalten ist vorgegeben; du kannst keine eigene Playlist importieren.',
      ],
      [
        'Für wen eignet sich MagentaTV?',
        'MagentaTV eignet sich für Nutzer, die eine einfache, vollständig verwaltete Lösung für deutsches Live-TV und Streaming ohne technischen Aufwand suchen. Die App ist stabil und gut in das Telekom-Angebot integriert.',
        'Wer mehr Flexibilität, internationale Sender oder spezifische Sportpakete sucht, die außerhalb des Telekom-Angebots liegen, greift typischerweise auf externe IPTV-Dienste in Kombination mit einem IPTV-Player zurück.',
      ],
    ],
    [
      ['Kann ich externe IPTV-Playlists in MagentaTV laden?', 'Nein, MagentaTV ist ein geschlossener Dienst der Telekom. Es ist nicht möglich, eigene M3U-URLs oder externe IPTV-Anbieter in die MagentaTV App einzubinden.'],
      ['Was ist der Unterschied zwischen MagentaTV und einem IPTV-Player wie TiviMate?', 'TiviMate ist ein IPTV-Player, der beliebige externe M3U-Playlists von unterschiedlichen Anbietern öffnen kann. MagentaTV ist ein geschlossenes Plattform-Angebot der Telekom mit festem Sender- und Inhaltsangebot.'],
    ],
    ['iptv-deutschland', 'iptv-abo', 'zattoo', 'waipu-tv']
  ),

  p(
    'zattoo',
    'Zattoo: Live-TV-Streaming in Deutschland, Österreich und Schweiz',
    'Zattoo ist ein geschlossener Live-TV-Dienst für DACH – kein externer IPTV-Player. Was Zattoo bietet, wie es sich von IPTV unterscheidet und für wen es geeignet ist.',
    'Zattoo ist ein abonnementbasierter Live-TV-Streaming-Dienst für Deutschland, Österreich und die Schweiz – eine geschlossene Plattform, die sich von externen IPTV-Diensten unterscheidet.',
    [
      [
        'Was ist Zattoo?',
        'Zattoo ist ein Schweizer Live-TV-Streaming-Dienst, der deutschsprachige Fernsehsender über das Internet überträgt. Die App ist auf Smart-TVs, Android, iOS, dem Web-Browser, Chromecast und weiteren Geräten verfügbar.',
        'Zattoo ist ein geschlossener Dienst: Du kannst keine eigenen M3U-Playlists importieren. Das Senderangebot ist vorgegeben und umfasst öffentlich-rechtliche sowie viele private deutschsprachige Sender.',
      ],
      [
        'Tarife und Angebot',
        'Zattoo bietet verschiedene Tarife an: eine kostenlose Version mit werbegestütztem Zugang zu einer begrenzten Senderauswahl sowie kostenpflichtige Abonnements mit mehr Sendern, HD-Qualität, Restart-Funktion und Cloud-Aufzeichnung.',
        'Das genaue Angebot variiert je nach Land (Deutschland, Österreich, Schweiz) und gebuchtem Tarif.',
      ],
      [
        'Unterschied zu externen IPTV-Diensten',
        'Bei externen IPTV-Diensten erhältst du eine M3U-Playlist, die du in einem beliebigen IPTV-Player (TiviMate, Smarters, etc.) einladen kannst. Das Angebot ist oft international und umfasst Sender aus vielen Ländern.',
        'Zattoo ist auf deutschsprachige Sender fokussiert, rechtlich lizenziert und bietet eine verlässliche, stabile Plattform. External IPTV-Dienste haben ein breiteres internationales Angebot, aber auch unterschiedliche Qualitätsniveaus.',
      ],
      [
        'Für wen eignet sich Zattoo?',
        'Zattoo eignet sich für Nutzer, die primär deutschsprachiges Live-TV schauen möchten und eine stabile, rechtlich abgesicherte Plattform bevorzugen. Die Restart-Funktion (Sendungen nach dem Start anschauen) und Cloud-DVR sind attraktive Extras.',
        'Wer internationale Sender oder spezifische Nischen-Inhalte sucht, die Zattoo nicht anbietet, zieht externe IPTV-Dienste in Kombination mit einem IPTV-Player in Betracht.',
      ],
    ],
    [
      ['Kann ich Zattoo kostenlos nutzen?', 'Ja, Zattoo bietet eine kostenlose werbegestützte Version mit einer begrenzten Senderauswahl. Kostenpflichtige Tarife bieten mehr Sender, HD-Qualität, Restart und Cloud-DVR.'],
      ['Kann ich externe M3U-Playlists in Zattoo laden?', 'Nein, Zattoo ist eine geschlossene Plattform. Das Senderangebot ist fest und es können keine eigenen M3U-URLs eingebunden werden.'],
    ],
    ['waipu-tv', 'magentatv-app', 'iptv-deutschland', 'iptv-abo']
  ),

  p(
    'waipu-tv',
    'waipu.tv: Deutsches Live-TV-Streaming im Überblick',
    'waipu.tv ist ein deutscher Live-TV-Streaming-Dienst von Exaring – kein externer IPTV-Player. Was waipu.tv bietet und wie es sich von IPTV unterscheidet.',
    'waipu.tv ist ein abonnementbasierter Live-TV-Streaming-Dienst von Exaring AG mit einem breiten Angebot deutschsprachiger Sender – eine geschlossene Plattform ohne externe IPTV-Integration.',
    [
      [
        'Was ist waipu.tv?',
        'waipu.tv ist ein Münchner Streaming-Dienst, der deutsches Live-TV über das Internet bereitstellt. Die App ist auf Smart-TVs (Samsung, LG, Panasonic, Sony), Android, iOS, dem Web-Browser, Chromecast, Fire TV und anderen Geräten verfügbar.',
        'waipu.tv ist ein geschlossener Dienst: Eigene M3U-Playlists oder externe IPTV-Anbieter können nicht eingebunden werden. Das Senderangebot wird von waipu.tv bestimmt.',
      ],
      [
        'Tarife und Features',
        'waipu.tv bietet verschiedene Tarife: Comfort (günstig, wenige HD-Sender), Perfect (mehr HD-Sender, mehr Parallelstreams) und Perfect Plus (mit Premiere-Sendern). Alle Tarife beinhalten die Cloud-Aufzeichnungsfunktion und Restart.',
        'Die Restart-Funktion erlaubt es, laufende Sendungen von Anfang an zu starten. Cloud-DVR speichert Sendungen für eine begrenzte Zeit.',
      ],
      [
        'waipu.tv auf Smart-TV-Geräten',
        'waipu.tv ist auf vielen Smart-TV-Plattformen nativ verfügbar. Es gibt zudem einen waipu.tv Stick (Android TV), der ältere TVs mit waipu.tv-Funktionalität nachrüstet.',
        'Die App bietet eine saubere, modern gestaltete Oberfläche mit EPG, Senderlogos und einfacher Navigation.',
      ],
      [
        'Unterschied zu externen IPTV-Diensten',
        'Externe IPTV-Dienste stellen eine M3U-Playlist bereit, mit der du in Apps wie TiviMate oder IPTV Smarters Sender aus der ganzen Welt empfangen kannst. waipu.tv ist auf deutschsprachige Sender beschränkt und bietet dafür eine lizenzierte, zuverlässige Plattform.',
        'Für deutsches Live-TV mit einfacher Einrichtung und stabiler Qualität ist waipu.tv eine komfortable Lösung. Für internationale Sender oder ein breiteres Sportangebot sind externe IPTV-Dienste die Alternative.',
      ],
    ],
    [
      ['Kann ich externe IPTV-Playlists in waipu.tv laden?', 'Nein, waipu.tv ist eine geschlossene Plattform ohne IPTV-Player-Funktionen. Eigene M3U-URLs können nicht eingebunden werden.'],
      ['Ist waipu.tv günstiger als ein IPTV-Abo?', 'Das hängt vom Vergleich ab. waipu.tv fokussiert auf deutsches TV; externe IPTV-Anbieter haben oft ein breiteres internationales Angebot. Die Preise variieren je nach Anbieter und gewähltem Paket.'],
    ],
    ['zattoo', 'magentatv-app', 'iptv-deutschland', 'joyn']
  ),

  p(
    'joyn',
    'Joyn: Kostenloses deutsches Streaming von ProSiebenSat.1',
    'Joyn ist eine kostenlose, werbefinanzierte Streaming-Plattform von ProSiebenSat.1 – Live-TV und Mediathek, kein externer IPTV-Player.',
    'Joyn ist eine kostenlose, werbefinanzierte Streaming-Plattform von ProSiebenSat.1 mit deutschem Live-TV und einer umfangreichen On-Demand-Mediathek.',
    [
      [
        'Was ist Joyn?',
        'Joyn ist eine deutsche Streaming-Plattform, die kostenlos und ohne Abo zugänglich ist. Das Angebot umfasst Live-TV-Sender (ProSieben, SAT.1, kabel eins und weitere), die Mediatheken dieser Sender sowie On-Demand-Inhalte.',
        'Joyn ist werbefinanziert: Das Anschauen ist kostenlos, aber es werden Werbeblöcke eingeblendet. Die App ist auf Smart-TVs, Android, iOS und im Web-Browser verfügbar.',
      ],
      [
        'Joyn vs. externer IPTV-Dienst',
        'Joyn ist kein IPTV-Player: Du kannst keine eigenen M3U-Playlists importieren. Das Senderangebot ist auf das ProSiebenSat.1-Portfolio und Partner begrenzt.',
        'Externe IPTV-Dienste bieten ein breiteres Sender- und Länderangebot, erfordern aber ein Abo und einen IPTV-Player. Joyn ist ideal für deutsches Free-TV ohne Abo oder technischen Aufwand.',
      ],
      [
        'Angebot und Funktionen',
        'Joyn bietet neben Live-TV eine große On-Demand-Bibliothek mit Serien, Shows und Filmen der ProSiebenSat.1-Gruppe. Manche Inhalte sind exklusiv auf Joyn verfügbar.',
        'Eine Premium-Erweiterung (Joyn+) bietet zusätzliche Inhalte ohne Werbung. Prüfe auf der Joyn-Website die aktuellen Tarife und das Angebot.',
      ],
      [
        'Für wen eignet sich Joyn?',
        'Joyn eignet sich besonders für Nutzer, die deutsches Free-TV kostenlos und ohne Abo streamen möchten. Die Mediathek bietet eine gute Auswahl an aktuellen Sendungen und Serien der großen deutschen Privatsender.',
        'Für das komplette deutsche Fernsehen (öffentlich-rechtliche Sender, Nachrichtenkanäle, internationale Sender) sind waipu.tv, Zattoo oder externe IPTV-Dienste umfassender.',
      ],
    ],
    [
      ['Ist Joyn wirklich kostenlos?', 'Ja, die Basisversion von Joyn ist kostenlos mit Werbung. Es gibt eine optionale Joyn+-Version mit Zusatzinhalten und werbefreiem Streaming.'],
      ['Kann ich Joyn auf dem Smart-TV nutzen?', 'Ja, Joyn ist auf Samsung Smart-TVs, LG Smart-TVs, Android TV und weiteren Plattformen als App verfügbar. Die Verfügbarkeit kann je nach Gerät und Region variieren.'],
    ],
    ['waipu-tv', 'samsung-tv-plus', 'pluto-tv', 'iptv-deutschland']
  ),

  p(
    'vodafone-gigatv-app',
    'Vodafone GigaTV App: Was ist das und für wen ist es?',
    'Vodafone GigaTV ist ein geschlossenes TV-Angebot für Vodafone-Kunden – kein externer IPTV-Player. Was GigaTV bietet und wie es sich von IPTV unterscheidet.',
    'Vodafone GigaTV ist der TV-Streaming-Dienst von Vodafone Deutschland und ein geschlossenes Plattform-Angebot für Vodafone-Kunden – keine offene IPTV-Plattform.',
    [
      [
        'Was ist Vodafone GigaTV?',
        'GigaTV ist das TV-Angebot von Vodafone Deutschland, das über die GigaTV App oder den GigaTV 4K Box Receiver zugänglich ist. Die App ist auf Smart-TVs, Smartphones und Tablets verfügbar.',
        'GigaTV ist primär für Vodafone-Kunden konzipiert, die einen Kabel- oder Glasfaseranschluss von Vodafone haben. Das Angebot umfasst deutsches Live-TV sowie optionale Pay-TV-Pakete.',
      ],
      [
        'Unterschied zu externen IPTV-Diensten',
        'GigaTV ist ein geschlossenes System: Eigene M3U-Playlists können nicht in die GigaTV App importiert werden. Das Senderangebot ist vorgegeben und wird von Vodafone bereitgestellt.',
        'Externe IPTV-Dienste stellen eine M3U-Playlist bereit, die in Apps wie TiviMate oder IPTV Smarters genutzt werden kann. Sie bieten oft mehr Flexibilität und ein internationales Senderangebot.',
      ],
      [
        'GigaTV Funktionen',
        'GigaTV bietet Funktionen wie Restart (Sendungen von Anfang an starten), Cloud-Aufzeichnung und Mediathek-Zugriff. Die Verfügbarkeit der Funktionen hängt vom gebuchten Tarif ab.',
        'Die GigaTV 4K Box (Android TV) kann neben GigaTV auch andere Apps aus dem Google Play Store nutzen, darunter IPTV-Apps wie OTT Navigator oder TiviMate.',
      ],
      [
        'GigaTV Box vs. GigaTV App',
        'Die GigaTV 4K Box ist ein Android-TV-Gerät: Du kannst dort neben GigaTV auch andere Streaming-Apps und IPTV-Player aus dem Play Store installieren. Die GigaTV App selbst ist dagegen ein geschlossenes System.',
        'Wenn du die GigaTV Box hast, kannst du parallel sowohl GigaTV als auch externe IPTV-Apps nutzen.',
      ],
    ],
    [
      ['Kann ich Vodafone GigaTV ohne Vodafone-Vertrag nutzen?', 'GigaTV ist primär für Vodafone-Kunden gedacht. Prüfe auf der Vodafone-Website, ob es Optionen für Nicht-Kunden gibt.'],
      ['Kann ich externe IPTV-Playlists in der GigaTV App laden?', 'Nein, die GigaTV App ist ein geschlossenes System. Die GigaTV 4K Box (Android TV) erlaubt aber die Installation anderer IPTV-Apps aus dem Google Play Store.'],
    ],
    ['magentatv-app', 'iptv-deutschland', 'waipu-tv', 'iptv-abo']
  ),

  p(
    'pluto-tv',
    'Pluto TV: Kostenloses FAST-Streaming in Deutschland',
    'Pluto TV ist ein kostenloser, werbefinanzierter Streaming-Dienst mit kuratierten Live-Kanälen – kein externer IPTV-Player, kein M3U-Import.',
    'Pluto TV ist ein kostenloser FAST-Dienst (Free Ad-Supported Streaming TV) mit kuratierten thematischen Live-Kanälen und On-Demand-Inhalten, der in Deutschland verfügbar ist.',
    [
      [
        'Was ist Pluto TV?',
        'Pluto TV ist ein kostenloser Streaming-Dienst, der von Paramount betrieben wird. Er bietet kuratierte Live-Kanäle zu Themen wie Nachrichten, Filme, Serien, Musik und Sport sowie eine On-Demand-Bibliothek – alles kostenlos mit Werbeunterbrechungen.',
        'Pluto TV ist kein IPTV-Player: Du kannst keine eigenen M3U-Playlists importieren oder externe IPTV-Anbieter einbinden. Das Senderangebot ist vorgegeben und von Pluto TV kuratiert.',
      ],
      [
        'Pluto TV in Deutschland',
        'Pluto TV ist in Deutschland über die App auf Smart-TVs (Samsung, LG, Hisense), Android, iOS, Fire TV und im Web-Browser verfügbar. Das Angebot in Deutschland umfasst sowohl deutschsprachige als auch internationale Kanäle.',
        'Das deutsche Angebot wird kontinuierlich erweitert. Besonders stark ist Pluto TV bei Themenkanälen rund um Filme und Serien.',
      ],
      [
        'FAST vs. IPTV',
        'FAST (Free Ad-Supported Streaming TV) wie Pluto TV oder Samsung TV Plus ist ein lineares Streaming-Angebot mit kuratiertem Programm, ähnlich wie klassisches Fernsehen, aber über das Internet – kostenlos mit Werbung.',
        'Externer IPTV-Zugang bietet hingegen Zugriff auf Live-Kanäle von verschiedenen Anbietern weltweit über eine M3U-Playlist. FAST-Dienste haben ein kleineres, kuratiertes Kanalangebot, dafür ohne Abo.',
      ],
      [
        'Für wen eignet sich Pluto TV?',
        'Pluto TV eignet sich für Nutzer, die kostenlos und ohne Abo Themenkanäle streamen möchten. Wer gezielt deutsches Live-TV empfangen möchte, ist mit waipu.tv oder Zattoo besser bedient.',
        'Als Ergänzung zu einem IPTV-Abo kann Pluto TV kostenlose englischsprachige Themenkanäle liefern, die viele IPTV-Anbieter nicht im Portfolio haben.',
      ],
    ],
    [
      ['Ist Pluto TV komplett kostenlos?', 'Ja, Pluto TV ist kostenlos und werbefinanziert. Es wird kein Konto benötigt, um die meisten Inhalte zu nutzen.'],
      ['Kann ich Pluto TV in IPTV-Apps öffnen?', 'Nein, Pluto TV ist eine eigene Plattform ohne M3U-Export. Die Inhalte können nur in der offiziellen Pluto-TV-App abgespielt werden.'],
    ],
    ['samsung-tv-plus', 'joyn', 'waipu-tv', 'iptv-gratis-testen']
  ),

  p(
    'samsung-tv-plus',
    'Samsung TV Plus: Kostenlose Kanäle auf Samsung Smart-TVs',
    'Samsung TV Plus ist ein eingebauter, kostenloser FAST-Dienst auf Samsung Smart-TVs mit kuratierten Live-Kanälen – keine externen IPTV-Playlists möglich.',
    'Samsung TV Plus ist ein vorinstallierter, kostenloser Streaming-Dienst auf Samsung Smart-TVs mit kuratierten Live-Kanälen ohne Abo-Pflicht.',
    [
      [
        'Was ist Samsung TV Plus?',
        'Samsung TV Plus ist ein kostenloser Streaming-Dienst, der auf Samsung Smart-TVs (ab ca. 2016) vorinstalliert ist. Er bietet kuratierte Live-Kanäle zu Themen wie Nachrichten, Sport, Unterhaltung und Lifestyle – alles kostenlos mit Werbeunterbrechungen.',
        'Samsung TV Plus ist kein IPTV-Player: Du kannst keine eigenen M3U-Playlists importieren oder externe IPTV-Anbieter einbinden. Das Kanalangebot ist vorgegeben.',
      ],
      [
        'Samsung TV Plus auf deinem Smart-TV nutzen',
        'Samsung TV Plus ist auf Samsung Smart-TVs direkt über die Startseite des Smart Hub zugänglich. Du findest es in der Senderleiste oder im App-Menü. Eine separate Installation ist nicht notwendig – es ist bereits vorinstalliert.',
        'Das Angebot umfasst in Deutschland eine Auswahl an deutschen und internationalen Kanälen. Der genaue Umfang hängt von deinem TV-Modell und dessen Software-Version ab.',
      ],
      [
        'Samsung TV Plus auf anderen Geräten',
        'Samsung TV Plus ist über die Samsung TV Plus App auch auf Android-Smartphones und -Tablets sowie im Web-Browser verfügbar, nicht nur auf Samsung-TVs.',
        'Auf Nicht-Samsung-Geräten ist der Funktionsumfang identisch, aber ohne die native TV-Integration.',
      ],
      [
        'FAST vs. IPTV auf Samsung Smart-TVs',
        'Samsung TV Plus ist ein FAST-Dienst mit kuratiertem Programm. Wenn du auf deinem Samsung Smart-TV externe IPTV-Dienste mit eigenen M3U-Playlists nutzen möchtest, installiere eine IPTV-App wie Smart IPTV, Set IPTV oder Bay IPTV aus dem Samsung App Store.',
        'Beide Optionen können nebeneinander auf demselben Samsung Smart-TV genutzt werden.',
      ],
    ],
    [
      ['Muss ich für Samsung TV Plus bezahlen?', 'Nein, Samsung TV Plus ist kostenlos und werbefinanziert. Es wird kein Konto, kein Abo und keine Kreditkarte benötigt.'],
      ['Kann ich externe IPTV-Playlists in Samsung TV Plus laden?', 'Nein, Samsung TV Plus ist kein IPTV-Player. Für externe M3U-Playlists auf einem Samsung Smart-TV installiere eine IPTV-App wie Smart IPTV, Set IPTV oder Bay IPTV aus dem Samsung App Store.'],
    ],
    ['iptv-samsung', 'smart-iptv-app', 'set-iptv', 'pluto-tv']
  ),

  p(
    'wow-sky',
    'WOW (Sky): Streaming-Dienst für Sport und Entertainment in Deutschland',
    'WOW (ehemals Sky Ticket) ist Sky Deutschlands Streaming-App – ein geschlossener Abo-Dienst, kein externer IPTV-Player. Was WOW bietet und für wen es geeignet ist.',
    'WOW (früher Sky Ticket) ist der Streaming-Dienst von Sky Deutschland mit Bundesliga, Champions League und exklusiven Serien – eine geschlossene Plattform ohne externen IPTV-Import.',
    [
      [
        'Was ist WOW?',
        'WOW ist der Streaming-Dienst von Sky Deutschland. Das Angebot umfasst Bundesliga, Champions League, Formel 1 und weitere Sportinhalte sowie Serien und Filme über Sky Cinema und Sky Atlantic.',
        'WOW ist kein IPTV-Player: Eigene M3U-Playlists können nicht importiert werden. Das Angebot ist ausschließlich auf Sky-lizenzierten Content beschränkt. Du benötigst ein WOW-Abo.',
      ],
      [
        'Tarife und Angebot',
        'WOW bietet separate Pakete: WOW Live-Sport (Bundesliga, Champions League, Formel 1 etc.) und WOW Serien & Filme (Serien, Sky Originals, Filmklassiker). Die Pakete können einzeln oder kombiniert gebucht werden.',
        'Eine monatliche Kündigung ist möglich. Die genauen Preise sind auf der WOW-Website einsehbar.',
      ],
      [
        'WOW auf welchen Geräten?',
        'Die WOW App ist auf Smart-TVs (Samsung, LG, Sony, Hisense), Android, iOS, Fire TV, dem Web-Browser und Chromecast verfügbar. Sky Q-Receiver-Nutzer haben direkten Zugriff über ihre Box.',
        'Auf Android-TV-Geräten und dem Fire TV Stick kann WOW neben IPTV-Apps genutzt werden – beide können parallel auf demselben Gerät installiert sein.',
      ],
      [
        'Unterschied zu externen IPTV-Diensten',
        'Externe IPTV-Dienste bieten oft internationale Sportpakete und Sender aus vielen Ländern. WOW ist auf das Sky-eigene Lizenzportfolio beschränkt, bietet dafür aber verlässliche Qualität und offiziellen Sport-Content.',
        'Einige externe IPTV-Anbieter schließen Sky-Sport-Kanäle ein; prüfe deren Legalität und Vertragsbedingungen selbst. WOW ist die offizielle, lizenzierte Lösung für Sky-Inhalte in Deutschland.',
      ],
    ],
    [
      ['Kann ich externe IPTV-Playlists in WOW laden?', 'Nein, WOW ist ein geschlossener Streaming-Dienst. Es ist nicht möglich, eigene M3U-URLs in die WOW App einzubinden.'],
      ['Ist WOW monatlich kündbar?', 'Ja, WOW-Pakete können in der Regel monatlich gebucht und gekündigt werden. Prüfe die aktuellen Vertragsbedingungen auf der WOW-Website.'],
    ],
    ['iptv-abo', 'iptv-deutschland', 'zattoo', 'waipu-tv']
  ),
];
