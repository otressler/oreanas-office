// All interface text, in German (knowledge/decisions/ui-language.md).
// Components import from here; no user-facing strings in components.
import type { ApiErrorCode, CampaignRole, CreatureSize, SessionStatus } from '../api/types'

export const de = {
  appName: "Oreana's Office",

  notFound: {
    title: 'Diese Seite gibt es nicht',
    body: 'Vielleicht ist der Link veraltet oder falsch geschrieben.',
    backHome: 'Zur Startseite',
  },

  serverGate: {
    wakingTitle: 'Der Tisch wird geweckt…',
    wakingBody:
      'Zwischen den Spielabenden schläft der Server. Das Aufwachen kann bis zu einer Minute dauern.',
    offlineTitle: 'Keine Verbindung',
    offlineBody:
      'Dein Gerät ist gerade offline. Sobald die Verbindung zurück ist, geht es von selbst weiter.',
    errorTitle: 'Der Tisch kann nicht starten',
    errorBody:
      'Der Server hat ein Problem, das sich nicht durch Warten löst. Sag bitte deiner Spielleitung Bescheid.',
    retry: 'Erneut versuchen',
  },

  install: {
    button: 'App installieren',
    iosTitle: 'Als App installieren',
    /** Followed by the share symbol. */
    iosShare: 'Tippe auf „Teilen“',
    iosShareMenu: 'Je nach Ansicht steckt es im Menü „…“.',
    iosAdd: 'Wähle „Zum Home-Bildschirm“ und dann „Hinzufügen“.',
    close: 'Schließen',
  },

  update: {
    message: 'Eine neue Version ist bereit.',
    reload: 'Neu laden',
    later: 'Später',
  },

  units: {
    /** A distance in meters, e.g. "7,5 m". The number is already formatted. */
    meters: (value: string) => `${value} m`,
  },

  common: {
    save: 'Speichern',
    saved: 'Gespeichert.',
    cancel: 'Abbrechen',
    edit: 'Bearbeiten',
    create: 'Anlegen',
    loading: 'Wird geladen…',
    retry: 'Erneut versuchen',
    copy: 'Kopieren',
    copied: 'Kopiert',
    share: 'Teilen',
    link: 'Link',
    or: 'oder',
    toHome: 'Zur Startseite',
    /** After the display name of the signed-in user in lists. */
    you: '(du)',
  },

  header: {
    /** Accessible name of the profile link; the visible text is the display name. */
    profile: (name: string) => `Profil von ${name}`,
  },

  signIn: {
    title: 'Anmelden',
    email: 'E-Mail-Adresse',
    password: 'Passwort',
    submit: 'Anmelden',
    google: 'Mit Google anmelden',
    inviteNote: 'Neu hier? Ein Konto bekommst du nur über einen Einladungslink vom Admin.',
    forgotNote: 'Passwort vergessen? Der Admin kann dir einen Link zum Zurücksetzen schicken.',
    resetDone: 'Dein Passwort ist geändert. Melde dich jetzt mit dem neuen an.',
  },

  invite: {
    title: 'Konto erstellen',
    checking: 'Einladung wird geprüft…',
    invalidTitle: 'Link abgelaufen',
    invalidBody:
      'Dieser Einladungslink ist abgelaufen oder wurde zurückgezogen. Frag beim Admin nach einem neuen.',
    validUntil: (time: string) => `Der Link gilt bis ${time} Uhr.`,
    displayName: 'Anzeigename',
    displayNameHint: 'So sehen dich die anderen am Tisch.',
    email: 'E-Mail-Adresse',
    password: 'Passwort',
    passwordHint: 'Mindestens 8 Zeichen.',
    submit: 'Konto erstellen',
    google: 'Mit Google registrieren',
    haveAccount: 'Schon ein Konto? Hier anmelden',
    signedInTitle: 'Du bist schon angemeldet',
    signedInBody:
      'Auf diesem Gerät bist du bereits angemeldet. Für ein weiteres Konto melde dich zuerst im Profil ab.',
  },

  passwordReset: {
    title: 'Neues Passwort',
    body: 'Leg ein neues Passwort für dein Konto fest.',
    newPassword: 'Neues Passwort',
    hint: 'Mindestens 8 Zeichen.',
    submit: 'Passwort speichern',
    incompleteLink:
      'Dieser Link ist unvollständig. Kopier ihn bitte ganz oder frag beim Admin nach einem neuen.',
  },

  profile: {
    title: 'Profil',
    displayName: 'Anzeigename',
    email: (address: string) => `Angemeldet als ${address}`,
    googleTitle: 'Google',
    googleLinked: 'Dein Google-Konto ist verknüpft. Du kannst dich damit anmelden.',
    googleNotLinked: 'Verknüpfe dein Google-Konto, dann kannst du dich ohne Passwort anmelden.',
    googleLink: 'Google verknüpfen',
    signOut: 'Abmelden',
    admin: 'Zur Verwaltung',
  },

  admin: {
    title: 'Verwaltung',
    invitesTitle: 'Einladungslinks',
    invitesBody:
      'Ein Link gilt 4 Stunden und funktioniert für mehrere Leute, du kannst ihn also in eure Gruppe schicken.',
    createInvite: 'Einladungslink erstellen',
    newInviteNote: 'Dieser Link wird nur jetzt angezeigt. Kopier oder teil ihn gleich.',
    inviteShareTitle: "Einladung zu Oreana's Office",
    validUntil: (time: string) => `Gültig bis ${time} Uhr`,
    createdAt: (time: string) => `Erstellt ${time} Uhr`,
    inviteLabel: (time: string) => `Einladungslink, gültig bis ${time} Uhr`,
    noInvites: 'Gerade gibt es keinen gültigen Einladungslink.',
    revoke: 'Widerrufen',
    usersTitle: 'Konten',
    noUsers: 'Noch keine Konten.',
    resetLink: 'Reset-Link erstellen',
    resetLinkNote: 'Schick diesen Link nur dieser Person. Er funktioniert ein Mal.',
    resetShareTitle: "Neues Passwort für Oreana's Office",
    resetLinkLabel: (name: string) => `Reset-Link für ${name}`,
    hasPassword: 'Passwort',
    hasGoogle: 'Google',
  },

  home: {
    kicker: 'Am Tisch',
    title: 'Deine Kampagnen',
    empty:
      'Du bist noch in keiner Kampagne. Tritt mit dem Code deiner Spielleitung bei oder leg selbst eine an.',
    activeSession: 'Läuft gerade',
    /** The card's characters, for screen readers. */
    characters: 'Charaktere',
    noCharacters: 'Noch keine Charaktere',
    /** Characters left out of a full card's row, e.g. "+3". */
    moreCharacters: (count: number) => `+${count}`,
    moreCharactersLabel: (count: number) =>
      count === 1 ? 'und ein weiterer Charakter' : `und ${count} weitere Charaktere`,
    newKicker: 'Neues Abenteuer',
    newTitle: 'Beitreten oder selbst leiten',
    joinTitle: 'Kampagne beitreten',
    joinBody: 'Deine Spielleitung hat schon einen Tisch gedeckt? Mit ihrem Code bist du dabei.',
    joinCode: 'Beitrittscode',
    joinHint: 'Sechs Zeichen, die dir deine Spielleitung gibt.',
    join: 'Beitreten',
    createTitle: 'Neue Kampagne',
    createBody: 'Leg eine eigene Kampagne an, lade deine Runde ein und bau die ersten Kämpfe.',
    createName: 'Name der Kampagne',
    createHint: 'Du wirst ihre Spielleitung.',
  },

  /** The stages of knowledge/implementation-plan.md, told for the people at the table. */
  roadmap: {
    title: 'Roadmap',
    link: 'Roadmap',
    intro:
      "So wächst Oreana's Office, Stufe für Stufe. Termine gibt es keine: Eine Stufe ist fertig, wenn sie am echten Tisch funktioniert.",
    stage: (number: number) => `Stufe ${number}`,
    done: 'Fertig',
    next: 'Als Nächstes',
    phases: [
      {
        title: 'Spielbarer Tisch',
        goal: 'Eine Karte, die alle am Tisch auf dem eigenen Handy sehen und bespielen.',
        stages: [
          {
            number: 1,
            title: 'Grundgerüst',
            items: [
              'Die App läuft im Browser und lässt sich auf dem Handy installieren.',
              'Zwischen den Spielabenden schläft der Server und wird beim Öffnen geweckt.',
              'Alles auf Deutsch, mit deutschen Zahlen und Datumsangaben.',
            ],
          },
          {
            number: 2,
            title: 'Konten und Kampagnen',
            items: [
              'Anmelden mit eigenem Konto oder mit Google, und lange angemeldet bleiben.',
              'Registrieren über einen Einladungslink.',
              'Kampagnen mit Beitrittscode, Mitgliedern und Spielleitung.',
              'Charaktere und Sitzungen.',
            ],
          },
          {
            number: 3,
            title: 'Das Spielfeld',
            items: [
              'Kampfkarten mit Raster, Gelände, Objekten und Figuren auf jedem Gerät.',
              'Mit zwei Fingern zoomen, verschieben, die ganze Karte zeigen.',
              'Ein Tipp auf ein Feld zeigt Gelände und Höhe in Metern.',
              'Die Spielleitung startet einen Kampf und stellt die Charaktere auf.',
            ],
          },
          {
            number: 4,
            title: 'Der lebendige Tisch',
            items: [
              'Figur antippen, Ziel wählen, bestätigen: Alle sehen den Zug sofort.',
              'Ein Pfeil zeigt den anderen, wohin jemand gerade ziehen will.',
              'Den eigenen letzten Zug rückgängig machen.',
              'Nach dem Entsperren des Handys verbindet sich die App von selbst wieder.',
            ],
          },
        ],
      },
      {
        title: 'Karteneditor',
        goal: 'Die Spielleitung baut ihre Kämpfe selbst, auch ohne Internet.',
        stages: [
          {
            number: 5,
            title: 'Karten bauen, auch offline',
            items: [
              'Karten am Laptop bauen, ganz ohne Verbindung.',
              'Gelände und Höhen malen, Objekte, Ein- und Ausgänge setzen, die Szene beschreiben.',
              'Rückgängig und Wiederholen, Karten an jedem Rand vergrößern oder verkleinern.',
              'Kartenliste: Karten duplizieren, archivieren und zurückholen.',
            ],
          },
          {
            number: 6,
            title: 'Kreaturen, Kampfvorbereitung und Abgleich',
            items: [
              'Kreaturenarten anlegen und auf der Karte platzieren, automatisch nummeriert: Goblin 1, Goblin 2 …',
              'Objektkatalog mit Symbolen und Suche: Brücken, Türen, Säulen, Lagerfeuer und mehr.',
              'Kämpfe offline vorbereiten und als Entwurf oder bereit speichern.',
              'Mit dem Server abgleichen. Bei Konflikten fragt die App, welche Fassung bleibt.',
              'Kämpfe direkt aus dem Editor starten.',
              'Karten aus anderen Kampagnen übernehmen.',
              'Kampagnen auch offline anlegen.',
            ],
          },
        ],
      },
      {
        title: 'KI-Bilder',
        goal: 'Karten und Figuren sehen gut aus.',
        stages: [
          {
            number: 7,
            title: 'Gemalte Hintergründe und Sitzungsplanung',
            items: [
              'Ein Bildmodell malt aus der Karte einen Hintergrund, passend zum Raster.',
              'Mehrere Fassungen erzeugen, vergleichen und eine auswählen.',
              'Eine Fassung mit eigenen Worten überarbeiten lassen, etwa „mehr Nebel in der Schlucht“.',
              'Ohne Bild bleibt die gezeichnete Karte: Der Kampf ist immer spielbar.',
              'Einen Spielabend planen: Kämpfe vorbereiten und am Tisch der Reihe nach starten.',
              'Eine beendete Sitzung fortsetzen, auch mitten im Kampf.',
            ],
          },
          {
            number: 8,
            title: 'Figurenbilder und Porträts',
            items: [
              'Jede Kreaturenart bekommt ein gemaltes Symbol, alle im gleichen Stil.',
              'Porträts für Charaktere: erzeugen lassen oder vom Handy hochladen.',
              'Figuren zeigen ihr Bild im farbigen Ring.',
              'Eine eigene Farbe für jeden Charakter.',
            ],
          },
        ],
      },
      {
        title: 'Extras am Tisch',
        goal: 'Kämpfe laufen flüssiger.',
        stages: [
          {
            number: 9,
            title: 'Zeigen, Figurenkarte und Zustände',
            items: [
              'Doppeltippen lässt ein Feld oder eine Figur auf allen Bildschirmen aufleuchten, Doppeltippen und Ziehen zeichnet einen Pfeil.',
              'Ein Tipp auf eine Figur zeigt eine Karte mit Bild, Name und Zuständen, bei einem Stapel alle Figuren darin.',
              'Zustände wie Liegend oder Vergiftet an Figuren, mit eigenen Symbolen.',
              'Eigene Zustände anlegen und ihr Symbol im gleichen Stil malen lassen.',
              'Die Spielleitung nimmt besiegte Figuren vom Feld und kann sie zurückholen.',
              'Ein Knopf, der die eigene Figur zeigt.',
              'Kurzes Vibrieren, wenn ein Zug bestätigt ist.',
            ],
          },
          {
            number: 10,
            title: 'Nebel, Zuschauen und gemeinsamer Tisch',
            items: [
              'Die Spielleitung verdeckt Teile der Karte und deckt sie im Kampf nach und nach auf.',
              'Verborgene Kreaturen, die nur die Spielleitung sieht, bis sie sie aufdeckt.',
              'Kreaturen mitten im Kampf auftauchen lassen.',
              'Ein Tablet in der Tischmitte zeigt die Karte für alle und folgt den Kämpfen von selbst.',
              'Beitreten per QR-Code, zum Mitspielen oder Zuschauen.',
              'Sehen, wer gerade dabei ist.',
              'Alle Charaktere vom Bildschirm in der Tischmitte aus ziehen.',
            ],
          },
        ],
      },
    ],
    later: {
      title: 'Danach',
      intro: 'Gute Ideen, die noch keiner Stufe zugeordnet sind.',
      groups: [
        {
          title: 'Mehr auf dem Spielfeld',
          items: [
            'Laufwege und Reichweite beim Ziehen.',
            'Ein Lineal in Metern und Flächen für Zauber: Kegel, Kugel, Linie und Würfel.',
            'Freihand zeichnen, Zustände auf Feldern.',
            'Trefferpunkte.',
          ],
        },
        {
          title: 'Die Sitzung leiten',
          items: ['Rückgängig für die Spielleitung.'],
        },
        {
          title: 'Spielen aus der Ferne',
          items: [
            'Würfeln für alle sichtbar, die Spielleitung auch verdeckt.',
            'Die Spielleitung schickt Bilder an alle oder an einzelne Spielende.',
          ],
        },
        {
          title: 'Kampagnenverwaltung',
          items: [
            'Charakterbögen, die mehr können als nur eine Figur.',
            'Eigene und gemeinsame Notizen.',
            'Gegenstände und das Inventar jedes Charakters.',
            'Ein Wissensarchiv mit NPCs, Orten, Fraktionen und Aufträgen, das die Spielleitung nach und nach freigibt.',
            'Rückblicke auf jede Sitzung.',
          ],
        },
      ],
    },
  },

  /** The Impressum. The provider's details come from the build (ImprintPage.tsx). */
  imprint: {
    title: 'Impressum',
    link: 'Impressum',
    legalBasis: 'Angaben gemäß § 5 DDG und § 18 Abs. 1 MStV',
    provider: 'Anbieter',
    contact: 'Kontakt',
    email: 'E-Mail:',
    missing: 'In dieser Version der App fehlen die Angaben zum Anbieter.',
    project: {
      title: 'Über dieses Projekt',
      body: "Oreana's Office ist ein privates Hobbyprojekt ohne kommerzielle Absicht. Die App ist nicht für die Allgemeinheit bestimmt: Ein Konto gibt es nur mit einer Einladung, für eine private D&D-Runde unter Freunden.",
    },
    trademarks: {
      title: 'Marken',
      body: 'Kein offizielles Produkt von Wizards of the Coast und nicht mit Wizards of the Coast verbunden. Dungeons & Dragons und D&D sind Marken von Wizards of the Coast LLC.',
    },
  },

  /**
   * The privacy policy (GDPR Art. 13). Each section's body is a list of paragraphs; a
   * nested list is a bullet list. Keep it in step with knowledge/decisions/legal-notice.md.
   */
  privacy: {
    title: 'Datenschutzerklärung',
    link: 'Datenschutz',
    intro:
      "Hier steht, welche Daten Oreana's Office verarbeitet, wozu und wie lange. Die App ist ein privates Hobbyprojekt für eine Runde unter Freunden: ohne Werbung, ohne Tracking, ohne Analyse-Werkzeuge. Daten werden nicht verkauft und nicht für andere Zwecke genutzt.",
    asOf: 'Stand: 24. November 2026',
    controller: {
      title: 'Verantwortlich',
      body: 'Für Fragen zum Datenschutz und um deine Rechte geltend zu machen, schreib an diese E-Mail-Adresse.',
      imprint: 'Alle Angaben stehen auch im Impressum.',
    },
    sections: [
      {
        title: 'Hosting und Server-Protokolle',
        body: [
          'Die App läuft bei Microsoft Azure: die Anwendung in einem Rechenzentrum in den Niederlanden, Datenbank, Dateien und Protokolle in Frankfurt am Main. Microsoft verarbeitet die Daten als Auftragsverarbeiter nach Art. 28 DSGVO, auf Grundlage seiner Datenschutzbedingungen für Onlinedienste (Data Protection Addendum).',
          'Beim Aufruf der App verarbeitet der Server technisch notwendig deine IP-Adresse, die aufgerufene Adresse und den Zeitpunkt, um die Seite auszuliefern. Die App legt keine Zugriffsprotokolle an. Sie protokolliert nur Warnungen und Fehler, und diese Protokolle werden nach 30 Tagen gelöscht.',
          'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse ist ein sicherer und funktionierender Betrieb.',
        ],
      },
      {
        title: 'Konto und Anmeldung',
        body: [
          'Ein Konto gibt es nur mit einer Einladung. Dafür speichert die App:',
          [
            'deine E-Mail-Adresse und deinen Anzeigenamen,',
            'dein Passwort, falls du eines festlegst, nur als sicheren Hash und nie im Klartext,',
            'wann du dich registriert hast und ob dein Konto mit Google verknüpft ist.',
          ],
          'Ohne E-Mail-Adresse kann die App kein Konto anlegen. Die Daten bleiben gespeichert, bis dein Konto gelöscht wird. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO: Sie sind nötig, damit du die App nutzen kannst.',
        ],
      },
      {
        title: 'Anmelden mit Google',
        body: [
          'Wenn du „Mit Google anmelden“ wählst, leitet dich die App zu Google weiter. Nach der Anmeldung übermittelt Google deine E-Mail-Adresse, ob Google sie bestätigt hat, deinen Namen und eine Kennung deines Google-Kontos. Der Name dient nur als Vorschlag für deinen Anzeigenamen; ein Profilbild übernimmt die App nicht.',
          'Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Dabei können Daten an Google LLC in den USA gehen, die nach dem EU-US Data Privacy Framework zertifiziert ist. Für die Anmeldung bei Google gilt zusätzlich die Datenschutzerklärung von Google. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Anmeldung mit Google ist freiwillig; ein Konto mit Passwort geht genauso.',
        ],
      },
      {
        title: 'Was du in der App anlegst',
        body: [
          'Kampagnen, Charaktere, Karten, Begegnungen, Sitzungen, Kreaturen und Bilder speichert der Server, damit alle in der Runde sie sehen und bespielen können. Sehen können sie nur Mitglieder der jeweiligen Kampagne.',
          'Hochgeladene Bilder speichert der Server neu ab und entfernt dabei Metadaten wie den Aufnahmeort. Lade Fotos von anderen Menschen nur mit deren Einverständnis hoch.',
          'Die Inhalte bleiben gespeichert, solange es die Kampagne gibt. Bilder bewahrt die App als Versionen auf, auch wenn ein anderes ausgewählt ist. Löscht die Spielleitung eine archivierte Karte, löscht die App auch deren Hintergrundbilder, soweit keine andere Karte und kein Kampf sie noch zeigt. Auf Anfrage per E-Mail werden Bilder gelöscht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.',
        ],
      },
      {
        title: 'Bilder mit KI',
        body: [
          'Karten-Hintergründe, Kreatur-Icons und Charakter-Porträts malt ein Bildmodell bei Microsoft Foundry (Microsoft Azure). Dafür gehen an Microsoft:',
          [
            'die Beschreibung, die du dazu schreibst, etwa Szene, Stimmung und Licht oder Name und Aussehen,',
            'bei Karten eine Skizze des Rasters,',
            'beim Umgestalten eines Porträts das hochgeladene Bild.',
          ],
          'Microsoft verarbeitet diese Daten als Auftragsverarbeiter und nutzt sie nicht zum Training von Modellen. Das Bildmodell ist weltweit bereitgestellt („Global“). Eine Anfrage kann deshalb in einem Rechenzentrum außerhalb der EU verarbeitet werden, zum Beispiel in den USA. Dauerhaft gespeichert wird dort nichts. Für solche Übermittlungen gelten die EU-Standardvertragsklauseln aus Microsofts Datenschutzbedingungen, und Microsoft ist nach dem EU-US Data Privacy Framework zertifiziert.',
          'Hält Microsofts Missbrauchsschutz eine Anfrage für möglicherweise missbräuchlich, kann Microsoft sie in der EU (Schweden) speichern und von eigenen Beschäftigten im Europäischen Wirtschaftsraum prüfen lassen. Schreib deshalb keine persönlichen Daten in die Beschreibungen. Die fertigen Bilder speichert die App wie andere Inhalte. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.',
        ],
      },
      {
        title: 'Zauberkarten mit KI',
        body: [
          'Beim Anlegen eines Zaubers „Nach Name“ oder „Aus Foto“ schreibt ein Textmodell bei Microsoft Foundry (dieselbe Azure-Ressource wie das Bildmodell) die deutsche Karte; im Bildstudio schlägt es mit „Vorschlagen“ ein Motiv vor. Dafür gehen an Microsoft:',
          [
            'der eingegebene Name des Zaubers,',
            'der Text der Wiki-Seite des Zaubers, die der Server dafür von dnd2024.wikidot.com abruft (dabei gehen keine Daten über dich an das Wiki),',
            'beim Anlegen aus einem Foto das Foto der Buchseite, verkleinert,',
            'beim Vorschlagen eines Motivs der Text der Karte, ihre bisherigen Motive und die Notizen zur Variante.',
          ],
          'Für das Textmodell gilt dasselbe wie für das Bildmodell: Microsoft nutzt die Daten nicht zum Training, es ist weltweit bereitgestellt („Global“), und der Missbrauchsschutz kann auffällige Anfragen in der EU speichern. Fotografiere deshalb nur die Buchseite, keine Menschen. Das Foto speichert die App nicht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.',
        ],
      },
      {
        title: 'Cookies und Speicher im Browser',
        body: [
          'Die App setzt ein einziges eigenes Cookie, „oreana.auth“. Es hält dich angemeldet, gilt bis zu 180 Tage, verlängert sich bei Benutzung und wird beim Abmelden gelöscht. Während einer Anmeldung mit Google kommen kurzlebige Cookies dazu, die die Anmeldung vor Missbrauch schützen.',
          'Im Speicher deines Browsers (Local Storage, IndexedDB und Cache) legt die App ab, was sie auf deinem Gerät braucht:',
          [
            'wer zuletzt auf diesem Gerät angemeldet war, damit die Karten auch offline aufgehen,',
            'Karten und Änderungen, die noch nicht mit dem Server abgeglichen sind,',
            'deine letzten Würfe und Einstellungen wie das Vibrieren,',
            'die App selbst und schon geladene Bilder, damit sie schnell und offline startet.',
          ],
          'Diese Daten bleiben auf deinem Gerät und gehen nur an den Server, wenn du sie abgleichst. Du kannst sie jederzeit in den Einstellungen deines Browsers löschen.',
          'All das ist für die App unbedingt erforderlich und braucht deshalb keine Einwilligung (§ 25 Abs. 2 Nr. 2 TDDDG). Cookies für Tracking oder Werbung gibt es nicht.',
        ],
      },
      {
        title: 'Keine weiteren Dienste',
        body: [
          'Schriften und alle anderen Dateien kommen vom eigenen Server. Die App bindet keine Inhalte von Dritten ein, nutzt keine Analyse-Werkzeuge und verschickt keine E-Mails. Eine automatisierte Entscheidungsfindung oder ein Profiling findet nicht statt.',
        ],
      },
      {
        title: 'Deine Rechte',
        body: [
          'Du hast das Recht auf:',
          [
            'Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),',
            'Berichtigung falscher Daten (Art. 16 DSGVO),',
            'Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO),',
            'Datenübertragbarkeit (Art. 20 DSGVO),',
            'Widerspruch gegen die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO).',
          ],
          'Schreib dafür einfach eine E-Mail an die Adresse oben. Wenn du dein Konto löschen möchtest, werden dein Konto und deine Inhalte gelöscht.',
          'Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel bei der in deinem Bundesland.',
        ],
      },
    ],
  },

  landing: {
    navLabel: 'Bereiche der Seite',
    signIn: 'Anmelden',
    roadmap: 'Roadmap',
    hero: {
      kicker: 'Digitale D&D Battlemaps',
      tagline: 'Dein digitaler Dungeon Crawl Companion',
      body: 'Deine Spielleiter*in plant und erstellt die Encounter für deine nächste Session. Du und deine Party können deine Charakter auf dem eigenen Gerät steuern. Nie wieder zu kleine Kästchen für eure Figuren.',
      howItWorks: "So geht's",
      inviteOnly:
        'Dies ist eine private App für D&D Abenteuer und nicht für die Allgemeinheit bestimmt. Zum Registrieren benötigst du eine Einladung vom Admin',
      worksOnLabel: 'Spiel so wie du willst',
      worksOn: ['Handy', 'Tablet', 'Laptop', 'Spectator Device', 'Zentraler Bildschirm'],
      scroll: 'Weiter',
    },
    steps: {
      nav: "So geht's",
      kicker: 'Bring deine Ideen auf den Tisch',
      title: 'Encounter erstellen',
      tabsLabel: '',
      detailsLabel: '',
      items: [
        {
          key: 'sketch',
          name: 'Skizzieren',
          lead: 'Erstelle eine grobe Version deiner Karte.',
          body: 'Die Spielleitung erstellt eine neue Karte und malt Boden, Wände, Wasser und schwieriges Gelände hinein. Danach folgen Objekte, Ein- und Ausgänge und Terrain. Dafür musst du nicht einmal Online sein. Funktioniert also sogar beim Zugfahren.',
          details: [
            '(Fast) so viel Platz wie du brauchst - bis zu 40x40 Felder.',
            'Objektkatalog für so viele Details wie du willst.',
            'Intuitiver Mapeditor für einfache und schnelle Bearbeitung.',
            'Kreaturen platzieren und Überraschungen planen.',
          ],
        },
        {
          key: 'paint',
          name: 'Malen lassen',
          lead: 'Oreana zaubert aus der Skizze eine Karte.',
          body: 'Basierend auf deiner Skizze erstellt die App einen Hintergrund, Feld für Feld passend zum Raster. Szenerie und Vibe folgen dabei deiner Vision. „Mehr Nebel in der Schlucht“? Kein Problem. Änderungswünsche einfach eingeben.',
          details: [
            'Erzeuge mehrere Varianten und wähle die beste.',
            'Erwecke Kreaturen mit Bildern zum Leben.',
            'Lass deine Party mit Porträts glänzen.',
            'Kein Geld mehr für Illustrationen? Kein Problem, geht auch ohne.',
          ],
        },
        {
          key: 'play',
          name: 'Spielen',
          lead: 'Lass die Party auf deine Karten los.',
          body: 'Die Spieler können Züge auf ihrem eigenen Gerät ausführen. Figur antippen, Ziel wählen, bestätigen: Jeder sieht den Zug sofort. Die Spielleitung zieht die Monster. Auf Wunsch bringt Oreana euch sogar eure Würfel mit.',
          details: [
            'Alle können Züge auf ihrem eigenen Gerät ausführen.',
            'Teile deine Pläne mit allen, auch wenn ihr nicht an einem Tisch sitzt.',
            'Lass deine Gegner bluten - und zeige es allen mit Statusmarkern.',
            'Zu wenig W6? Keine Sorge, wir haben genug Würfel parat.',
          ],
        },
      ],
    },
    map: {
      nav: 'Die Karte',
      kicker: 'Erwecke deine Karte zum Leben',
      title: 'Karte verschönern',
      body: 'Links deine Skizze, wie du sie im Editor erstellst. Rechts das Bild, das daraus gemalt wurde. Zieh den Regler und vergleiche.',
      note: 'Das Bild ist nur Schmuck: Wege, Wände und Terrain kommen immer aus dem Raster. Ohne Bild bleibt die gezeichnete Karte, und der Kampf ist trotzdem spielbar.',
      before: 'Skizziert',
      after: 'Gemalt',
      slider: 'Vergleich zwischen gezeichneter und gemalter Karte',
      beforeAlt:
        'Die skizzierte Karte einer fast verlassenen Gruft: graue Böden, dunkle Wände und blaues Wasser im Raster.',
      afterAlt:
        'Dieselbe Gruft als gemaltes Bild: feuchte Steinplatten, schwarzes Wasser, Fackeln und ein Altar mit Kerzen.',
      caption: 'Alte Gruft · 24\u00a0×\u00a016 Felder · 36\u00a0×\u00a024\u00a0m',
    },
    creatures: {
      nav: 'Kreaturen',
      kicker: 'Nie wieder generische Tokens',
      title: 'Feindbilder erschaffen',
      intro:
        'Jede Kreaturenart bekommt ein gemaltes Symbol. So können die Spieler sie sofort erkennen und unterscheiden, auch wenn sie nicht am Tisch sitzen. Über den Verlauf einer Kampagne wächst dein Bestiarium.',
      pickLabel: 'Kreatur wählen',
      size: 'Größe',
      speed: 'Bewegung',
      token: 'Auf dem Feld',
      onBoard: 'Im Kampf',
      picture: 'Bild',
      pictureText: 'Gemalt auf Wunsch, im Stil des ganzen Bestiariums.',
      items: [
        {
          key: 'goblin',
          name: 'Goblin-Boss',
          epithet: 'Anführer der Bande',
          body: 'Seinen Platz an der Spitze hat er sich mit dem Messer erkämpft, und er verteidigt ihn bis aufs Blut. Wo er hinzeigt, stürmt die Bande hin. Er selbst bleibt lieber in der zweiten Reihe.',
          size: 'Klein · 1 Feld',
          speed: '6 Felder · 9 m',
          onBoard: 'Goblin-Boss, Goblin 1, Goblin 2\u00a0… Die Nummern zählt die App von selbst.',
        },
        {
          key: 'owlbear',
          name: 'Eulenbär',
          epithet: 'Schrecken des Waldes',
          body: 'Halb Bär, halb Eule und durch und durch schlechte Laune. Sein Schrei hallt nachts durch den Wald, und wer ihn hört, hat meist nur noch Zeit für einen letzten Zug.',
          size: 'Groß · 2 × 2 Felder',
          speed: '8 Felder · 12 m',
          onBoard: 'Belegt vier Felder - ein gefiederter Koloss.',
        },
        {
          key: 'lich',
          name: 'Lich',
          epithet: 'Herr der Gruft',
          body: 'Er hat den Tod überlistet und wartet seitdem tief unten in seiner Gruft. Seine Geduld ist endlos, und seine Macht ist es beinahe auch.',
          size: 'Mittelgroß · 1 Feld',
          speed: '6 Felder · 9 m',
          onBoard: 'Verängstigt, Vergiftet, Verhext: Zustände hängen als Symbole an der Figur.',
        },
      ],
    },
    table: {
      nav: 'Am Tisch',
      kicker: "Oreana's Office",
      title: 'Am Tisch',
      previous: 'Zurück',
      next: 'Weiter',
      items: [
        { key: 'live', title: 'Live', text: 'Jeder Zug sofort auf allen Handys.' },
        { key: 'distance', title: 'In Metern', text: 'Wie weit ein Zug war, auf 1,5 m genau.' },
        { key: 'ping', title: 'Zeigen', text: 'Doppeltippen leuchtet auf allen Bildschirmen.' },
        { key: 'arrow', title: 'Pfeile', text: 'Zeigen, wohin es als Nächstes geht.' },
        { key: 'status', title: 'Zustände', text: 'Liegend, vergiftet, verhext, mit Symbol.' },
        { key: 'card', title: 'Figurenkarte', text: 'Ein Tipp zeigt Bild, Name und Zustände.' },
        { key: 'dice', title: 'Würfelschale', text: 'Würfeln, ohne den Kampf zu verlassen.' },
        { key: 'undo', title: 'Rückgängig', text: 'Den eigenen letzten Zug zurücknehmen.' },
        { key: 'offline', title: 'Offline', text: 'Karten bauen, ganz ohne Internet.' },
        { key: 'install', title: 'Als App', text: 'Auf dem Handy installieren.' },
      ],
    },
    finale: {
      title: 'Die Runde wartet!',
      body: 'Registrieren geht nur mit einem Einladungslink. Frag deine Spielleitung danach, oder melde dich an, wenn du schon ein Konto hast.',
    },
    footer: 'Gebaut für eine Runde unter Freunden.',
    unofficial:
      'Inoffizielles Fan-Projekt, nicht mit Wizards of the Coast verbunden. Dungeons & Dragons und D&D sind Marken von Wizards of the Coast LLC.',
  },

  roles: {
    dm: 'Spielleitung',
    player: 'Spieler',
  } satisfies Record<CampaignRole, string>,

  campaign: {
    back: 'Alle Kampagnen',
    membersTitle: 'Mitglieder',
    promote: 'Zur Spielleitung machen',
    defaultDm: 'Standard-Spielleitung',
    joinCodeTitle: 'Beitrittscode',
    joinCodeBody: 'Mit diesem Code treten andere der Kampagne bei.',
    joinCodeShareTitle: (name: string) => `Beitrittscode für ${name}`,
    replaceJoinCode: 'Neuen Code erstellen',
    replaceJoinCodeNote: 'Der alte Code funktioniert danach nicht mehr.',
    /** The `dm` members' panel for the home page's card (knowledge/domain/campaign.md). */
    cardTitle: 'Titelbild und Beschreibung',
    name: 'Name',
    description: 'Beschreibung',
    descriptionHint:
      'Ein, zwei Sätze für die Karte auf der Startseite, höchstens 300 Zeichen. Daraus wird auch das Titelbild gemalt.',
    saving: 'Die Änderungen an der Kampagne werden gespeichert…',
    coverTitle: 'Titelbild',
    generateCover: 'Titelbild erzeugen',
    regenerateCover: 'Neues Titelbild erzeugen',
    coverNeedsDescription:
      'Schreib erst eine Beschreibung und speichere sie, dann kann ein Titelbild erzeugt werden.',
    coverNoneHint: 'Ohne eigenes Titelbild zeigt die Karte auf der Startseite ein Standardbild.',
    coverRejected:
      'Das Bildmodell hat dieses Bild abgelehnt. Versuch es mit einer anderen Beschreibung.',
    /** The cover's alt text, e.g. "Titelbild von Die Rabenküste". */
    coverAlt: (name: string) => `Titelbild von ${name}`,
    /** The pencil on the cover that opens the panel above. */
    editCard: 'Titelbild und Beschreibung bearbeiten',
    /** The `dm` members' maps and bestiary (knowledge/features/campaign-page.md). */
    prepKicker: 'Hinter dem Schirm',
    prepTitle: 'Vorbereitung',
  },

  characters: {
    kicker: 'Die Gefährten',
    title: 'Charaktere',
    /** The label over the viewer's own character's card. */
    mine: 'Dein Charakter',
    empty: 'Noch keine Charaktere.',
    add: 'Neuer Charakter',
    /** Taking a character from another campaign (knowledge/features/character-import.md). */
    import: {
      /** The tile beside "Neuer Charakter", and the page's title. */
      title: 'Charakter übernehmen',
      kicker: 'Aus deinen anderen Kampagnen',
      intro:
        'Übernimm einen deiner Charaktere aus einer anderen Kampagne. Texte, Größe, Farbe und Porträt werden kopiert; danach sind beide unabhängig, und was du hier änderst, bleibt in der anderen Kampagne, wie es war.',
      empty: 'In deinen anderen Kampagnen hast du keine Charaktere.',
      button: 'Übernehmen',
      /** Accessible name of a card's button, e.g. "Thorin übernehmen". */
      buttonLabel: (name: string) => `${name} übernehmen`,
      /** On a card whose name one of the viewer's characters here already has. */
      alreadyHere: 'Gibt es hier schon',
    },
    name: 'Name',
    size: 'Größe',
    /** The facts under the name on a character's page; species and age are free text. */
    characterClass: (count: number) => (count > 1 ? 'Klassen' : 'Klasse'),
    /** A character's classes from the 2024 Player's Handbook (knowledge/domain/character.md). */
    classes: {
      title: 'Klassen',
      hint: 'Aus dem Spielerhandbuch 2024. Mehrere Klassen für Multiklassen, die erste ist die, mit der der Charakter begonnen hat. Eine Unterklasse gibt es ab Stufe 3.',
      none: 'Noch keine Klasse.',
      className: 'Klasse',
      level: 'Stufe',
      subclass: 'Unterklasse',
      noSubclass: 'Keine',
      subclassFrom: 'ab Stufe 3',
      addFirst: 'Klasse wählen',
      add: '+ Weitere Klasse',
      removeShort: 'Entfernen',
      remove: (name: string) => `${name} entfernen`,
      total: (level: number) => `Charakterstufe ${level}`,
      tooHigh: (level: number) => `Zusammen Stufe ${level}: höchstens 20 gehen.`,
    },
    species: 'Spezies',
    age: 'Alter',
    owner: (name: string) => `Gehört ${name}`,
    /** The DM's field for whom a character belongs to (knowledge/domain/character.md). */
    ownerField: 'Gespielt von',
    ownerHint: 'Für eine Sitzung kann die Spielleitung den Charakter weitergeben.',
    appearance: 'Aussehen',
    appearanceHint: 'Kurze Beschreibung, aus der ein Porträt gemalt werden kann.',
    /** The ring colour (knowledge/domain/character.md): a hex code, or empty for the default. */
    color: {
      label: 'Farbe auf dem Brett',
      invalid: 'Ein Farbcode ist # und sechs Zeichen aus 0–9 und a–f, etwa #4da3ff.',
      /** The "+" swatch that opens the hex field. */
      addCustom: 'Eigene Farbe',
      custom: 'Eigener Farbcode',
      automaticHint: 'Automatisch nach Reihenfolge gewählt.',
      reset: 'Farbe nach Reihenfolge wählen',
      /** Names of the default ring colours, in the order of CHARACTER_RINGS. */
      swatches: ['Blau', 'Grün', 'Orange', 'Lila', 'Türkis', 'Pink', 'Zitronengelb', 'Weiß'],
      pick: (name: string) => `Farbe ${name}`,
    },
    /** The alt text of a character's picked portrait, e.g. "Porträt: Brom". */
    portraitAlt: (name: string) => `Porträt: ${name}`,
    /** The portrait part of a character's page in edit mode (knowledge/features/token-icons.md). */
    portrait: {
      title: 'Porträt',
      help: 'Lade ein Bild hoch oder lass eins aus Aussehen, Hintergrund und Persönlichkeit malen. Die Figur auf dem Brett zeigt das ausgewählte Bild.',
      generate: 'Porträt erzeugen',
      regenerate: 'Neues Porträt erzeugen',
      needsAppearance: 'Beschreib oben das Aussehen, dann lässt sich ein Porträt erzeugen.',
      saving: 'Die Änderungen am Charakter werden gespeichert…',
    },
    /** /kampagnen/:id/charaktere/:characterId (knowledge/features/character-page.md). */
    page: {
      open: (name: string) => `${name} ansehen`,
      back: 'Zur Kampagne',
      unknownTitle: 'Charakter nicht gefunden',
      unknownBody: 'Diesen Charakter gibt es in der Kampagne nicht (mehr).',
      edit: (name: string) => `${name} bearbeiten`,
      portraitAfterSave:
        'Ein Porträt lässt sich erzeugen oder hochladen, sobald der Charakter gespeichert ist.',
      /** The sentence under the portrait on the campaign page's card. */
      tagline: {
        label: 'Kurzer Satz',
        hint: 'Steht unter dem Porträt auf der Kampagnenseite.',
      },
      /** Over the portrait pictures, in edit mode. */
      portraitHint:
        'Nutzt den aktuellen Text aus den Feldern; Ungespeichertes wird dabei gespeichert.',
      /** The texts about a character, in reading order. */
      sections: {
        appearance: {
          title: 'Aussehen',
          hint: 'Wie die Figur aussieht. Daraus wird das Porträt gemalt.',
        },
        background: {
          title: 'Hintergrund',
          hint: 'Woher die Figur kommt und was sie erlebt hat. Fließt ins Porträt ein.',
        },
        personality: {
          title: 'Persönlichkeit',
          hint: 'Wie die Figur ist und auftritt. Fließt ins Porträt ein.',
        },
        bonds: {
          title: 'Verbindungen',
          hint: 'Zu Menschen und Orten. Das lesen die anderen Spieler; ins Porträt fließt es nicht ein.',
        },
      },
    },
  },

  /** What the sheet pages of characters and creature types share (src/components/sheet.tsx). */
  sheet: {
    /** The labelled button by the name; its accessible name says what it edits. */
    editButton: 'Bearbeiten',
    /** In the bar that sticks to the bottom while editing. */
    unsaved: 'Ungespeicherte Änderungen',
    saveChanges: 'Änderungen speichern',
    leave: 'Ungespeicherte Änderungen gehen verloren. Die Seite trotzdem verlassen?',
    empty: 'Noch nichts eingetragen.',
    /** Under each text's box: what the text may contain. */
    markdownHint: 'Formatierung: **fett**, *kursiv*, „- “ für Listen.',
  },

  sizes: {
    tiny: 'Winzig',
    small: 'Klein',
    medium: 'Mittelgroß',
    large: 'Groß',
    huge: 'Riesig',
    gargantuan: 'Gigantisch',
  } satisfies Record<CreatureSize, string>,

  board: {
    /** Accessible name of the board; the name is the encounter's. */
    label: (name: string) => `Kampfkarte: ${name}`,
    /** Zooms out until the whole map fits on the screen. */
    fit: 'Ganze Karte',
    /** `meters` is already formatted, e.g. "1,5 m". */
    elevation: (meters: string) => `Höhe ${meters}`,
    /** The other tokens on a tapped token's cell, e.g. "Auch hier: Goblin 1, Brom". */
    alsoHere: (labels: string) => `Auch hier: ${labels}`,
    terrain: {
      void: 'Abgrund',
      floor: 'Boden',
      difficult: 'Schwieriges Gelände',
      water: 'Wasser',
      wall: 'Wand',
    } satisfies Record<import('../api/types').Terrain, string>,
    entranceKinds: {
      entrance: 'Eingang',
      exit: 'Ausgang',
      both: 'Ein- und Ausgang',
    } satisfies Record<import('../api/types').LayoutEntrance['kind'], string>,
    /** An entrance cell, e.g. "Eingang: Waldweg". */
    entrance: (kind: string, label: string) => (label ? `${kind}: ${label}` : kind),
  },

  sessions: {
    title: 'Sitzungen',
    empty: 'Noch keine Sitzungen.',
    add: 'Neue Sitzung',
    titleLabel: 'Titel',
    titlePlaceholder: 'z. B. Sitzung 12 – Die Hängebrücke',
    date: 'Datum',
    dm: 'Spielleitung',
    defaultDm: (name: string) => `Standard (${name})`,
    dmName: (name: string) => `Spielleitung: ${name}`,
    activate: 'Starten',
    end: 'Beenden',
    /** Makes an ended session run again (knowledge/domain/session.md, "Continuing"). */
    continue: 'Fortsetzen',
    /** Under "Fortsetzen" when ending the session cut a fight off. */
    continueResumes: (name: string) =>
      `„${name}“ wurde mit der Sitzung unterbrochen und läuft dann weiter, alle Figuren stehen, wo sie waren.`,
    changeDm: 'Spielleitung wechseln',
    applyDm: 'Übernehmen',
    // The campaign page's list.
    runningTitle: 'Läuft gerade',
    plannedTitle: 'Geplant',
    /** The collapsed part with ended sessions, e.g. "Beendet (3)". */
    endedTitle: (count: number) => `Beendet (${count})`,
    fights: (count: number) => (count === 1 ? '1 Kampf' : `${count} Kämpfe`),
    noFights: 'Noch keine Kämpfe geplant.',
  },

  /** /kampagnen/:id/sitzungen/:sessionId (knowledge/features/session-planning.md). */
  sessionPage: {
    back: 'Zur Kampagne',
    /** Who plays which character in this session (knowledge/domain/session.md). */
    players: {
      title: 'Wer spielt wen',
      help: 'Fehlt jemand, gib den Charakter für diese Sitzung jemand anderem. Danach spielt ihn wieder, wem er gehört.',
      playedBy: (name: string) => `Gespielt von ${name}`,
      /** Shown when the session DM handed the character to someone else. */
      handedOver: (owner: string) => `Nur in dieser Sitzung, sonst ${owner}`,
      field: (character: string) => `Wer spielt ${character}?`,
      /** The option that gives the character back to its owner. */
      ownerOption: (owner: string) => `${owner} (wie in der Kampagne)`,
    },
    /** Links back to the session page, e.g. from the import and the setup screen. */
    toSession: 'Zur Sitzung',
    notFoundTitle: 'Diese Sitzung gibt es hier nicht',
    notFoundBody: 'Sie gehört zu einer anderen Kampagne, oder der Link stimmt nicht.',
    editDetails: 'Titel und Datum ändern',
    fightsTitle: 'Kämpfe',
    empty:
      'Noch keine Kämpfe. Füge einen hinzu: auf einer vorhandenen Karte, einer Kopie oder einer neuen.',
    addFight: 'Kampf hinzufügen',
    importMap: 'Karte importieren',
    /** The collapsed part with archived fights, e.g. "Archiviert (1)". */
    archived: (count: number) => `Archiviert (${count})`,
    /** A fight made on this device and not on the server yet. */
    localOnly: 'Nur auf diesem Gerät',
    openEditor: 'Bearbeiten',
    /** Accessible names of a row's buttons, which repeat for every fight. */
    openEditorLabel: (name: string) => `${name} bearbeiten`,
    moveLabel: (name: string) => `${name} verschieben`,
    archiveLabel: (name: string) => `${name} archivieren`,
    restoreLabel: (name: string) => `${name} zurückholen`,
    move: 'Verschieben',
    archive: 'Archivieren',
    restore: 'Zurückholen',
    misplaced: 'Eine Kreatur steht auf der geänderten Karte nicht mehr gültig.',
    moveTitle: (name: string) => `„${name}“ verschieben`,
    moveHelp:
      'In welche Sitzung soll der Kampf? Angeboten werden die geplanten und laufenden, die du leitest.',
    moveNoTarget:
      'Du leitest keine andere geplante oder laufende Sitzung. Lege auf der Kampagnenseite eine an.',
    moveTo: 'Hierhin',
    /** After a move, archive or restore that the server didn't take. */
    notSynced:
      'Auf diesem Gerät gespeichert, aber noch nicht synchronisiert. Schau in den Synchronisierungsstatus.',
    // Hints that explain missing buttons.
    startWhenRunning: 'Bereite Kämpfe startest du hier, sobald die Sitzung läuft.',
    endedHint:
      'Diese Sitzung ist beendet. Setze sie fort, um weiterzuspielen oder Kämpfe hinzuzufügen.',
    otherDm: (name: string) => `${name} leitet diese Sitzung und bereitet ihre Kämpfe vor.`,
    playerHint:
      'Die Spielleitung bereitet die Kämpfe vor. Sobald einer läuft, geht es hier hinein.',
    playerEnded: 'Diese Sitzung ist beendet.',
  },

  /** "Kampf hinzufügen" on the session page (knowledge/features/session-planning.md). */
  addFight: {
    title: 'Kampf hinzufügen',
    name: 'Name des Kampfs',
    namePlaceholder: 'Leer lassen: wie die Karte',
    choices: {
      existing: 'Vorhandene Karte',
      copy: 'Karte kopieren',
      fresh: 'Neue Karte',
    },
    existingHelp:
      'Der Kampf nutzt diese Karte. Änderungen an ihr gelten für alle Kämpfe darauf, die noch nicht gelaufen sind.',
    copyHelp: 'Eine Kopie nur für diesen Kampf: Änderungen daran betreffen keine anderen Kämpfe.',
    freshHelp:
      'Eine leere Karte. Der Editor öffnet sich zum Zeichnen, der Kampf ist in seinem Menü „Begegnungen“.',
    pick: 'Auswählen',
    /** How many planned fights already use a map. */
    usedBy: (count: number) =>
      count === 1 ? 'In 1 geplanten Kampf' : `In ${count} geplanten Kämpfen`,
    noMaps:
      'Diese Kampagne hat auf diesem Gerät noch keine Karten. Lege eine neue an, oder synchronisiere, um die Karten vom Server zu holen.',
    narrow:
      'Kämpfe bereitest du im Karteneditor vor. Öffne die Sitzung dafür auf einem größeren Bildschirm.',
    create: 'Anlegen und öffnen',
  },

  sessionStatus: {
    planned: 'Geplant',
    active: 'Läuft',
    ended: 'Beendet',
  } satisfies Record<SessionStatus, string>,

  encounterStatus: {
    draft: 'Entwurf',
    ready: 'Bereit',
    active: 'Läuft',
    ended: 'Vorbei',
    // Inline import keeps the shared import line untouched for parallel lanes.
  } satisfies Record<import('../api/types').EncounterStatus, string>,

  encounters: {
    /** Grid size in squares, then meters, e.g. "20 × 12 Felder (30 m × 18 m)". */
    gridSize: (width: number, height: number, widthMeters: string, heightMeters: string) =>
      `${width} × ${height} Felder (${widthMeters} × ${heightMeters})`,
    creatures: (count: number) => (count === 1 ? '1 Kreatur' : `${count} Kreaturen`),
    setUp: 'Aufstellen und starten',
    oneAtATime:
      'In der laufenden Sitzung läuft schon ein Kampf. Beende ihn, bevor du den nächsten startest.',
    toFight: 'Zum Kampf',
    running: 'Kampf läuft',
    end: 'Kampf beenden',
    endQuestion: 'Kampf für alle beenden?',
    endConfirm: 'Ja, beenden',
    back: 'Zur Kampagne',
    overTitle: 'Dieser Kampf ist vorbei',
    overBody:
      'Die Spielleitung hat ihn beendet. Auf der Kampagnenseite siehst du, wie es weitergeht.',
    notRunningTitle: 'Dieser Kampf läuft gerade nicht',
    notRunningBody:
      'Er hat noch nicht begonnen, ist schon vorbei, oder der Link stimmt nicht. Auf der Kampagnenseite siehst du den laufenden Kampf.',

    import: {
      title: 'Karte importieren',
      samplesTitle: 'Beispielkarten',
      samplesBody: 'Fertige Karten mit Gegnern, gut zum Ausprobieren.',
      sampleSize: (width: number, height: number) => `${width} × ${height} Felder`,
      sampleNames: {
        'gorge-crossing': 'Schluchtübergang',
        crypt: 'Alte Gruft',
        'river-ford': 'Furt am Fluss',
        'open-field': 'Weite Ebene',
      },
      fileTitle: 'Eigene Datei',
      fileBody: 'Eine Kartendatei im JSON-Format, wie sie die Beispielkarten nutzen.',
      fileLabel: 'Datei wählen',
      fileDrop: 'oder hierher ziehen',
      importing: (name: string) => `${name} wird importiert…`,
      unreadable: 'Diese Datei lässt sich nicht lesen. Ist es wirklich eine JSON-Datei?',
      notAMap: 'Diese Datei ist keine Kartendatei.',
      /** Where in the file the server found the problem; `place` comes from `field`. */
      where: (place: string) => `Stelle in der Datei: ${place}`,
      field: {
        name: 'Name der Karte',
        width: 'Breite',
        height: 'Höhe',
        scene: 'Szene',
        vibe: 'Stimmung',
        lighting: 'Licht',
        layout: 'Layout',
        schemaVersion: 'Version des Layouts',
        cell: (n: number) => `Feld ${n} in der Liste der Felder`,
        feature: (n: number) => `Objekt ${n} in der Liste der Objekte`,
        entrance: (n: number) => `Eingang ${n} in der Liste der Ein- und Ausgänge`,
        creature: (n: number) => `Kreatur ${n} in der Liste der Kreaturen`,
      },
    },

    setup: {
      title: (name: string) => `Aufstellen: ${name}`,
      charactersTitle: 'Wer kämpft mit?',
      noCharacters: 'Die Kampagne hat noch keine Charaktere.',
      takesPart: (name: string) => `${name} kämpft mit`,
      placed: 'Steht',
      notPlaced: 'Noch nicht aufgestellt',
      pickCharacter:
        'Hake die Charaktere an, die mitkämpfen, und tippe einen an, um ihn aufzustellen.',
      pickCell: (name: string) => `Tippe auf ein markiertes Feld, um ${name} dorthin zu stellen.`,
      noRoom: (name: string) => `Für ${name} ist dort kein Platz.`,
      autoPlace: 'Automatisch aufstellen',
      autoPlaceFull: 'Für einige Charaktere ist kein freier Platz mehr.',
      start: 'Kampf starten',
      noneTicked: 'Hake mindestens einen Charakter an.',
      unplaced: (names: string) => `Noch nicht aufgestellt: ${names}`,
      /** The server rejected one character; `name` is that character. */
      concerns: (name: string) => `Betrifft: ${name}`,
      notSessionDm: 'Diesen Kampf startet die Spielleitung der laufenden Sitzung.',
      notReady: 'Dieser Kampf läuft schon oder ist vorbei.',
    },
  },

  /** The live table on the fight page: moving tokens, undo and the connection. */
  table: {
    /** The connection indicator in the top bar; visible text only while not connected. */
    status: {
      connecting: 'Verbinde…',
      connected: 'Verbunden',
      reconnecting: 'Verbindung weg – verbinde neu…',
      offline: 'Offline – Bewegen geht gerade nicht',
      paused: 'Pausiert',
      idle: 'Pausiert – tippe, um weiterzuspielen',
      // Inline import keeps the shared import line untouched for parallel lanes.
    } satisfies Record<import('../table/connection').TableStatus, string>,
    /** A token is selected; `name` is its label. */
    pickTarget: (name: string) => `${name}: Tippe auf das Feld, auf das die Figur soll.`,
    /** The preview is shown. */
    confirmHint: (name: string) => `${name} hierhin? Tippe noch einmal darauf zum Bestätigen.`,
    confirm: 'Hierhin',
    cancel: 'Abbrechen',
    undo: 'Rückgängig',
    invalidTarget: 'Dort kann die Figur nicht stehen. Wähle ein anderes Feld.',
    movingOff: 'Ohne Verbindung zum Tisch lassen sich keine Figuren bewegen.',
    /** The move got no answer (the connection broke); the token is back. */
    moveFailed: 'Der Zug ist nicht angekommen. Die Figur steht wieder auf ihrem Feld.',
    undoFailed: 'Das Rückgängigmachen ist nicht angekommen. Versuch es bitte noch einmal.',
  },

  /** Pings and arrows on the board (stage 9, lane: board renderer). */
  pings: {
    /** Shown at the bottom of the board the first time on a device, until closed or used. */
    hint: 'Doppeltippen: zeigen · Doppeltippen und ziehen: Pfeil',
    closeHint: 'Hinweis schließen',
    /** The person's own name on their pings when the board doesn't list them. */
    me: 'Ich',
    /** A marker at the screen's edge for a ping out of view; tapping it pans there. */
    marker: (name: string) => `Zur Markierung von ${name}`,
    /** Read out by screen readers as pings arrive. */
    announceCell: (name: string) => `${name} zeigt auf ein Feld`,
    announceToken: (name: string, label: string) => `${name} zeigt auf ${label}`,
    announceArrow: (name: string) => `${name} zeigt einen Weg`,
    /** A double tap while the table isn't connected: pings are off, like moving. */
    offline: 'Ohne Verbindung zum Tisch lässt sich nichts zeigen.',
  },

  /** "Meine Figur" and the "Vibrieren" switch (stage 9, lane: board renderer). */
  playerExtras: {
    myCharacter: 'Meine Figur',
    /** The button is off: none of the person's characters is on the board. */
    notOnBoard: 'Deine Figur ist nicht in diesem Kampf',
    vibrateTitle: 'Vibrieren',
    vibrate: 'Kurz vibrieren, wenn ein Zug angekommen ist',
    vibrateHint: 'Gilt nur für dieses Gerät.',
  },

  /** The dice tray (src/dice, knowledge/features/dice-tray.md). Dice are written W4 … W100. */
  dice: {
    open: 'Würfeln',
    title: 'Würfel',
    /** Under the dialog's title: the rolls stay on this device for now. */
    localHint: 'Nur du siehst deine Würfe.',
    tray: 'Würfelschale',
    empty: 'Tipp unten auf einen Würfel, um ihn in die Schale zu legen.',
    tapToRemove: 'Tipp auf einen Würfel in der Schale, um ihn herauszunehmen.',
    limit: (max: number) => `Mehr als ${max} Würfel gehen nicht auf einmal.`,
    picker: 'Würfel dazunehmen',
    add: (die: string, inRoll: number) =>
      `Einen ${die} dazunehmen${inRoll ? ` (${inRoll} im Wurf)` : ''}`,
    die: (die: string, value: number | null, dropped: number | null) =>
      `${die}, ${value == null ? 'noch nicht gewürfelt' : `zeigt ${value}${dropped != null ? `, verworfen ${dropped}` : ''}`}. Aus dem Wurf nehmen`,
    modifier: 'Modifikator',
    decrease: 'Modifikator verringern',
    increase: 'Modifikator erhöhen',
    modes: 'W20-Würfe',
    modesHint: 'Gilt für die W20 im Wurf',
    mode: { normal: 'Normal', advantage: 'Vorteil', disadvantage: 'Nachteil' },
    withMode: { normal: '', advantage: 'mit Vorteil', disadvantage: 'mit Nachteil' },
    rolledWith: {
      normal: '',
      advantage: 'Mit Vorteil gewürfelt',
      disadvantage: 'Mit Nachteil gewürfelt',
    },
    clear: 'Leeren',
    pickDice: 'Würfel wählen',
    rolling: 'Wird gewürfelt …',
    rollAgain: 'Noch mal würfeln',
    roll: (count: number) => `${count} Würfel werfen`,
    natural20: 'Natürliche 20',
    natural1: 'Natürliche 1',
    natural20And1: 'Natürliche 20 und natürliche 1',
    announce: (notation: string, total: number, note: string) =>
      `${notation}: Summe ${total}.${note ? ` ${note}.` : ''}`,
    history: 'Letzte Würfe',
    historyEmpty: 'Hier stehen deine letzten Würfe.',
    again: 'Noch mal',
    againLabel: (notation: string) => `${notation} noch mal würfeln`,
  },

  /** Spell cards (knowledge/features/spell-cards.md). */
  spells: {
    nav: 'Zauber',
    schools: {
      abjuration: 'Bannmagie',
      conjuration: 'Beschwörung',
      divination: 'Erkenntnismagie',
      enchantment: 'Verzauberung',
      evocation: 'Hervorrufung',
      illusion: 'Illusion',
      necromancy: 'Nekromantie',
      transmutation: 'Verwandlung',
    },
    level: (level: number) => (level === 0 ? 'Zaubertrick' : `Grad ${level}`),
    levelGroup: (level: number) => (level === 0 ? 'Zaubertricks' : `Grad ${level}`),
    /** The colours of a table row's strip (SpellTableRow.color). */
    rowColors: {
      red: 'Rot',
      orange: 'Orange',
      yellow: 'Gelb',
      green: 'Grün',
      blue: 'Blau',
      indigo: 'Indigo',
      violet: 'Violett',
    },
    chipKinds: {
      acid: 'Säure',
      bludgeoning: 'Wucht',
      cold: 'Kälte',
      fire: 'Feuer',
      force: 'Energie',
      lightning: 'Blitz',
      necrotic: 'Nekrotisch',
      piercing: 'Stich',
      poison: 'Gift',
      psychic: 'Psychisch',
      radiant: 'Gleißend',
      slashing: 'Hieb',
      thunder: 'Schall',
      heal: 'Heilung',
    },
    card: {
      castingTime: 'Zeitaufwand',
      range: 'Reichweite',
      components: 'Komponenten',
      duration: 'Wirkungsdauer',
      concentration: 'Konzentration',
      ritual: 'Ritual',
      concentrationShort: 'K',
      ritualShort: 'R',
      scaling: 'Stärker auf Stufe',
      higherLevels: 'Höherer Grad:',
      asRitual: 'Als Ritual:',
      ritualText: '+10 Minuten, verbraucht keinen Zauberplatz',
      tip: 'Tipp:',
      material: 'M:',
      source: (book: string) => `Quelle: ${book}`,
      writeIns: { attack: 'Angr. +', saveDc: 'SG', modifier: 'Mod +' },
      flip: (name: string) => `${name}: Karte umdrehen`,
      /** The back's text doesn't fit at a readable size: it scrolls below the head and stats. */
      scrolls: 'Langer Text: Die Rückseite lässt sich scrollen.',
    },
    library: {
      title: 'Zauber',
      intro:
        'Die Zauber des Spielerhandbuchs 2024, für jede Kampagne. Jeder Zauber kann mehrere Karten haben: Gefällt dir keine, leg deine eigene an.',
      /** The filter by a class's spell list, and by a subclass's spells. */
      classFilter: 'Klasse',
      allClasses: 'Alle Klassen',
      subclassFilter: 'Unterklasse',
      allSubclasses: 'Nur die Klassenliste',
      cards: 'Karten',
      withCards: 'Mit Karte',
      withoutCards: 'Ohne Karte',
      allCards: 'Alle Zauber',
      noCard: 'Noch keine Karte',
      /** A spell with a card draft from the suggestion queue, not yet checked. */
      draftReady: 'Vorschlag bereit',
      search: 'Suchen',
      searchPlaceholder: 'Name, deutsch oder englisch',
      allLevels: 'Alle Grade',
      allSchools: 'Alle Schulen',
      newSpell: 'Neuer Zauber',
      empty: 'Noch keine Zauber. Leg den ersten an.',
      noMatch: 'Kein Zauber passt zur Suche.',
      variants: (count: number) =>
        count === 0 ? 'noch keine Karte' : count === 1 ? '1 Variante' : `${count} Varianten`,
    },
    /** Which classes and subclasses a spell is on (knowledge/rules/handbook-classes.md). */
    lists: {
      title: 'Zauberlisten',
      classes: 'Klassen',
      subclasses: 'Unterklassen',
      /** A subclass that grants the spell from a class level, e.g. "Zirkel des Mondes (ab Druide 3)". */
      granted: (subclass: string, className: string, level: number) =>
        `${subclass} (ab ${className} ${level})`,
    },
    create: {
      draftIntro:
        'Vorschlag aus dem Wiki: Prüf die Karte, bevor du sie speicherst. Gespeichert wird sie deine Variante und bekommt das vorgeschlagene Motiv.',
      draftGone: 'Diesen Vorschlag gibt es nicht mehr. Vielleicht hat ihn schon jemand übernommen.',
      title: 'Neuer Zauber',
      back: '← Zauber',
      tabs: { manual: 'Von Hand', name: 'Nach Name', photo: 'Aus Foto' },
      manualIntro:
        'Schreib die Karte selbst. Zuerst wählst du den Zauber aus dem Spielerhandbuch 2024, Grad und Schule kommen von dort.',
      nameIntro:
        'Gib den Namen ein, auf Deutsch oder Englisch. Die App sucht den Zauber im Wiki (dnd2024.wikidot.com) und schreibt daraus eine deutsche Karte, die du danach prüfst.',
      nameLabel: 'Name des Zaubers',
      namePlaceholder: 'z. B. Mondstrahl',
      lookUp: 'Nachschlagen',
      lookingUp: 'Wird nachgeschlagen …',
      exists: (name: string) => `Für „${name}“ gibt es schon Karten in der Sammlung.`,
      openExisting: 'Varianten ansehen',
      draftAnyway: 'Trotzdem eine eigene Variante aus dem Wiki',
      photoIntro:
        'Fotografiere eine Seite aus dem Spielerhandbuch. Die App liest jeden Zauber darauf und schreibt eine deutsche Karte, die du danach prüfst.',
      takePhoto: 'Foto aufnehmen oder wählen',
      reading: 'Das Foto wird gelesen …',
      pickDraft: 'Auf dem Foto stehen mehrere Zauber. Welchen nimmst du?',
      inLibrary: 'hat schon Karten',
      cost: 'Kostet einen Bruchteil eines Cents aus dem monatlichen KI-Budget.',
      unavailable: 'Nachschlagen und Fotos gehen gerade nicht. Von Hand geht immer.',
      forCharacter: (name: string) => `Wird nach dem Speichern ${name} hinzugefügt.`,
    },
    editor: {
      nameEn: 'Englischer Name',
      nameEnHint:
        'Wie im englischen Player’s Handbook 2024; nur dessen Zauber gehen. Grad und Schule kommen von dort.',
      nameEnUnknown: 'Diesen Zauber hat das Spielerhandbuch 2024 nicht.',
      level: 'Grad',
      school: 'Schule',
      factsFixed: 'Grad und Schule gehören zum Zauber und gelten für alle seine Varianten.',
      name: 'Deutscher Name',
      castingTime: 'Zeitaufwand',
      range: 'Reichweite',
      components: 'Komponenten',
      duration: 'Wirkungsdauer',
      concentration: 'Konzentration',
      ritual: 'Ritual',
      description: 'Beschreibung',
      nameHint: 'Ein | zeigt, wo ein langes Wort umbrechen darf: „Sonnen|explosion“.',
      descriptionHint:
        '**fett** und *kursiv* gehen, eine Leerzeile beginnt einen Absatz, Zeilen mit „- “ werden eine Aufzählung. [[festgesetzt]] erklärt einen Begriff aus dem Regelglossar. Abstände in Metern, Würfel als „2W10“.',
      effects: 'Wirkungen',
      effectsHint: 'Kurze Zeilen unter dem Text, die die Regeln auf einen Blick zeigen.',
      addEffect: '+ Wirkung',
      removeEffect: 'Wirkung entfernen',
      tables: 'Tabellen',
      tablesHint:
        'Für Zauber mit eigener Tabelle, etwa die Schichten der Prismatischen Wand oder den Wurf bei Verwirrung. Sie stehen zwischen Text und Wirkungen.',
      addTable: '+ Tabelle',
      removeTable: 'Tabelle entfernen',
      tableTitle: (index: number) => `Tabelle ${index + 1}`,
      tableCaption: 'Zeile darüber',
      tableCaptionPlaceholder: 'z. B. Je Schicht RW Geschick · Erfolg: halber Schaden',
      addRow: '+ Zeile',
      removeRow: 'Zeile entfernen',
      rowKey: 'Nr.',
      rowKeyPlaceholder: 'z. B. 1',
      rowColor: 'Farbe',
      rowTitle: 'Titel',
      rowText: 'Text',
      rowTextHint:
        '**fett**, *kursiv* und Zeilenumbrüche gehen, etwa „**Zerstört:** 25 Kälteschaden“.',
      icon: 'Symbol',
      effectTitle: 'Titel',
      effectTag: 'Markierung',
      effectTagPlaceholder: 'z. B. Bonusaktion',
      effectText: 'Text',
      chipBig: 'Wert',
      chipBigPlaceholder: 'z. B. 2W10',
      chipSmall: 'Darunter',
      chipKind: 'Schadensart',
      chipPlain: 'Schulfarbe',
      cardIcon: 'Symbol der Karte',
      pips: 'Ecken vorn',
      pipNone: 'Keins',
      higherLevels: 'Höhere Grade oder Stufen',
      higherLevelsHint: (cantrip: boolean) =>
        cantrip ? 'z. B. „5 → 2W10 · 11 → 3W10 · 17 → 4W10“' : 'z. B. „+1W10 je Grad über 2“',
      tip: 'Tipp',
      material: 'Material',
      source: 'Quelle',
      sourceHint: 'Leer lassen für das Spielerhandbuch.',
      writeIns: 'Zum Eintragen',
      statuses: 'Zustände',
      statusesHint:
        'Was der Zauber der Zustandsliste eines Charakters anbietet, wenn er ihn bekommt und sie es noch nicht hat.',
      offerStatus: 'Als Zustand anbieten',
      offerStatusHint:
        'Für Zauber, die ein Ziel markieren oder auf jemandem liegen, wie Mal des Jägers, Verhexen oder Segnen. Der Zustand heißt wie die Karte und zeigt ihr Symbol.',
      concentrationOffered: 'Konzentration wird angeboten, weil der Zauber sie erfordert.',
      conditions: 'Verursachte Zustände',
      conditionsHint:
        'Die im Text markierten Zustände. Hake an, was der Zauber selbst verursacht, nicht was er nur erwähnt oder beendet.',
      noConditions: 'Markiere Zustände im Text mit [[…]], dann erscheinen sie hier.',
      save: 'Speichern',
      saving: 'Wird gespeichert …',
      cancel: 'Abbrechen',
      unsaved: 'Ungespeicherte Änderungen',
      preview: 'Vorschau',
      front: 'Vorderseite',
      back: 'Rückseite',
      origin: {
        manual: 'von Hand',
        wiki: 'aus dem Wiki',
        photo: 'aus einem Foto',
        seed: 'aus den Zauberkarten',
      },
      draftHint: 'Prüf den Entwurf, bevor du speicherst: die App kann sich irren.',
    },
    spell: {
      back: '← Zauber',
      unknown: 'Diesen Zauber gibt es nicht (mehr).',
      by: (name: string) => `von ${name}`,
      yours: 'Deine Variante',
      usedBy: (count: number) =>
        count === 0
          ? 'noch von keinem Charakter benutzt'
          : count === 1
            ? 'von 1 Charakter benutzt'
            : `von ${count} Charakteren benutzt`,
      edit: 'Bearbeiten',
      studio: 'Bildstudio',
      ownVariant: 'Eigene Variante',
      ownVariantHint: 'Startet als Kopie dieser Variante.',
      delete: 'Löschen',
      confirmDelete: 'Diese Variante löschen? Das lässt sich nicht rückgängig machen.',
      deleteYes: 'Endgültig löschen',
      deleteNo: 'Behalten',
      tapToFlip: 'Tipp auf eine Karte, um sie umzudrehen.',
      noCards: 'Für diesen Zauber hat noch niemand eine Karte geschrieben.',
      writeCard: 'Karte anlegen',
      draftTitle: 'Vorschlag',
      draftIntro:
        'Diese Karte hat das Textmodell aus dem Wiki geschrieben. Prüf sie und übernimm sie, dann wird sie deine Variante.',
      draftMotif: (subject: string) => `Motiv-Vorschlag: ${subject}`,
      checkDraft: 'Prüfen und übernehmen',
      discardDraft: 'Verwerfen',
      notInHandbook:
        'Diesen Zauber gibt es nicht im Spielerhandbuch 2024. Seine Karten bleiben für die Charaktere, die sie haben, neue kommen keine dazu.',
    },
    studio: {
      title: (name: string) => `Bildstudio: ${name}`,
      back: '← Zum Zauber',
      readOnly: 'Nur die Autorin oder der Autor der Variante kann hier etwas ändern.',
      motif: (letter: string) => `Motiv ${letter.toUpperCase()}`,
      /** A motif the suggestion queue wrote (source "suggestion"). */
      suggested: 'Vorschlag',
      newMotif: '+ Motiv',
      notSaved: 'neu, noch nicht gespeichert',
      revision: (n: number) => `Rev ${n}`,
      history: 'Verlauf',
      current: 'aktuell',
      restore: 'In den Editor laden',
      subjectPlaceholder: 'Motiv beschreiben, auf Englisch (nur das Motiv, der Stil kommt dazu)',
      save: 'Speichern',
      saveGenerate: 'Speichern & generieren',
      discard: 'Änderung verwerfen',
      /** Only for a motif without pictures and without a request being painted. */
      deleteMotif: 'Motiv löschen',
      confirmDeleteMotif: (letter: string) =>
        `Motiv ${letter.toUpperCase()} mit allen Fassungen löschen?`,
      deleteMotifYes: 'Löschen',
      deleteMotifNo: 'Behalten',
      suggest: 'Vorschlagen',
      suggestHint:
        'Das Textmodell liest die Karte und schlägt ein neues Motiv vor; gespeichert wird erst mit „Speichern“.',
      generate: 'Generieren',
      upload: 'Hochladen',
      ctrlEnter: 'Strg+Enter speichert',
      noImages: 'Noch keine Bilder: „Generieren“ oder ein Bild hochladen.',
      loose: 'Ohne Motiv',
      looseHint: 'Uploads ohne Motiv',
      queued: 'In Warteschlange',
      queuePosition: (n: number) => `Platz ${n}`,
      running: 'Wird erzeugt',
      runningHint: 'dauert meist 1–3 Minuten',
      failed: 'Fehlgeschlagen',
      failure: {
        rejected: 'Das Bildmodell hat den Auftrag abgelehnt.',
        error: 'Kein Bild nach mehreren Versuchen.',
      },
      cancelRequest: 'Abbrechen',
      retry: 'Erneut',
      dismiss: 'Ausblenden',
      favorite: 'Favorit',
      reject: 'Verwerfen (bleibt gespeichert)',
      useAsArt: 'Als Kartenbild',
      isArt: 'Kartenbild',
      hideRejected: 'Verworfene ausblenden',
      approve: 'Als abgenommen markieren',
      approved: '✓ Abgenommen',
      notes: 'Notizen zur Variante',
      notePlaceholder: 'Notiz …',
      comments: 'Kommentare',
      commentPlaceholder: 'Was passt, was nicht?',
      saveComment: 'Speichern',
      image: (n: number, count: number) => `Bild ${n} von ${count}`,
      pictures: (n: number) => (n === 1 ? '1 Bild' : `${n} Bilder`),
      enlarge: 'Großansicht',
      close: 'Schließen',
      previous: 'Vorheriges Bild',
      next: 'Nächstes Bild',
      origin: { generated: 'generiert', uploaded: 'Upload' },
      details: {
        motif: 'Motiv',
        source: 'Quelle',
        model: 'Modell',
        created: 'Erstellt',
        took: 'Dauer',
        prompt: 'Vollständiger Prompt',
      },
      stale: 'alt',
      staleHint: 'Das Motiv wurde seitdem geändert.',
      queueSummary: (running: number, waiting: number, failed: number) =>
        [
          running && `${running} läuft`,
          waiting && `${waiting} wartend`,
          failed && `${failed} fehlgeschlagen`,
        ]
          .filter(Boolean)
          .join(' · '),
      generatorOff: 'Auf dem Server ist kein Bildmodell eingerichtet.',
      budget: (spent: string, limit: string) => `Diesen Monat ${spent} von ${limit} verbraucht.`,
    },
    character: {
      title: 'Zauber',
      empty: 'Noch keine Zauber.',
      emptyEditable: 'Noch keine Zauber. Füge welche aus der Sammlung hinzu.',
      add: 'Zauber hinzufügen',
      create: 'Neuen Zauber anlegen',
      prepared: 'Vorbereitet',
      preparedCount: (prepared: number, total: number) => `${prepared} von ${total} vorbereitet`,
      switchVariant: 'Variante wechseln',
      remove: 'Entfernen',
      pickTitle: 'Zauber hinzufügen',
      pickVariant: (name: string) => `Welche Variante von „${name}“?`,
      alreadyHas: 'schon dabei',
      notFoundHint: 'Nicht dabei? Leg ihn neu an.',
      back: 'Zurück zur Liste',
      /** The add dialog's default filter by the character's classes; other spells stay allowed. */
      onlyMyClasses: (classes: string) => `Nur Zauber für ${classes}`,
      noClassHint: 'Gib dem Charakter eine Klasse, dann zeigt die Liste zuerst deren Zauber.',
      noCardYet: 'Noch keine Karte: anlegen',
      checkDraft: 'Vorschlag prüfen',
      noMatch: 'Kein Zauber passt. Nimm den Klassenfilter weg, um alle zu sehen.',
      /** Statuses a spell offers when it's added (knowledge/features/spell-cards.md). */
      offersTitle: (spell: string) => `${spell}: Zustände`,
      offersIntro: (character: string) =>
        `Der Zustandsliste von ${character} fehlen diese Zustände des Zaubers. Was angehakt ist, kommt dazu.`,
      offersIntroUnnamed:
        'Der Zustandsliste fehlen diese Zustände des Zaubers. Was angehakt ist, kommt dazu.',
      offerSpell: 'aus dem Zauber',
      offersAdd: 'Hinzufügen',
      offersSkip: 'Überspringen',
    },
    gallery: {
      open: 'Zauber',
      title: 'Vorbereitete Zauber',
      empty: 'Keine vorbereiteten Zauber. Bereite auf der Seite deines Charakters welche vor.',
      position: (index: number, count: number) => `${index} / ${count}`,
      previous: 'Vorheriger Zauber',
      next: 'Nächster Zauber',
      hint: 'Tipp auf eine Karte, um sie umzudrehen.',
    },
    /** The admin page's suggestion queue (knowledge/features/spell-cards.md, "Planned", 4 and 5). */
    jobs: {
      title: 'Vorschläge und Überarbeitung',
      intro:
        'Das Textmodell schreibt im Hintergrund Kartenentwürfe aus dem Wiki und Motive, und es bringt die vorhandenen Karten in die neue Form. Bilder malt es nicht. Alles zählt zum KI-Budget des Monats.',
      noTextModel: 'Es ist kein Textmodell eingerichtet.',
      budget: (spent: string, limit: string) => `Budget diesen Monat: ${spent} von ${limit}`,
      suggestions: 'Vorschläge erstellen',
      suggestionsHint:
        'Für jeden Zauber ohne Karte einen Entwurf mit Motiv. Ohne Haken bei „Nur Zauber ohne Karte“ auch Motive für Karten, die noch keins haben.',
      onlyWithoutCard: 'Nur Zauber ohne Karte',
      revision: 'Karten überarbeiten',
      revisionHint:
        'Absätze, fette Einleitungen, Glossar-Markierungen und Zustände für die vorhandenen Karten. Gespeichert wird nur, wenn kein Wort sich ändert; die alte Karte bleibt zum Zurücksetzen.',
      onlyUnrevised: 'Nur noch nicht überarbeitete',
      estimate: 'Kosten schätzen',
      plan: (drafts: number, motifs: number, revisions: number, usd: string) =>
        [
          drafts > 0 && `${drafts} Entwürfe`,
          motifs > 0 && `${motifs} Motive`,
          revisions > 0 && `${revisions} Karten`,
        ]
          .filter(Boolean)
          .join(', ') + ` · etwa ${usd}`,
      nothingToDo: 'Nichts zu tun: Alles passende ist erledigt oder schon in der Warteschlange.',
      start: (count: number) => `${count} starten`,
      started: (count: number) => `${count} in der Warteschlange.`,
      progress: 'Fortschritt',
      kinds: { draft: 'Entwürfe', motif: 'Motive', revision: 'Überarbeitung' } as Record<
        string,
        string
      >,
      counts: (queued: number, running: number, done: number, failed: number) =>
        `${queued} wartend · ${running} läuft · ${done} fertig · ${failed} fehlgeschlagen`,
      refresh: 'Aktualisieren',
      failed: 'Fehlgeschlagen',
      retry: 'Erneut versuchen',
      retryAll: 'Alle erneut versuchen',
      toCheck: 'Zum Prüfen: Wörter geändert',
      toCheckHint:
        'Hier hätte die Überarbeitung Wörter geändert, deshalb ist nichts gespeichert. Sieh dir die Karte selbst an.',
      field: (field: string) => `bei ${field}`,
      openCard: 'Karte öffnen',
      revised: (count: number) => `Überarbeitete Karten (${count})`,
      revert: 'Zurücksetzen',
      edited: 'seitdem bearbeitet',
    },
    seed: {
      title: 'Zauberkarten übernehmen',
      intro:
        'Übernimmt die Zauber der Zauberkarten-App einmalig. Erzeuge zuerst mit „node scripts/spell-seed.mjs <Ordner>“ die Datei spell-seed.json, dann wähle sie hier und dazu die Bilder aus art/.',
      pickJson: 'spell-seed.json',
      pickArt: 'Kartenbilder (art/*.png)',
      start: 'Übernehmen',
      running: (done: number, total: number) => `${done} von ${total} …`,
      done: (created: number, art: number) =>
        `${created} Zauber angelegt, ${art} Bilder hochgeladen.`,
      rejected: (keys: string) => `Abgelehnt: ${keys}`,
    },
  },

  /** The map editor's frame (src/editor). */
  editor: {
    /** Accessible name of the canvas; the name is the map's. */
    canvasLabel: (name: string) => `Karteneditor: ${name}`,
    back: 'Zur Kartenliste',
    /** The back link's visible text; `back` is its accessible name. */
    backShort: 'Karten',
    toolbar: 'Werkzeuge',
    undo: 'Rückgängig',
    redo: 'Wiederholen',
    undoKey: 'Strg+Z',
    redoKey: 'Strg+Umschalt+Z',
    /** Tooltip of a tool button: its name and shortcut key. */
    toolTitle: (label: string, key: string | undefined) =>
      key ? `${label} (${key.toUpperCase()})` : label,
    toolGroups: {
      terrain: 'Gelände',
      elevation: 'Höhe',
      features: 'Objekte',
      entrances: 'Ein- und Ausgänge',
      map: 'Karte',
      creatures: 'Kreaturen',
      encounter: 'Begegnung',
    } satisfies Record<import('../editor/tools').ToolGroup, string>,
    edit: 'Bearbeiten',
    preview: 'Vorschau',
    saving: 'Speichert…',
    saved: 'Auf diesem Gerät gespeichert',
    saveFailed:
      'Speichern auf diesem Gerät hat nicht geklappt. Bleib auf der Seite und versuch es gleich noch einmal.',
    notFoundTitle: 'Diese Karte gibt es hier nicht',
    notFoundBody:
      'Sie liegt nicht auf diesem Gerät, oder der Link stimmt nicht. Karten vom Server kommen mit der Synchronisierung.',
    notDmTitle: 'Nur für die Spielleitung',
    notDmBody: 'Karten bearbeiten nur Mitglieder der Spielleitung dieser Kampagne.',
    narrowTitle: 'Der Karteneditor ist für Laptops gedacht',
    narrowBody: 'Öffne die Karte auf einem größeren Bildschirm, um sie zu bearbeiten.',
    /** The status bar for the cell under the pointer, e.g. "12, 4". */
    cell: (x: number, y: number) => `${x}, ${y}`,
    /** The status bar's help line. */
    help: 'Ziehen mit rechter Maustaste oder Leertaste verschiebt, Mausrad zoomt.',
  },

  /** Terrain, elevation, resizing and the preview (src/editor/terrain, src/editor/preview). */
  editorTerrain: {
    tools: {
      brush: 'Pinsel',
      rect: 'Rechteck',
      fill: 'Füllen',
      elevationBrush: 'Höhenpinsel',
      elevationRect: 'Höhenrechteck',
    },
    /** What the terrain tools paint; "Leer" takes cells out of the map. */
    terrains: {
      floor: 'Boden',
      difficult: 'Schwieriges Gelände',
      water: 'Wasser',
      wall: 'Wand',
      void: 'Leer',
    } satisfies Record<import('../api/types').Terrain, string>,
    terrainChoice: 'Gelände',
    toolHints: {
      brush: 'Ziehen malt jedes Feld unter dem Zeiger.',
      rect: 'Ein Rechteck aufziehen, beim Loslassen wird es gemalt.',
      fill: 'Ein Klick füllt die zusammenhängende Fläche mit gleichem Gelände.',
      elevationBrush: 'Ziehen setzt die Höhe auf jedes Feld unter dem Zeiger.',
      elevationRect: 'Ein Rechteck aufziehen, beim Loslassen bekommt es die Höhe.',
    },
    terrainKeys: 'Tasten 1–5 wählen das Gelände, Alt+Klick übernimmt es von einem Feld.',
    voidHint: '„Leer“ nimmt Felder aus der Karte, ihre Höhe mit.',
    elevation: 'Höhe in Metern',
    /** `max` is already formatted, e.g. "10.000 m". */
    elevationInvalid: (max: string) =>
      `Eine Zahl mit höchstens einer Nachkommastelle wie „1,5“ oder „-3“, unter ${max}.`,
    elevationQuick: 'Schnellwahl',
    elevationKeys:
      'Tasten 1–5 wählen die Schnellwahl, Alt+Klick übernimmt die Höhe eines Feldes. Leere Felder gehören nicht zur Karte und bekommen keine Höhe.',
    resize: {
      title: 'Größe',
      /** The size in cells, e.g. "20 × 15 Felder". */
      cells: (width: number, height: number) => `${width} × ${height} Felder`,
      /** The size in meters; both are already formatted, e.g. "30 m × 22,5 m". */
      meters: (width: string, height: string) => `${width} × ${height}`,
      edges: 'Spalten und Zeilen hinzufügen oder entfernen',
      left: 'Links',
      right: 'Rechts',
      top: 'Oben',
      bottom: 'Unten',
      hint: 'Plus fügt hinzu, Minus nimmt weg. Neue Felder sind leer.',
      after: (width: number, height: number) => `Danach: ${width} × ${height} Felder`,
      notWhole: 'Bitte nur ganze Zahlen eingeben.',
      outOfRange: (max: number) => `Jede Seite braucht 1 bis ${max} Felder.`,
      /** What the resize removes, e.g. "Dabei fallen 2 Objekte und 1 Eingang weg." */
      losses: (features: number, entrances: number) => {
        const parts = [
          features > 0 ? (features === 1 ? '1 Objekt' : `${features} Objekte`) : '',
          entrances > 0
            ? entrances === 1
              ? '1 Ein- oder Ausgang'
              : `${entrances} Ein- und Ausgänge`
            : '',
        ].filter(Boolean)
        return `Dabei ${features + entrances === 1 ? 'fällt' : 'fallen'} ${parts.join(' und ')} weg. Rückgängig holt sie zurück.`
      },
      apply: 'Größe ändern',
    },
    preview: {
      bar: 'Testfigur',
      size: 'Größe',
      hint: 'Klicke auf ein Feld, um die Testfigur mit ihrer linken oberen Ecke dort hinzustellen. Markierte Felder sind erlaubt. Nichts davon wird gespeichert.',
      token: 'Testfigur',
      blocked: 'Dort kann die Testfigur nicht stehen.',
      /** Where the test token stands; `elevation` is already formatted, e.g. "Höhe 1,5 m". */
      placed: (x: number, y: number, elevation: string) =>
        `Die Testfigur steht auf ${x}, ${y} (${elevation}).`,
      sizeDoesNotFit: 'In dieser Größe passt die Testfigur dort nicht hin.',
      remove: 'Testfigur entfernen',
    },
  },

  /** Features, entrances and layout checks (src/editor/features). */
  editorFeatures: {
    tools: {
      select: 'Auswählen',
      feature: 'Objekt',
      entrance: 'Ein- und Ausgang',
    },
    /** Suggested feature kinds; editor/features/kinds.ts says which block movement. */
    kinds: {
      bridge: 'Brücke',
      door: 'Tür',
      stairs: 'Treppe',
      ladder: 'Leiter',
      platform: 'Podest',
      gate: 'Tor',
      trapdoor: 'Falltür',
      ramp: 'Rampe',
      jetty: 'Steg',
      carpet: 'Teppich',
      rubble: 'Geröll',
      bushes: 'Gebüsch',
      pillar: 'Säule',
      tree: 'Baum',
      rock: 'Felsen',
      crate: 'Kiste',
      barrel: 'Fass',
      table: 'Tisch',
      altar: 'Altar',
      well: 'Brunnen',
      wagon: 'Wagen',
      statue: 'Statue',
      ruin: 'Mauerrest',
      stalagmite: 'Stalagmit',
      log: 'Baumstamm',
      tent: 'Zelt',
      campfire: 'Lagerfeuer',
      brazier: 'Kohlenbecken',
      fireplace: 'Kamin',
      chest: 'Truhe',
      shelf: 'Regal',
      bed: 'Bett',
      bench: 'Bank',
      counter: 'Theke',
      throne: 'Thron',
      sarcophagus: 'Sarkophag',
      cage: 'Käfig',
    },
    kind: 'Art',
    kindHint: 'Frei wählbar oder aus der Liste. Die Art fließt auch ins Kartenbild ein.',
    /** The feature tool's kind field, filled from the catalog below it. */
    kindHintCatalog:
      'Aus dem Katalog oder frei eingetragen. Die Art fließt auch ins Kartenbild ein.',
    /** The feature tool's catalog of suggested kinds. */
    catalog: {
      title: 'Katalog',
      search: 'Objekt suchen',
      searchPlaceholder: 'Suchen, z. B. Fass',
      groups: {
        passage: 'Wege und Durchgänge',
        nature: 'Natur',
        structure: 'Bauwerke',
        furniture: 'Einrichtung und Lager',
        fire: 'Feuer',
      } satisfies Record<import('../editor/features/kinds').KindGroup, string>,
      passable: 'begehbar',
      blocks: 'blockiert',
      noMatch: (query: string) => `Kein Objekt im Katalog passt zu „${query}“.`,
      useCustom: (query: string) => `„${query}“ als eigene Art verwenden`,
    },
    kindMissing: 'Gib an, was für ein Objekt es ist.',
    label: 'Beschriftung',
    featureLabelHint: 'Optional, z. B. „Hängebrücke“. Ohne Beschriftung zeigt die Karte die Art.',
    entranceLabelHint: 'Optional, z. B. „Waldweg“.',
    elevation: 'Höhe in Metern',
    elevationHint: 'Eine Nachkommastelle, auch unter null, z. B. 2,5 oder -1.',
    elevationInvalid: 'Bitte eine Höhe in Metern, z. B. 2,5 oder -1, unter 10.000 m.',
    blocksMovement: 'Versperrt den Weg',
    blocksMovementHint:
      'Figuren können nicht darauf stehen (Säule, Baum). Brücke, Tür und Treppe sind begehbar.',
    featureHelp:
      'Ziehe ein Rechteck auf der Karte. Objekte dürfen über Abgrund und Wand liegen, aber nicht über anderen Objekten.',
    entranceKind: 'Art',
    entranceHelp:
      'Ziehe am Kartenrand entlang. Übernommen werden nur Randfelder, auf denen eine Figur stehen kann und die noch zu keinem Ein- oder Ausgang gehören; rot markierte nicht. Ein Klick auf einen vorhandenen wählt ihn aus: Er erscheint dann unten zum Bearbeiten oder Löschen, Entf löscht ihn.',
    /** The entrance tool's section for the selected entrance. */
    selectedEntrance: 'Ausgewählter Ein- oder Ausgang',
    selectHelp:
      'Klick auf ein Objekt oder einen Ein- oder Ausgang, um es zu bearbeiten. Ziehen verschiebt ein Objekt. Entf löscht, Esc hebt die Auswahl auf.',
    /** Heading of the selected feature's properties. */
    featureTitle: (name: string) => `Objekt: ${name}`,
    /** Position and size of the selected feature. */
    footprint: 'Lage und Größe in Feldern',
    x: 'Spalte',
    y: 'Zeile',
    w: 'Breite',
    h: 'Länge',
    wholeNumber: 'Bitte eine ganze Zahl.',
    footprintOutside: 'So ragt das Objekt über den Kartenrand.',
    footprintOverlap: 'So läge das Objekt über einem anderen Objekt.',
    cellCount: (count: number) => (count === 1 ? '1 Feld' : `${count} Felder`),
    delete: 'Löschen',

    checks: {
      title: 'Prüfung',
      none: 'Keine Probleme',
      /** Above the list, e.g. "3 Probleme". */
      count: (count: number) => (count === 1 ? '1 Problem' : `${count} Probleme`),
      /** Clicking a problem about a feature or an entrance selects it. */
      selectHint: 'Klick auf ein Problem wählt das Objekt oder den Ein- oder Ausgang aus.',
      map: 'Karte',
      /** A feature in a message, e.g. "Objekt „Hängebrücke“". */
      feature: (name: string) => `Objekt „${name}“`,
      /** A feature without kind or label, by its top-left cell. */
      featureAt: (cell: string) => `Objekt bei Feld ${cell}`,
      /** An entrance in a message, e.g. "Eingang „Waldweg“", or "Ausgang bei Feld 0, 4". */
      entrance: (kind: string, label: string) => `${kind} „${label}“`,
      entranceAt: (kind: string, cell: string) => `${kind} bei Feld ${cell}`,
      cell: (cell: string) => `Feld ${cell}`,
      fields: {
        name: 'der Name',
        scene: 'die Szene',
        vibe: 'die Stimmung',
        lighting: 'das Licht',
        id: 'die Kennung',
        kind: 'die Art',
        label: 'die Beschriftung',
      } satisfies Record<import('../editor/validation').LayoutTextField, string>,
      problems: {
        mapSizeInvalid: () => 'Eine Karte ist 1 bis 40 Felder breit und hoch.',
        layoutVersionUnsupported: () => 'Diese Karte stammt aus einer neueren Version der App.',
        nameMissing: () => 'Die Karte hat keinen Namen.',
        textTooLong: (what: string, field: string, max: number) =>
          `${what}: Hier ist ${field} länger als ${max} Zeichen.`,
        cellOutside: (what: string) => `${what} liegt außerhalb der Karte.`,
        cellDuplicate: (what: string) => `${what} steht doppelt in der Karte.`,
        terrainInvalid: (what: string) => `${what} hat ein unbekanntes Gelände.`,
        elevationInvalid: (what: string) =>
          `${what}: Die Höhe muss zwischen -10.000 m und 10.000 m liegen.`,
        idMissing: (what: string) => `${what} hat keine Kennung.`,
        featureIdDuplicate: (what: string) =>
          `${what} hat dieselbe Kennung wie ein anderes Objekt.`,
        featureKindMissing: (what: string) => `${what}: Es fehlt, was für ein Objekt es ist.`,
        featureSizeInvalid: (what: string) => `${what} ist kleiner als ein Feld.`,
        featureOutside: (what: string) => `${what} ragt über den Rand der Karte.`,
        featureOverlap: (what: string, other: string) => `${what} liegt über ${other}.`,
        entranceIdDuplicate: (what: string) =>
          `${what} hat dieselbe Kennung wie ein anderer Ein- oder Ausgang.`,
        entranceKindInvalid: (what: string) => `${what} hat eine unbekannte Art.`,
        entranceEmpty: (what: string) => `${what} hat keine Felder.`,
        entranceCellOutside: (what: string, cell: string) =>
          `${what}: Feld ${cell} liegt außerhalb der Karte.`,
        entranceCellNotOnEdge: (what: string, cell: string) =>
          `${what}: Feld ${cell} liegt nicht am Kartenrand.`,
        entranceCellNotWalkable: (what: string, cell: string) =>
          `${what}: Auf Feld ${cell} kann keine Figur stehen.`,
        entranceCellDuplicate: (what: string, cell: string) =>
          `${what}: Feld ${cell} steht doppelt darin.`,
        entranceCellShared: (what: string, cell: string, other: string) =>
          `${what}: Feld ${cell} gehört schon zu ${other}.`,
      },
    },
  },

  /** The map list, scene text, offline pages and file export (src/editor/scene, src/maps). */
  maps: {
    /** The map list's heading; `campaign` is the campaign's name. */
    title: (campaign: string) => `Karten – ${campaign}`,
    back: 'Zur Kampagne',
    intro: 'Karten entstehen in diesem Browser und lassen sich auch ohne Verbindung bearbeiten.',
    /** The panel on the campaign page. */
    campaignLink: 'Karten',
    campaignLinkHint:
      'Bau Schlachtfelder Feld für Feld, lass ihren Hintergrund malen und stell die Kämpfe darauf vor. Bearbeiten geht auch ohne Verbindung.',
    campaignOpen: 'Karten öffnen',
    /** How many maps this browser has, e.g. "3 Karten · 1 archiviert". */
    campaignCount: (active: number, archived: number) =>
      [
        active === 0 ? 'Noch keine Karten' : active === 1 ? 'Eine Karte' : `${active} Karten`,
        ...(archived > 0 ? [`${archived} archiviert`] : []),
      ].join(' · '),
    activeTitle: 'Karten',
    empty: 'Noch keine Karten. Lege eine neue an oder importiere eine Kartendatei.',
    archivedTitle: (count: number) => `Archiviert (${count})`,
    archivedHint:
      'Archivierte Karten werden nicht zum Auswählen angeboten. Hier holst du sie zurück oder löschst sie endgültig.',
    /** Size in cells, then meters, e.g. "20 × 15 Felder (30 m × 22,5 m)". */
    size: (width: number, height: number, widthMeters: string, heightMeters: string) =>
      `${width} × ${height} Felder (${widthMeters} × ${heightMeters})`,
    /** `when` is formatted, e.g. "14.10., 18:30". */
    changedAt: (when: string) => `Geändert ${when}`,
    /** A map the server has never seen (stage 5: every map). */
    localOnly: 'Nur auf diesem Gerät',
    localOnlyTitle: 'Diese Karte liegt nur in diesem Browser und ist noch nicht synchronisiert.',
    /** A synced map with local changes (from stage 6 on). */
    notSynced: 'Nicht synchronisiert',
    edit: 'Bearbeiten',
    duplicate: 'Duplizieren',
    archive: 'Archivieren',
    restore: 'Zurückholen',
    /** Accessible names of a row's buttons, which repeat for every map. */
    editMap: (name: string) => `${name} bearbeiten`,
    duplicateMap: (name: string) => `${name} duplizieren`,
    archiveMap: (name: string) => `${name} archivieren`,
    restoreMap: (name: string) => `${name} zurückholen`,
    copyName: (name: string) => `${name} (Kopie)`,
    duplicated: (name: string) => `„${name}“ ist angelegt.`,
    archived: (name: string) => `„${name}“ ist archiviert.`,
    restored: (name: string) => `„${name}“ ist zurück.`,
    delete: 'Löschen',
    deleteMap: (name: string) => `${name} löschen`,
    deleted: (name: string) => `„${name}“ ist gelöscht.`,
    /** The question before an archived map is deleted (knowledge/domain/battle-map.md, "Deleting"). */
    deleteDialog: {
      title: (name: string) => `„${name}“ löschen?`,
      body: 'Die Karte wird endgültig gelöscht, auch auf deinen anderen Geräten und für die übrige Spielleitung. Das lässt sich nicht rückgängig machen.',
      encounters: (count: number) =>
        count === 1
          ? 'Diese Begegnung ist noch nicht gespielt und wird mitgelöscht:'
          : `Diese ${count} Begegnungen sind noch nicht gespielt und werden mitgelöscht:`,
      /** A fight in the lists above, with the title of its session. */
      inSession: (encounter: string, session: string) => `${encounter} (${session})`,
      played:
        'Diese Karte lässt sich nicht löschen, weil ein laufender oder beendeter Kampf sie verwendet:',
      images:
        'Ihre Hintergrundbilder werden mitgelöscht, außer eine Kopie aus dem Kartenspeicher oder ein gespielter Kampf zeigt sie noch.',
      offline: 'Zum Löschen braucht es eine Verbindung zum Server.',
      blocked:
        'Die Karte hat Änderungen, die sich nicht synchronisieren lassen. Kläre das zuerst über „Sync“ und versuch es dann noch einmal.',
      confirm: 'Endgültig löschen',
    },
    actionFailed: 'Das hat auf diesem Gerät nicht geklappt. Versuch es bitte noch einmal.',

    newTitle: 'Neue Karte',
    name: 'Name',
    namePlaceholder: 'z. B. Schluchtübergang',
    nameRequired: 'Bitte gib der Karte einen Namen.',
    width: 'Breite in Feldern',
    height: 'Höhe in Feldern',
    /** Under the size fields: `meters` is formatted, e.g. "30 m × 22,5 m". */
    sizeHint: (meters: string) => `Ein Feld ist 1,5 m breit, die Karte also ${meters} groß.`,
    sizeInvalid: (max: number) => `Breite und Höhe sind ganze Zahlen von 1 bis ${max}.`,
    create: 'Anlegen',

    importTitle: 'Kartendatei importieren',
    importBody:
      'Eine Kartendatei im JSON-Format, etwa eine exportierte Karte. Kreaturen in der Datei werden hier nicht übernommen.',
    importLabel: 'Datei wählen',
    imported: (name: string) => `„${name}“ ist importiert.`,
    /** After an import whose layout breaks rules; the editor's Prüfung lists them. */
    importedWithProblems: (name: string, count: number) =>
      `„${name}“ ist importiert. Die Prüfung im Editor meldet ${count === 1 ? 'ein Problem' : `${count} Probleme`}.`,
    file: {
      /** The download's name when the map's name leaves nothing usable. */
      fallbackName: 'Karte',
      unreadable: 'Diese Datei lässt sich nicht lesen. Ist es wirklich eine JSON-Datei?',
      notAMap: 'Diese Datei ist keine Kartendatei.',
      noName: 'Die Karte in der Datei hat keinen Namen.',
      nameTooLong: (max: number) => `Der Name der Karte ist länger als ${max} Zeichen.`,
      textTooLong: (field: string, max: number) => `${field} ist länger als ${max} Zeichen.`,
      tooLarge: (max: number) =>
        `Die Karte ist zu groß. Breite und Höhe sind ganze Zahlen von 1 bis ${max}.`,
      newerVersion:
        'Diese Datei stammt aus einer neueren Version der App. Lade die Seite neu und versuch es dann noch einmal.',
      badLayout: (place: string) => `Das Layout der Datei stimmt nicht: ${place}.`,
      cell: (n: number) => `Feld ${n}`,
      feature: (n: number) => `Objekt ${n}`,
      entrance: (n: number) => `Eingang ${n}`,
      layout: 'Felder, Objekte oder Eingänge fehlen',
      fields: { scene: 'Die Szene', vibe: 'Die Stimmung', lighting: 'Das Licht' },
    },

    notDmTitle: 'Nur für die Spielleitung',
    notDmBody: 'Die Karten einer Kampagne sehen und bearbeiten nur Mitglieder der Spielleitung.',
    unknownTitle: 'Diese Kampagne kennt das Gerät nicht',
    unknownBody:
      'Öffne die Liste deiner Kampagnen einmal mit Verbindung. Danach lassen sich ihre Karten auch ohne Verbindung bearbeiten.',

    offlineTitle: 'Deine Karten',
    offlineIntro:
      'Kampagnen, in denen du Spielleitung bist, so wie dieses Gerät sie zuletzt mit Verbindung gesehen hat.',
    offlineEmpty:
      'Auf diesem Gerät ist noch keine Kampagne gespeichert, in der du Spielleitung bist. Öffne die Liste deiner Kampagnen einmal mit Verbindung.',
    mapCount: (count: number) => (count === 1 ? '1 Karte' : `${count} Karten`),
    home: 'Zur Startseite',

    /** Links on the server gate's screens. */
    gateOffline: 'Karten ohne Verbindung bearbeiten',
    gateWaking: 'Inzwischen Karten bearbeiten',

    /** The editor's side panel and header (src/editor/scene). */
    /** The "Hintergrund" tool (src/editor/background): generate, follow, compare and pick. */
    background: {
      tool: 'Hintergrund',
      help: 'Ein Bildmodell malt aus dem Layout und der Beschreibung ein Bild der Karte, oder du lädst ein eigenes hoch. Das Raster zeichnet die App darüber.',
      offline:
        'Hintergründe brauchen eine Verbindung: zum Erzeugen, Hochladen, für die Versionen und zum Auswählen.',
      /** The canvas button that shows or hides the picture under the layout. */
      layer: 'Hintergrund zeigen',
      upload: {
        button: 'Eigenes Bild hochladen',
        hint: 'PNG, WebP oder JPEG, bis 25 MB und 8192 Pixel Kantenlänge. Ein hochgeladenes Bild passt zu jeder Kartengröße; du legst es selbst übers Raster.',
        uploading: 'Das Bild wird hochgeladen…',
        done: 'Das Bild ist hochgeladen und ausgewählt. Leg es jetzt mit den Griffen übers Raster.',
        wrongType: 'Nimm ein PNG-, WebP- oder JPEG-Bild.',
        tooLarge: 'Das Bild ist größer als 25 MB. Nimm ein kleineres.',
        syncOffline:
          'Ohne Verbindung lässt sich die Karte nicht synchronisieren. Es wurde nichts hochgeladen.',
        syncBlocked:
          'Die Karte ließ sich nicht synchronisieren. Kläre zuerst das Problem bei der Synchronisierung (oben „Sync“), dann versuch es noch einmal. Es wurde nichts hochgeladen.',
      },
      uploaded: 'Hochgeladen',
      place: {
        title: 'Platzieren',
        help: 'Zieh das Bild, um es zu verschieben. Die Ecken skalieren es, der runde Griff darüber dreht es (mit Umschalt in 15°-Schritten).',
        hidden: 'Der Hintergrund ist ausgeblendet.',
        show: 'Einblenden',
        reset: 'Zurücksetzen',
        resetHint: 'Legt das Bild wieder so, wie es erzeugt oder hochgeladen wurde.',
        /** The picture's turn and size, e.g. "Drehung 1,5° · 20,0 × 12,0 Felder". */
        state: (rotation: string, width: string, height: string) =>
          `Drehung ${rotation}° · ${width} × ${height} Felder`,
        calibrate: 'Am Raster ausrichten',
        calibrateHint:
          'Für Bilder mit eigenem Raster: Klicke zwei Rasterpunkte im Bild und jeweils die Ecke der Karte, auf die sie gehören. Das Bild wird dann verschoben, skaliert und gedreht.',
        /** The next click of the calibration, by step 0–3. */
        steps: [
          '1. Klicke einen Rasterpunkt im Bild.',
          '2. Klicke die Rasterecke der Karte, auf die dieser Punkt gehört.',
          '3. Klicke einen zweiten Rasterpunkt im Bild, möglichst weit vom ersten entfernt.',
          '4. Klicke die Rasterecke der Karte, auf die der zweite Punkt gehört.',
        ],
        cancel: 'Abbrechen',
        failed:
          'Die Punkte lagen zu nah beieinander. Nimm zwei Punkte, die weiter auseinander liegen.',
      },
      grid: {
        label: 'Raster über dem Bild',
        hint: 'Für Bilder, die schon ein eigenes Raster haben. Ohne Bild zeigt das Brett immer das normale Raster.',
        normal: 'Normal',
        faint: 'Dezent',
        hidden: 'Aus',
      },
      notSynced:
        'Diese Karte ist noch nicht auf dem Server. Beim Erzeugen wird sie zuerst synchronisiert.',
      loadFailed: 'Die Hintergründe ließen sich nicht laden.',
      generate: 'Hintergrund erzeugen',
      regenerate: 'Neu erzeugen',
      running: 'Ein Hintergrund wird gerade erzeugt. Du kannst so lange weiterarbeiten.',
      budgetExhausted:
        'Das Bildbudget für diesen Monat ist aufgebraucht. Ab dem nächsten Monat lassen sich wieder Hintergründe erzeugen.',
      unavailable:
        'Auf dem Server ist gerade kein Bildmodell eingerichtet. Hintergründe lassen sich nicht erzeugen.',
      /** The month's spending, e.g. "Diesen Monat: 0,42 $ von 20,00 $". */
      spent: (spent: string, limit: string) => `Diesen Monat: ${spent} von ${limit}`,
      /** The picked background was made for another size. */
      pickedOutdated:
        'Der gewählte Hintergrund passt nicht mehr zur Kartengröße. Für die neue Größe braucht es ein neues Bild; bis dahin zeigt das Brett die einfache Darstellung.',
      syncing: 'Die Karte wird synchronisiert…',
      syncOffline:
        'Ohne Verbindung lässt sich die Karte nicht synchronisieren. Es wurde nichts erzeugt.',
      syncBlocked:
        'Die Karte ließ sich nicht synchronisieren. Kläre zuerst das Problem bei der Synchronisierung (oben „Sync“), dann versuch es noch einmal. Es wurde nichts erzeugt.',
      queued: 'Der Auftrag ist angenommen. Das Bild ist in etwa einer halben Minute fertig.',
      confirm: {
        title: 'Hintergrund erzeugen?',
        sync: 'Die Karte wird zuerst synchronisiert, denn der Server malt nach seiner Kopie.',
        quality:
          'Das Bildmodell malt den Hintergrund in hoher Qualität. Das dauert etwa eine halbe Minute; der Editor bleibt so lange benutzbar.',
        cost: 'Jedes Bild kostet ein paar Cent vom monatlichen Bildbudget.',
        ok: 'Erzeugen',
      },
      /** Refining a finished version with an instruction: a new version from it. */
      refine: {
        button: 'Überarbeiten',
        title: 'Version überarbeiten?',
        instruction: 'Was soll sich ändern?',
        placeholder: 'z. B. Die Brücke soll doppelt so breit sein, mit dickeren Seilen.',
        layoutHint:
          'Das Modell ändert nur, was du hier schreibst, und hält sich an die Karte. Wo Wände, Wasser und Objekte liegen und wie groß sie sind, bestimmt die Karte: Soll die Brücke im Spiel breiter werden, ändere sie im Editor und erzeuge neu.',
        result: 'Es entsteht eine neue Version; die alte bleibt.',
        ok: 'Überarbeiten',
        left: (count: number) => `noch ${count} Zeichen`,
      },
      /** A refinement's note in the gallery, with the DM's instruction. */
      refinedFrom: (instruction: string) => `Überarbeitet: „${instruction}“`,
      versions: 'Versionen',
      empty: 'Für diese Karte gibt es noch keinen Hintergrund.',
      /** The alt text of a version's picture. */
      versionAlt: (time: string) => `Hintergrund vom ${time}`,
      status: {
        queued: 'In der Warteschlange',
        running: 'Wird gemalt…',
        done: 'Fertig',
        failed: 'Fehlgeschlagen',
      },
      rejected:
        'Das Bildmodell hat diese Szene abgelehnt. Versuch es mit anderen Texten unter „Beschreibung“.',
      failed: 'Das hat nicht geklappt. Versuch es noch einmal.',
      outdated: 'Veraltet',
      outdatedHint: 'Für eine andere Kartengröße gemalt; lässt sich nicht mehr auswählen.',
      layoutChanged:
        'Das Layout hat sich seitdem geändert. Das Bild passt zur Größe, zeigt aber vielleicht nicht mehr alles richtig.',
      picked: 'Ausgewählt',
      pick: 'Auswählen',
      pickNone: 'Ohne Hintergrund',
      noneHint: 'Ohne Hintergrund zeigt das Brett die einfache Darstellung des Layouts.',
      enlarge: 'Größer ansehen',
      compare: {
        title: 'Hintergründe vergleichen',
        previous: 'Vorherige',
        next: 'Nächste',
        /** "2 von 5". */
        position: (index: number, count: number) => `${index} von ${count}`,
        grid: 'Mit dem Raster der Karte darüber, so wie das Brett es zeichnet.',
        close: 'Schließen',
      },
    },
    scene: {
      /** The toolbar entry with the scene, vibe and lighting texts. */
      tool: 'Beschreibung',
      help: 'Beschreibe den Ort in eigenen Worten. Aus diesen Texten entsteht später das Hintergrundbild.',
      /** The map's name in the editor header. */
      name: 'Name der Karte',
      nameEmpty: (previous: string) =>
        `Eine Karte braucht einen Namen. Gespeichert bleibt „${previous}“.`,
      scene: 'Szene',
      sceneHint: 'Was ist das für ein Ort? z. B. „Hängebrücke über einer nebligen Schlucht“',
      vibe: 'Stimmung',
      vibeHint: 'Wie fühlt es sich an? z. B. „angespannt, windig, grau“',
      lighting: 'Licht',
      lightingHint: 'z. B. „Abenddämmerung“, „Fackelschein“, „bewölkter Morgen“',
      /** Characters left, shown near the limit. */
      left: (count: number) => `Noch ${count} Zeichen`,
      export: 'Exportieren',
      exportTitle: 'Karte als Kartendatei (JSON) herunterladen',
    },
  },

  /** One text per error code the API can send. A new code is a type error here. */
  errors: {
    inviteInvalid:
      'Dieser Einladungslink ist abgelaufen oder wurde zurückgezogen. Frag beim Admin nach einem neuen.',
    emailInvalid: 'Diese E-Mail-Adresse sieht nicht richtig aus.',
    emailTaken: 'Mit dieser E-Mail-Adresse gibt es schon ein Konto. Melde dich damit an.',
    passwordTooShort: 'Das Passwort braucht mindestens 8 Zeichen.',
    displayNameInvalid: 'Bitte gib einen Anzeigenamen an.',
    invalidCredentials: 'E-Mail-Adresse oder Passwort stimmen nicht.',
    lockedOut: 'Zu viele Fehlversuche. Warte ein paar Minuten und versuch es dann noch einmal.',
    resetLinkInvalid:
      'Dieser Link zum Zurücksetzen ist abgelaufen oder wurde schon benutzt. Frag beim Admin nach einem neuen.',
    googleFailed: 'Die Anmeldung mit Google hat nicht geklappt. Versuch es bitte noch einmal.',
    googleNoInvite:
      'Zu diesem Google-Konto gibt es hier noch kein Konto. Für ein neues brauchst du einen Einladungslink vom Admin.',
    googleEmailTaken:
      'Mit der Adresse dieses Google-Kontos gibt es schon ein Konto. Melde dich mit Passwort an und verknüpfe Google im Profil.',
    googleAccountInUse: 'Dieses Google-Konto ist schon mit einem anderen Konto verknüpft.',
    googleAlreadyLinked: 'Mit deinem Konto ist schon ein Google-Konto verknüpft.',
    nameInvalid: 'Bitte gib einen Namen an.',
    joinCodeInvalid:
      'Diesen Code gibt es nicht. Prüf ihn oder frag deine Spielleitung nach dem aktuellen.',
    dateInvalid: 'Bitte wähle ein Datum.',
    notADm: 'Diese Person gehört nicht zur Spielleitung der Kampagne.',
    anotherSessionActive: 'In dieser Kampagne läuft schon eine Sitzung. Beende sie zuerst.',
    sessionEnded: 'Diese Sitzung ist beendet. Setze sie zuerst fort.',
    notSessionDm: 'Die Kämpfe einer Sitzung plant nur ihre Spielleitung.',
    sessionInvalid: 'Diese Sitzung gibt es in der Kampagne nicht (mehr).',
    colorInvalid: 'Ein Farbcode ist # und sechs Zeichen aus 0–9 und a–f, etwa #4da3ff.',
    notAMember: 'Diese Person gehört nicht zur Kampagne.',
    characterClassInvalid:
      'Prüf die Klassen: jede nur einmal, Stufen von 1 bis 20 und zusammen höchstens 20, eine Unterklasse erst ab Stufe 3.',
    textTooLong: 'Ein Text in der Datei ist zu lang.',
    mapSizeInvalid: 'Eine Karte ist 1 bis 40 Felder breit und hoch.',
    layoutVersionUnsupported: 'Diese Kartendatei stammt aus einer neueren Version der App.',
    cellInvalid: 'Ein Feld liegt außerhalb der Karte oder steht doppelt in der Datei.',
    featureInvalid: 'Ein Objekt auf der Karte ist unvollständig oder ragt über den Rand.',
    entranceInvalid: 'Ein Ein- oder Ausgang liegt nicht am Rand der Karte.',
    creatureTypeInvalid: 'Für eine neue Kreaturenart fehlt die Größe, oder ihr Name ist zu lang.',
    placementInvalid:
      'Dort ist kein Platz: Die Figur stünde außerhalb der Karte, auf Wand oder Abgrund oder auf einer anderen Figur.',
    characterInvalid: 'Dieser Charakter gehört nicht zur Kampagne oder ist doppelt dabei.',
    sessionNotActive: 'Diese Sitzung läuft gerade nicht. Starte sie zuerst.',
    encounterNotReady: 'Dieser Kampf kann nicht gestartet werden. Er läuft schon oder ist vorbei.',
    encounterNotActive: 'Dieser Kampf läuft gerade nicht.',
    anotherEncounterActive: 'In dieser Sitzung läuft schon ein Kampf. Beende ihn zuerst.',
    tokenNotFound: 'Diese Figur oder diesen Kampf gibt es hier nicht mehr.',
    notYourToken: 'Diese Figur darfst du nicht bewegen.',
    targetInvalid:
      'Dort kann die Figur nicht stehen: außerhalb der Karte, auf einer Wand oder über einem Abgrund.',
    nothingToUndo:
      'Da gibt es nichts mehr rückgängig zu machen. Vielleicht hat jemand die Figur inzwischen bewegt.',
    syncOutdated: 'Diese App-Version ist zu alt zum Synchronisieren. Bitte neu laden.',
    idTaken: 'Diese Kennung ist schon vergeben, in einer anderen Kampagne oder für etwas anderes.',
    itemNotFound: 'Der Server kennt diesen Eintrag nicht (mehr).',
    dependencyRejected: 'Dafür wird ein Eintrag gebraucht, der nicht gespeichert werden konnte.',
    layoutInvalid: 'Die Karte verstößt gegen die Regeln für Kartenlayouts.',
    mapInvalid: 'Diese Karte gehört nicht zur Kampagne dieser Begegnung.',
    creatureTypeNameTaken: 'In dieser Kampagne gibt es schon eine Kreaturenart mit diesem Namen.',
    statusInvalid: 'Vom Gerät aus kann eine Begegnung nur Entwurf oder Bereit sein.',
    tokenInvalid:
      'Eine Kreatur der Begegnung ist fehlerhaft: Der Name fehlt oder ist zu lang, oder die Figur steht doppelt.',
    encounterArchived: 'Diese Begegnung ist archiviert und kann nicht gestartet werden.',
    creaturesMisplaced:
      'Eine Kreatur steht nicht gültig auf der Karte. Korrigiere die Aufstellung, bevor die Begegnung bereit ist oder startet.',
    mapNotInStore: 'Diese Karte wird im Kartenspeicher dieser Kampagne nicht angeboten.',
    mapNotArchived: 'Nur archivierte Karten lassen sich löschen.',
    mapPlayed:
      'Diese Karte lässt sich nicht löschen, weil ein laufender oder beendeter Kampf sie verwendet.',
    imagesUnavailable:
      'Auf dem Server ist kein Bildmodell eingerichtet. Hintergründe können gerade nicht erzeugt werden.',
    imageBudgetExhausted:
      'Das Bildbudget für diesen Monat ist aufgebraucht. Ab dem nächsten Monat geht es wieder.',
    generationRunning: 'Für diese Karte wird schon ein Hintergrund erzeugt.',
    mapChanged:
      'Die Karte hat sich auf dem Server geändert. Synchronisiere und bestätige den Auftrag noch einmal.',
    backgroundNotFound: 'Diesen Hintergrund gibt es für diese Karte nicht.',
    backgroundOutdated: 'Dieser Hintergrund wurde für eine andere Kartengröße erzeugt.',
    instructionInvalid: 'Schreib in höchstens 500 Zeichen, was sich am Bild ändern soll.',
    itemChanged:
      'Die Kreatur hat sich auf dem Server geändert. Synchronisiere und bestätige den Auftrag noch einmal.',
    appearanceMissing: 'Beschreib erst das Aussehen, dann kann ein Porträt erzeugt werden.',
    imageNotFound: 'Dieses Bild gibt es hier nicht mehr.',
    uploadInvalid: 'Das Bild lässt sich nicht lesen. Nimm ein JPEG-, PNG- oder WebP-Bild.',
    uploadTooLarge: 'Das Bild ist zu groß. Nimm ein kleineres.',
    descriptionInvalid: 'Die Beschreibung darf höchstens 300 Zeichen lang sein.',
    descriptionMissing:
      'Schreib erst eine Beschreibung der Kampagne, dann kann ein Titelbild erzeugt werden.',
    statusNotFound: 'Diesen Zustand gibt es hier nicht (mehr).',
    statusAlreadySet: 'Die Figur hat diesen Zustand schon.',
    levelInvalid: 'Die Stufe geht von 1 bis 6.',
    notYourStatus:
      'Diesen Zustand hat jemand anderes gesetzt. Entfernen kann ihn nur die Person oder die Spielleitung.',
    fogInvalid:
      'Mit dem Nebel stimmt etwas nicht: Felder außerhalb der Karte, oder der Kampf hat keinen Nebel.',
    readOnlyConnection: 'Dieser Bildschirm schaut nur zu.',
    spawnInvalid: 'Diese Kreaturen lassen sich nicht erscheinen lassen.',
    notLocalMode: 'Ein gemeinsamer Bildschirm geht nur in der Spielweise „Gemeinsamer Bildschirm“.',
    initiativeInvalid:
      'Mit der Initiative stimmt etwas nicht: ein Wert außerhalb des Erlaubten, oder eine Figur, die nicht zum Kampf gehört.',
    hitPointsInvalid: 'Die Trefferpunkte gehen von 0 bis zum Maximum, das Maximum von 1 bis 999.',
    notBuilt: 'Das gibt es noch nicht.',
    spellInvalid: 'Mit dem Zauber stimmt etwas nicht: ein Feld ist leer, zu lang oder ungültig.',
    spellNotFound: 'Diesen Zauber gibt es (hier) nicht mehr.',
    notSpellAuthor:
      'Diese Variante kann nur ihre Autorin oder ihr Autor ändern. Leg dir eine eigene Variante an.',
    variantInUse:
      'Diese Variante benutzen noch Charaktere. Erst wenn keiner sie mehr hat, lässt sie sich löschen.',
    textModelUnavailable:
      'Auf dem Server ist kein Textmodell eingerichtet. Lege den Zauber von Hand an.',
    spellNotInWiki:
      'Diesen Zauber gibt es im Wiki (dnd2024.wikidot.com) nicht. Lege ihn von Hand an.',
    spellNotRecognized: 'Daraus ließ sich kein Zauber erkennen. Prüf den Namen oder das Foto.',
    spellImportFailed:
      'Das Wiki oder das Textmodell hat gerade nicht geantwortet. Versuch es gleich noch einmal.',
    artPromptInvalid: 'Ein Motiv braucht einen Text von höchstens 1.500 Zeichen.',
    spellNotInHandbook:
      'Diesen Zauber gibt es nicht im Spielerhandbuch 2024. Die Sammlung hat nur dessen Zauber.',
    motifSuggestionFailed:
      'Das Textmodell hat gerade kein Motiv vorgeschlagen. Versuch es noch einmal oder beschreib das Motiv selbst.',
    motifInUse:
      'Zu diesem Motiv gibt es Bilder oder ein Bild wird gerade gemalt. Nur Motive ohne Bilder lassen sich löschen.',
    glossaryInvalid:
      'Das Regelglossar ist ungültig: Jeder Eintrag braucht einen eindeutigen Namen und einen Text.',
    factionsInvalid:
      'Mit den Fraktionen stimmt etwas nicht: ein leerer oder doppelter Name, eine ungültige Farbe, mehr als 8 Fraktionen, oder eine Kreatur in einer Fraktion, die es nicht gibt.',
    revisionOutdated:
      'Die Karte wurde nach der Überarbeitung geändert. Zurücksetzen würde diese Änderung verlieren.',
  } satisfies Record<ApiErrorCode, string>,

  /** Sync and the map store (lane: sync client). */
  sync: {
    title: 'Synchronisieren',
    close: 'Schließen',
    /** "<Name> (Kopie)" for the local copy kept next to the server's version. */
    copyName: (name: string) => `${name} (Kopie)`,
    kinds: {
      campaign: 'Kampagne',
      creatureType: 'Kreaturenart',
      battleMap: 'Karte',
      encounter: 'Begegnung',
    },

    /** The status next to the "Sync" button. */
    status: {
      syncing: 'Synchronisiere…',
      allSynced: 'Alles synchronisiert',
      pendingOne: '1 Änderung nicht synchronisiert',
      pending: (count: number) => `${count} Änderungen nicht synchronisiert`,
      offline: 'Offline',
      /** `pending` is the pending text, e.g. "3 Änderungen nicht synchronisiert". */
      offlinePending: (pending: string) => `Offline – ${pending}`,
      attentionOnly: 'Nicht synchronisiert',
      reviewOne: '1 Problem prüfen',
      review: (count: number) => `${count} Probleme prüfen`,
      outdated: 'Bitte neu laden',
      reload: 'Neu laden',
      signedOut: 'Bitte neu anmelden',
      signIn: 'Anmelden',
      failed: 'Synchronisieren hat nicht geklappt.',
      button: 'Sync',
    },

    /** Marks on lists, next to "Nur auf diesem Gerät" and "Nicht synchronisiert". */
    marks: {
      conflict: 'Konflikt',
      conflictTitle:
        'Dieser Eintrag wurde auch auf dem Server geändert. Du entscheidest, welche Version gilt.',
      rejected: 'Abgelehnt',
      rejectedTitle: 'Der Server hat diese Änderungen nicht angenommen.',
      vanished: 'Nicht mehr auf dem Server',
    },

    /** The dialogs for conflicts and rejections. */
    dialog: {
      title: 'Synchronisierung prüfen',
      allDone: 'Alles erledigt.',
      failed: 'Das hat nicht geklappt. Versuch es bitte noch einmal.',
      conflictTitle: (kind: string, name: string) => `Konflikt: ${kind} „${name}“`,
      conflictBody:
        'Dieser Eintrag wurde auf diesem Gerät und auf dem Server geändert. Es wird nichts zusammengeführt: Du entscheidest, welche Version gilt.',
      startedBody:
        'Diese Begegnung wurde auf dem Server schon gestartet oder beendet. Deine Version lässt sich dort nicht mehr speichern.',
      more: (count: number) =>
        count === 1 ? 'Danach wartet noch ein Konflikt.' : `Danach warten noch ${count} Konflikte.`,
      thisDevice: 'Auf diesem Gerät',
      thisDeviceWho: 'diesem Gerät',
      onServer: 'Auf dem Server',
      unknownPerson: 'unbekannt',
      /** `when` is formatted, e.g. "14.10., 18:30". */
      changedBy: (who: string, when: string) => `Zuletzt geändert von ${who}, ${when}`,
      sizeLine: (width: number, height: number) => `${width} × ${height} Felder`,
      sizeOf: (size: string) => `Größe: ${size}`,
      statusLine: (status: string) => `Status: ${status}`,
      creatures: (count: number) => (count === 1 ? '1 Kreatur' : `${count} Kreaturen`),
      archived: 'Archiviert',
      preview: (version: string) => `Vorschau des Layouts: ${version}`,
      keepMine: 'Meine behalten',
      takeServer: 'Server-Version übernehmen',
      keepBoth: 'Beide behalten',
      saveAsDraft: 'Als neuen Entwurf speichern',
      discard: 'Verwerfen',

      problemsTitle: 'Nicht synchronisiert',
      problemsBody:
        'Diese Änderungen sind nur auf diesem Gerät. Behebe das Problem und synchronisiere erneut, nimm die Server-Version oder exportiere die Karte.',
      vanished:
        'Der Server listet diesen Eintrag nicht mehr, zum Beispiel weil du nicht mehr zur Spielleitung der Kampagne gehörst. Deine Änderungen bleiben auf diesem Gerät.',
      layoutProblems: (count: number) =>
        count === 1 ? '(1 Problem im Layout)' : `(${count} Probleme im Layout)`,
      dependsOn: (name: string) => `Hängt ab von „${name}“, das nicht gespeichert werden konnte.`,
      unknownItem: 'einem anderen Eintrag',
      serverMissing: 'Der Server hat diesen Eintrag nicht (mehr).',
      open: 'Öffnen',
      openItem: (name: string) => `${name} öffnen`,
      exportMap: 'Kartendatei exportieren',
      syncAgain: 'Erneut synchronisieren',
      useExisting: 'Vorhandene Art verwenden',
      rename: 'Umbenennen',
      renameTitle: (name: string) => `„${name}“ umbenennen`,
      renameBody:
        'In dieser Kampagne gibt es schon eine Kreaturenart mit diesem Namen. Gib der Art auf diesem Gerät einen anderen Namen.',
      newName: 'Neuer Name',
      nameInvalid: 'Bitte gib einen Namen mit höchstens 40 Zeichen an.',
      renameAndSend: 'Umbenennen und erneut senden',
    },

    /** The warning before signing out. */
    signOut: {
      title: 'Ungesicherte Änderungen',
      body: (count: number) =>
        count === 1
          ? 'Auf diesem Gerät ist noch eine Änderung nicht synchronisiert.'
          : `Auf diesem Gerät sind noch ${count} Änderungen nicht synchronisiert.`,
      issuesBody: 'Außerdem warten Konflikte oder abgelehnte Änderungen auf dich.',
      keptNote:
        'Die Daten bleiben in diesem Browser für dich erhalten, auch wenn du dich abmeldest.',
      syncNow: 'Jetzt synchronisieren',
      anyway: 'Trotzdem abmelden',
    },

    /** Campaigns made offline. */
    localCampaign: {
      newTitle: 'Neue Kampagne',
      name: 'Name der Kampagne',
      hint: 'Auch ohne Verbindung. Sie wird synchronisiert, sobald du online bist.',
      nameRequired: 'Bitte gib der Kampagne einen Namen.',
      create: 'Anlegen',
      localBody:
        'Diese Kampagne gibt es nur auf diesem Gerät. Sie wird zuerst synchronisiert; danach gibt es Beitrittscode, Einladungen, Charaktere und Sitzungen.',
    },

    /** The map store on the map list. */
    store: {
      open: 'Aus dem Kartenspeicher',
      title: 'Kartenspeicher',
      intro: 'Karten aus anderen Kampagnen, die du hier als Kopie hinzufügen kannst.',
      offlineHint: 'Der Kartenspeicher braucht eine Verbindung.',
      localHint: 'Der Kartenspeicher geht erst, wenn die Kampagne synchronisiert ist.',
      empty: 'Im Kartenspeicher gibt es gerade nichts Neues für diese Kampagne.',
      add: 'Hinzufügen',
      addBack: 'Archivierte Kopie zurückholen',
      addBackHint: 'Diese Kampagne hat eine archivierte Kopie der Karte. Sie kommt zurück.',
      addLabel: (name: string) => `${name} hinzufügen`,
      fromCampaign: (name: string) => `Aus der Kampagne „${name}“`,
      added: (name: string) => `„${name}“ ist hinzugefügt.`,
      preview: (name: string) => `Vorschau von ${name}`,
    },
  },

  /** Creature types and the bestiary (lane: bestiary). */
  bestiary: {
    title: 'Bestiarium',
    /** The bestiary's own page (knowledge/features/campaign-page.md). */
    pageTitle: (campaign: string) => `Bestiarium – ${campaign}`,
    pageIntro:
      'Die Kreaturenarten dieser Kampagne. Sie entstehen in diesem Browser und lassen sich auch ohne Verbindung bearbeiten; Symbole malen und hochladen braucht eine Verbindung.',
    notDmBody:
      'Das Bestiarium einer Kampagne sehen und bearbeiten nur Mitglieder der Spielleitung.',
    unknownBody:
      'Öffne die Liste deiner Kampagnen einmal mit Verbindung. Danach lässt sich ihr Bestiarium auch ohne Verbindung bearbeiten.',
    /** The panel on the campaign page. */
    campaignBody:
      'Goblins, Oger und was sonst im Dunkeln lauert: jede Kreaturenart mit Größe, Initiative und gemaltem Symbol, bereit für jeden Kampf.',
    campaignOpen: 'Bestiarium öffnen',
    /** How many creature types this browser has, e.g. "12 Kreaturenarten". */
    campaignCount: (count: number) =>
      count === 0
        ? 'Noch keine Kreaturenarten'
        : count === 1
          ? 'Eine Kreaturenart'
          : `${count} Kreaturenarten`,
    empty: 'Noch keine Kreaturenarten. Lege die erste an.',
    /** Over the cards from a dozen types on (knowledge/features/creature-page.md). */
    filter: 'Nach Namen filtern',
    noMatch: 'Keine Kreaturenart passt zu diesem Namen.',
    /** Accessible name of a card, e.g. "Goblin ansehen". */
    open: (name: string) => `${name} ansehen`,
    /** The initiative on a card, e.g. "Ini +2". */
    initiativeShort: (modifier: string) => `Ini ${modifier}`,
    /** The hit points on a card, e.g. "12 TP". */
    hitPointsShort: (hitPoints: number) => `${hitPoints} TP`,
    /** A creature type's own page (knowledge/features/creature-page.md). */
    page: {
      kicker: 'Kreaturenart',
      archivedKicker: 'Archivierte Kreaturenart',
      unknownTitle: 'Kreaturenart nicht gefunden',
      unknownBody: 'Diese Kreaturenart gibt es in diesem Browser nicht.',
      footprint: 'Platz',
      /** The squares a size takes, e.g. "2 × 2 Felder". */
      footprintValue: (cells: number) => `${cells} × ${cells} Felder`,
      initiative: 'Initiative',
      /** The initiative fact, e.g. "+2" or "+2 mit Vorteil". */
      initiativeValue: (modifier: string, withMode: string) =>
        withMode ? `${modifier} ${withMode}` : modifier,
      hitPoints: 'Trefferpunkte',
      /** No default hit points. */
      noHitPoints: 'nicht festgelegt',
      archivedNote:
        'Archiviert: Sie lässt sich auf Karten nicht mehr wählen. Bereits gesetzte Kreaturen behalten sie.',
      iconAfterSave:
        'Ein Symbol lässt sich erzeugen oder hochladen, sobald die Kreaturenart gespeichert ist.',
    },
    newType: 'Neue Kreaturenart',
    newTitle: 'Neue Kreaturenart',
    /** The form's title when editing, e.g. "Goblin bearbeiten". */
    editTitle: (name: string) => `${name} bearbeiten`,
    /** Accessible name of a row's edit button, e.g. "Goblin bearbeiten". */
    edit: (name: string) => `${name} bearbeiten`,
    editShort: 'Ändern',
    /** Accessible name of a row's button that picks the type, e.g. "Goblin wählen". */
    pick: (name: string) => `${name} wählen`,
    name: 'Name',
    nameHint: 'Einmalig in der Kampagne, bis zu 40 Zeichen.',
    size: 'Größe',
    /** A size and its footprint, e.g. "Groß (2 × 2 Felder)". */
    sizeOption: (size: string, cells: number) => `${size} (${cells} × ${cells} Felder)`,
    appearance: 'Aussehen',
    appearanceHint: 'Kurze Beschreibung, aus der das Symbol gemalt wird.',
    notes: 'Notizen der Spielleitung',
    notesHint: 'Nur für die Spielleitung sichtbar.',
    /** What the type's creatures roll initiative with (knowledge/features/initiative.md). */
    initiativeModifier: 'Initiative-Modifikator',
    initiativeModifierHint:
      'Wird zum W20 addiert, von −10 bis +20. Jede Kreatur auf einer Karte kann ihren eigenen haben.',
    initiativeRollMode: 'Initiative-Wurf',
    /** The type's default maximum (knowledge/features/hit-points.md). */
    hitPoints: 'Trefferpunkte',
    hitPointsHint:
      'Mit wie vielen Trefferpunkten ihre Kreaturen in den Kampf gehen, 1 bis 999. Leer lassen, wenn du sie nicht mitzählst. Jede Kreatur auf einer Karte kann eigene haben.',
    create: 'Anlegen',
    save: 'Speichern',
    cancel: 'Abbrechen',
    archive: 'Archivieren',
    /** Closing the creature dialog over the editor with unsaved changes. */
    dialogDiscard: 'Ungespeicherte Änderungen gehen verloren. Trotzdem schließen?',
    dialogDiscardYes: 'Verwerfen und schließen',
    dialogDiscardNo: 'Weiter bearbeiten',
    restore: 'Zurückholen',
    /** Accessible name of the button that brings an archived type back, e.g. "Goblin zurückholen". */
    restoreLabel: (name: string) => `${name} zurückholen`,
    /** The collapsed part with archived types, e.g. "Archiviert (2)". */
    archived: (count: number) => `Archiviert (${count})`,
    saveFailed: 'Speichern auf diesem Gerät hat nicht geklappt. Versuch es bitte noch einmal.',
    problems: {
      nameMissing: 'Gib einen Namen an.',
      nameTooLong: 'Der Name darf höchstens 40 Zeichen haben.',
      nameTaken: 'Diese Kampagne hat schon eine Kreaturenart mit diesem Namen.',
      appearanceTooLong: 'Das Aussehen darf höchstens 500 Zeichen haben.',
      notesTooLong: 'Die Notizen dürfen höchstens 2000 Zeichen haben.',
      initiativeInvalid: 'Der Initiative-Modifikator ist eine ganze Zahl von −10 bis +20.',
      hitPointsInvalid: 'Die Trefferpunkte sind eine ganze Zahl von 1 bis 999, oder leer.',
    } satisfies Record<import('../bestiary/creatureTypes').CreatureTypeProblem, string>,
    /** The icon part of an existing type's form (knowledge/features/token-icons.md). */
    icon: {
      title: 'Symbol',
      help: 'Ein Bildmodell malt aus Name und Aussehen ein Symbol, oder du lädst ein eigenes Bild hoch. Alle Kreaturen dieser Art zeigen es auf dem Brett.',
      generate: 'Symbol erzeugen',
      regenerate: 'Neues Symbol erzeugen',
      notSynced:
        'Diese Kreaturenart ist noch nicht auf dem Server. Synchronisiere sie zuerst, dann lässt sich ein Symbol erzeugen oder hochladen.',
      syncNow: 'Jetzt synchronisieren',
      syncing: 'Die Kreaturenart wird synchronisiert…',
      /** Why the type couldn't be synced; generating adds `nothingGenerated`. */
      syncOffline: 'Ohne Verbindung lässt sich die Kreaturenart nicht synchronisieren.',
      syncBlocked:
        'Die Kreaturenart ließ sich nicht synchronisieren. Kläre zuerst das Problem bei der Synchronisierung (oben „Sync“), dann versuch es noch einmal.',
      fixFirst: 'Prüf erst die Eingaben oben.',
      nothingGenerated: 'Es wurde nichts erzeugt.',
      /** The alt text of a type's icon in the list, e.g. "Symbol: Goblin". */
      alt: (name: string) => `Symbol: ${name}`,
    },
  },

  /** Icons and portraits: the gallery shared by creature types and characters (src/tokenImages). */
  tokenImages: {
    offline:
      'Bilder brauchen eine Verbindung: zum Erzeugen, zum Hochladen, für die Versionen und zum Auswählen.',
    loadFailed: 'Die Bilder ließen sich nicht laden.',
    /** The picked image above the versions, e.g. "Ausgewähltes Bild: Goblin". */
    pickedAlt: (name: string) => `Ausgewähltes Bild: ${name}`,
    noneHint: 'Ohne Bild zeigt die Figur auf dem Brett den Anfangsbuchstaben.',
    pickNone: 'Ohne Bild',
    pick: 'Auswählen',
    picked: 'Ausgewählt',
    versions: 'Versionen',
    empty: 'Noch keine Bilder.',
    /** A version's alt text and accessible name, e.g. "Bild vom 15.10., 18:30". */
    versionAlt: (time: string) => `Bild vom ${time}`,
    status: {
      queued: 'In der Warteschlange',
      running: 'Wird gemalt…',
      done: 'Fertig',
      failed: 'Fehlgeschlagen',
    } satisfies Record<import('../api/types').AssetStatus, string>,
    kind: {
      generated: 'Erzeugt',
      uploaded: 'Hochgeladen',
      restyled: 'Im Token-Stil',
    },
    rejected:
      'Das Bildmodell hat dieses Bild abgelehnt. Versuch es mit einer anderen Beschreibung unter „Aussehen“.',
    failed: 'Das hat nicht geklappt. Versuch es noch einmal.',
    running: 'Ein Bild wird gerade gemalt. Das dauert etwa eine halbe Minute.',
    queued:
      'Der Auftrag ist angenommen. Das Bild ist in etwa einer halben Minute fertig und wird dann ausgewählt.',
    budgetExhausted:
      'Das Bildbudget für diesen Monat ist aufgebraucht. Ab dem nächsten Monat lassen sich wieder Bilder erzeugen.',
    unavailable:
      'Auf dem Server ist gerade kein Bildmodell eingerichtet. Bilder lassen sich nicht erzeugen.',
    /** The month's spending, e.g. "Diesen Monat: 0,42 $ von 20,00 $". */
    spent: (spent: string, limit: string) => `Diesen Monat: ${spent} von ${limit}`,
    confirm: {
      iconTitle: 'Symbol erzeugen?',
      portraitTitle: 'Porträt erzeugen?',
      coverTitle: 'Titelbild erzeugen?',
      coverFrom:
        'Das Bildmodell malt das Titelbild aus dem Namen und der Beschreibung der Kampagne.',
      restyleTitle: 'Im Token-Stil umwandeln?',
      iconFrom:
        'Das Bildmodell malt das Symbol aus dem Namen und dem Aussehen. Die Kreaturenart wird zuerst synchronisiert, denn der Server malt nach seiner Kopie.',
      portraitFrom: 'Das Bildmodell malt das Porträt aus dem Namen und dem Aussehen.',
      restyleFrom:
        'Das Bildmodell malt die Person oder Figur auf dem hochgeladenen Bild im Stil der anderen Figuren. Es entsteht eine neue Version; das hochgeladene Bild bleibt.',
      quality:
        'Das Bild wird in hoher Qualität gemalt und ist in etwa einer halben Minute fertig. Dann wird es gleich ausgewählt; die früheren Versionen bleiben.',
      cost: 'Jedes Bild kostet ein paar Cent vom monatlichen Bildbudget, das sich alle teilen.',
      ok: 'Erzeugen',
      restyleOk: 'Umwandeln',
    },
    restyle: 'Im Token-Stil umwandeln',
    upload: 'Bild hochladen',
    uploaded: 'Das Bild ist hochgeladen und ausgewählt.',
    crop: {
      title: 'Bildausschnitt wählen',
      help: 'Schieb das Bild zurecht und zoome mit zwei Fingern, dem Mausrad oder dem Regler. Hochgeladen wird nur dieser Ausschnitt.',
      zoom: 'Vergrößerung',
      opening: 'Das Bild wird geöffnet…',
      unreadable: 'Dieses Bild lässt sich nicht öffnen. Nimm ein JPEG-, PNG- oder WebP-Bild.',
      failed: 'Der Ausschnitt ließ sich nicht erstellen. Versuch es noch einmal.',
      alt: 'Das gewählte Bild',
      ok: 'Hochladen',
    },
  },

  /** The editor's encounter mode: creatures, placement, ready (lane: bestiary). */
  /** An encounter's factions (knowledge/features/factions.md). */
  factions: {
    title: 'Fraktionen',
    /** The default faction while the DM hasn't renamed it. */
    defaultName: 'Gegner',
    /** A new faction's name, e.g. "Fraktion 2". */
    newName: (n: number) => `Fraktion ${n}`,
    help: 'Jede Fraktion hat ihre eigene Ringfarbe. Zieh eine Kreatur am Griff ⠿ in eine andere Fraktion, oder wähle mit dem Griff und den Pfeiltasten.',
    defaultHint: 'Neue Kreaturen kommen in die erste Fraktion. Sie lässt sich nicht löschen.',
    add: 'Fraktion hinzufügen',
    full: 'Mehr als 8 Fraktionen gehen nicht.',
    name: 'Name der Fraktion',
    nameLength: 'Der Name braucht 1 bis 40 Zeichen.',
    nameTaken: 'Diesen Namen hat schon eine andere Fraktion.',
    /** The delete button's accessible name, e.g. "Verbündete löschen". */
    remove: (name: string) => `${name} löschen`,
    /** After deleting, its creatures are in the first faction, e.g. "Gegner". */
    removed: (name: string, to: string) =>
      `${name} gelöscht. Ihre Kreaturen gehören jetzt zu ${to}.`,
    empty: 'Keine Kreatur. Zieh eine hierher.',
    /** The drag handle's accessible name, e.g. "Goblin 1 verschieben". */
    handle: (label: string) => `${label} verschieben`,
    handleHint: 'Ziehen oder Pfeiltasten hoch und runter wechseln die Fraktion.',
    /** Announced after a move, e.g. "Goblin 1 gehört jetzt zu Verbündete." */
    moved: (label: string, faction: string) => `${label} gehört jetzt zu ${faction}.`,
    /** The creature's faction in the select panel, the spawn bar and the DM's token card. */
    label: 'Fraktion',
    /** The colour button's accessible name, e.g. "Ringfarbe von Gegner". */
    colorOf: (name: string) => `Ringfarbe von ${name}`,
    custom: 'Eigener Farbcode',
    addCustom: 'Eigene Farbe',
    colorInvalid: 'Ein Farbcode ist # und sechs Zeichen aus 0–9 und a–f, etwa #4cc76a.',
    /** Names of the offered colours, in the order of FACTION_RINGS. */
    swatches: ['Rot', 'Blau', 'Grün', 'Orange', 'Lila', 'Türkis', 'Pink', 'Zitronengelb', 'Weiß'],
    pick: (name: string) => `Farbe ${name}`,
  },

  encounterEditor: {
    title: 'Begegnung',
    tools: {
      place: 'Platzieren',
      select: 'Auswählen',
      factions: 'Fraktionen',
    },
    // The map mode's list of encounters, opened from the header.
    listTitle: 'Begegnungen',
    /** The header button, e.g. "Begegnungen (2)"; the count leaves out archived ones. */
    menu: (count: number) => (count === 0 ? 'Begegnungen' : `Begegnungen (${count})`),
    menuFlagged: 'Auf einer Begegnung steht eine Kreatur nicht mehr gültig.',
    listEmpty: 'Noch keine Begegnung auf dieser Karte.',
    newEncounter: 'Neue Begegnung',
    /** "Neue Begegnung" asks which session the fight goes in. */
    pickSession: 'Für welche Sitzung?',
    noSession:
      'Du leitest keine geplante oder laufende Sitzung. Lege auf der Kampagnenseite eine an; danach synchronisieren.',
    /** The session a fight belongs to, e.g. "Sitzung: Die Seilbrücke". */
    sessionOf: (title: string) => `Sitzung: ${title}`,
    archive: 'Archivieren',
    restore: 'Zurückholen',
    /** Accessible names of the list's archive and restore buttons. */
    archiveLabel: (name: string) => `${name} archivieren`,
    restoreLabel: (name: string) => `${name} zurückholen`,
    /** The collapsed part with archived encounters, e.g. "Archiviert (1)". */
    archived: (count: number) => `Archiviert (${count})`,
    misplacedMark: 'Eine Kreatur steht auf dieser Karte nicht mehr gültig.',
    // The header in encounter mode.
    encounterName: 'Name der Begegnung',
    encounterNameInvalid: 'Der Name braucht 1 bis 80 Zeichen.',
    /** The map's name in the header, e.g. "Karte: Klamm". */
    mapOf: (name: string) => `Karte: ${name}`,
    backToMap: 'Zur Karte',
    backToMapShort: 'Karte',
    notFoundTitle: 'Diese Begegnung gibt es hier nicht',
    notFoundBody:
      'Sie liegt nicht auf diesem Gerät, gehört zu einer anderen Karte, oder der Link stimmt nicht.',
    // The placement tool.
    placePickFirst:
      'Wähle eine Kreaturenart oder lege eine neue an. Ein Klick auf ein Feld stellt sie dorthin.',
    /** `name` is the picked type, e.g. "Goblin". */
    placeHelp: (name: string) =>
      `${name}: Ein Klick auf ein Feld stellt eine Kreatur dorthin (oben links ihrer Fläche). Rot heißt: Dort kann sie nicht stehen.`,
    // The select tool.
    selectHelp: 'Klicke eine Kreatur an, um sie zu bearbeiten. Ziehen verschiebt sie.',
    selectKeys: 'Entf entfernt die Kreatur, Esc hebt die Auswahl auf.',
    label: 'Bezeichnung',
    labelInvalid: 'Die Bezeichnung braucht 1 bis 40 Zeichen.',
    /** This creature's own initiative, over its type's (knowledge/features/initiative.md). */
    initiativeModifier: 'Initiative-Modifikator',
    /** The field's placeholder while empty, e.g. "Wie die Art (+2)". */
    initiativeFromType: (modifier: string) => `Wie die Art (${modifier})`,
    initiativeModifierHint: 'Leer lassen für den Wert der Kreaturenart.',
    initiativeModifierInvalid: 'Eine ganze Zahl von −10 bis +20, oder leer.',
    initiativeRollMode: 'Initiative-Wurf',
    /** The empty choice, e.g. "Wie die Art (Vorteil)". */
    rollModeFromType: (mode: string) => `Wie die Art (${mode})`,
    /** This creature's own starting hit points (knowledge/features/hit-points.md). */
    hitPoints: 'Trefferpunkte',
    /** The field's placeholder while empty, e.g. "Wie die Art (12)" or "Wie die Art (keine)". */
    hitPointsFromType: (hitPoints: number | null) =>
      `Wie die Art (${hitPoints === null ? 'keine' : hitPoints})`,
    hitPointsHint: 'Leer lassen für den Wert der Kreaturenart.',
    hitPointsInvalid: 'Eine ganze Zahl von 1 bis 999, oder leer.',
    type: 'Art',
    size: 'Größe',
    position: 'Feld',
    /** A cell, e.g. "3, 4". */
    cell: (x: number, y: number) => `${x}, ${y}`,
    remove: 'Entfernen',
    // The encounter itself.
    archivedBadge: 'Archiviert',
    ready: 'Bereit',
    readyHint: 'Setze die Begegnung von Hand auf bereit, wenn sie gespielt werden kann.',
    readyArchived: 'Eine archivierte Begegnung kann nicht bereit sein. Hol sie zuerst zurück.',
    /** `labels` lists the creatures, e.g. "Goblin 2, Goblin 3". */
    readyMisplaced: (labels: string) =>
      `Bereit geht erst, wenn alle Kreaturen gültig stehen. Nicht gültig: ${labels}.`,
    readyBroken: (labels: string) =>
      `Die Karte hat sich geändert: ${labels} steht nicht mehr gültig. Die Begegnung bleibt bereit, lässt sich aber erst starten, wenn das behoben ist.`,
    /** `status` is the encounter's, e.g. "Läuft". */
    readOnly: (status: string) =>
      `Diese Begegnung ist ${status.toLowerCase()} und gehört dem Server. Hier lässt sie sich nur ansehen, auf der Karte von damals.`,
    // Starting.
    start: 'Starten',
    startNeedsReady: 'Zum Starten muss die Begegnung bereit sein.',
    startOffline: 'Zum Starten brauchst du eine Verbindung zum Server.',
    startNeedsSession:
      'Zum Starten muss die Sitzung dieses Kampfs laufen, und du musst sie leiten.',
    startArchived: 'Eine archivierte Begegnung lässt sich nicht starten.',
    startMisplaced: 'Starten geht erst, wenn alle Kreaturen gültig stehen.',
    startBlocked:
      'Erst muss ein Konflikt oder eine abgelehnte Änderung gelöst werden. Schau in den Synchronisierungsstatus.',
  },

  /** The rules glossary (knowledge/features/rules-glossary.md); its texts come from the server. */
  rules: {
    glossary: {
      back: '← Zurück',
      close: 'Erklärung schließen',
      /** On a status of a token card, for the condition's glossary entry. */
      explain: 'Was bedeutet das?',
      upload: {
        title: 'Regelglossar übernehmen',
        intro:
          'Lädt das Regelglossar des Spielerhandbuchs (regelglossar.json aus scripts/glossary-seed.mjs) hoch und ersetzt das bisherige. Die Texte bleiben außerhalb des Repositorys.',
        pick: 'regelglossar.json',
        start: 'Hochladen',
        done: (count: number) => `${count} Einträge übernommen.`,
        current: (count: number) =>
          count === 0 ? 'Noch kein Glossar hochgeladen.' : `Zurzeit ${count} Einträge.`,
      },
    },
  },

  /**
   * Statuses (stage 9, lane: card and status lists). `library`: the German names of the 15
   * conditions of the 2024 rules, by their fixed key (knowledge/features/statuses.md).
   */
  statuses: {
    library: {
      blinded: 'Blind',
      charmed: 'Bezaubert',
      deafened: 'Taub',
      exhaustion: 'Erschöpfung',
      frightened: 'Verängstigt',
      grappled: 'Gepackt',
      incapacitated: 'Kampfunfähig',
      invisible: 'Unsichtbar',
      paralyzed: 'Gelähmt',
      petrified: 'Versteinert',
      poisoned: 'Vergiftet',
      prone: 'Liegend',
      restrained: 'Festgesetzt',
      stunned: 'Betäubt',
      unconscious: 'Bewusstlos',
      concentration: 'Konzentration',
    } as Record<string, string>,
    /** A status's level, e.g. "Stufe 2". */
    level: (level: number) => `Stufe ${level}`,
    /** A status with its level, e.g. "Erschöpfung 2". */
    withLevel: (name: string, level: number) => `${name} ${level}`,
    /** Who put a status on, e.g. "von Eli". */
    appliedBy: (name: string) => `von ${name}`,
    /** Someone who isn't (any more) in the campaign. */
    someone: 'jemandem',
    /** Who put a status on when it came from the shared screen: "von Tisch". */
    table: 'Tisch',
    /** The status picker on the token card (knowledge/features/statuses.md, "What the picker shows"). */
    picker: {
      title: (label: string) => `Zustand für ${label}`,
      dmList: 'Deine Zustandsliste (Spielleitung)',
      characterList: (name: string) => `Zustandsliste von ${name}`,
      noLists:
        'Du hast keinen Charakter in diesem Kampf und damit keine Zustandsliste. Die Spielleitung kann Zustände setzen.',
      emptyList: 'In dieser Zustandsliste steht nichts.',
      loadFailed: 'Die Zustandslisten ließen sich nicht laden.',
      /** A status the token already has, next to its name. */
      set: 'gesetzt',
      /** Accessible name of a status button: adds it, or takes it off when it is set. */
      add: (name: string) => `${name} setzen`,
      remove: (name: string) => `${name} entfernen`,
      help: 'Tippe auf einen Zustand, um ihn zu setzen. Ein gesetzter Zustand geht mit einem zweiten Tippen wieder weg, wenn du ihn gesetzt hast.',
      done: 'Fertig',
    },
    /** The status list editor on a character and for the DM (knowledge/features/statuses.md, "Status lists"). */
    list: {
      title: 'Zustandsliste',
      dmTitle: 'Meine Zustandsliste (Spielleitung)',
      help: 'Aus dieser Liste wählt man im Kampf die Zustände für die Figur aus.',
      dmHelp:
        'Aus dieser Liste wählst du im Kampf als Spielleitung Zustände aus, vor den Listen der Charaktere. Sie gehört dir, in dieser Kampagne.',
      /** The toggle on a character's row, e.g. "Zustandsliste von Brom". */
      show: (name: string) => `Zustandsliste von ${name}`,
      showDm: 'Zustandsliste zeigen',
      hide: 'Zuklappen',
      offline: 'Zustandslisten brauchen eine Verbindung: zum Ansehen und zum Ändern.',
      loadFailed: 'Die Zustandsliste ließ sich nicht laden.',
      empty: 'Die Liste ist leer.',
      readOnly: 'Ändern können sie die Person, der der Charakter gehört, und die Spielleitung.',
      moveUp: (name: string) => `${name} nach oben`,
      moveDown: (name: string) => `${name} nach unten`,
      remove: (name: string) => `${name} aus der Liste nehmen`,
      addLabel: 'Zustand in die Liste',
      add: 'Hinzufügen',
      allListed: 'Alle Zustände der Kampagne stehen schon in der Liste.',
      custom: 'eigener',
      levels: 'mit Stufen',
      /** Shows a custom status's icon gallery, e.g. "Symbol von Verhext". */
      icon: (name: string) => `Symbol von ${name}`,
    },
    /** "Eigener Zustand": a custom status, added to the list it is made in. */
    custom: {
      open: 'Eigener Zustand',
      title: 'Eigener Zustand',
      name: 'Name',
      iconDescription: 'Was das Symbol zeigen soll',
      iconHint: 'Kurz, etwa „ein lila Auge in einer Hand“. Daraus wird das Symbol gemalt.',
      hasLevels: 'hat Stufen (1 bis 6)',
      create: 'Anlegen',
      created: (name: string) =>
        `„${name}“ steht jetzt in der Liste. Das Symbol lässt sich unten erzeugen.`,
    },
    /** A custom status's icon gallery (knowledge/features/token-icons.md, the same style). */
    icon: {
      title: 'Symbol',
      help: 'Das Symbol wird im selben Stil wie die anderen Zustände gemalt. Ohne Symbol zeigt der Zustand seinen Anfangsbuchstaben.',
      generate: 'Symbol erzeugen',
      regenerate: 'Neues Symbol erzeugen',
      confirmTitle: 'Symbol erzeugen?',
      confirmFrom:
        'Das Bildmodell malt das Symbol aus dem Namen und der Beschreibung des Zustands.',
    },
  },

  /** The token card, removing tokens and their lists (stage 9, lane: card and status lists). */
  tokenCard: {
    /** The card's accessible name. */
    label: 'Figurenkarte',
    /** The card's accessible name when it shows a cell. */
    cellLabel: 'Feld',
    fold: 'Karte einklappen',
    unfold: 'Karte aufklappen',
    close: 'Karte schließen',
    /** Under a character's label, e.g. "Charakter von Eli". */
    characterOf: (name: string) => `Charakter von ${name}`,
    /** Under a creature's label; the board state doesn't carry the creature type's name. */
    creature: 'Kreatur',
    /** The picture's alt text, e.g. "Bild: Goblin 3". */
    pictureAlt: (label: string) => `Bild: ${label}`,
    statuses: 'Zustände',
    noStatuses: 'Keine Zustände.',
    addStatus: 'Status hinzufügen',
    show: 'Zeigen',
    remove: 'Vom Feld nehmen',
    /** On a stack row, e.g. "Goblin 3 vom Feld nehmen". */
    removeRow: (label: string) => `${label} vom Feld nehmen`,
    /** The options of a status the person may change. */
    statusRemove: 'Entfernen',
    /** The condition's rules from the glossary, under an opened status. */
    statusExplained: (name: string) => `Regeln: ${name}`,
    levelDown: (name: string) => `${name}: Stufe senken`,
    levelUp: (name: string) => `${name}: Stufe erhöhen`,
    /** A stack: how many tokens share the tapped cell. */
    stack: (count: number) => `${count} Figuren auf diesem Feld`,
    /** A stack row's accessible name: "Goblin 3 auswählen" or "Goblin 3 ansehen". */
    selectRow: (label: string) => `${label} auswählen`,
    viewRow: (label: string) => `${label} ansehen`,
    /** Next to the selected token's row. */
    selectedMark: 'ausgewählt',
    needsConnection: 'Dafür braucht es eine Verbindung zum Tisch.',
    statusFailed: 'Der Zustand ist nicht angekommen. Versuch es bitte noch einmal.',
    removeFailed: 'Das Wegnehmen ist nicht angekommen. Versuch es bitte noch einmal.',
    restoreFailed: 'Das Zurückholen ist nicht angekommen. Versuch es bitte noch einmal.',
    /** Hit points and the dead mark, the session DM's (knowledge/features/hit-points.md). */
    hitPoints: 'Trefferpunkte',
    /** Between what the creature has left and its maximum, as in "7 von 12". */
    hitPointsMax: 'von',
    hitPointsOf: (label: string) => `Trefferpunkte von ${label}`,
    maxHitPointsOf: (label: string) => `Höchste Trefferpunkte von ${label}`,
    /** A creature without a maximum yet. */
    hitPointsNone: 'Noch keine Trefferpunkte. Trag ein Maximum ein, um sie zu zählen.',
    hitPointsInvalid: 'Von 0 bis zum Maximum; das Maximum von 1 bis 999.',
    hitPointsSave: 'Eintragen',
    hitPointsFailed: 'Die Trefferpunkte sind nicht angekommen. Versuch es bitte noch einmal.',
    markDead: 'Als tot markieren',
    revive: 'Wiederbeleben',
    /** Next to a dead creature's label, for everyone. */
    dead: 'tot',
    deadFailed: 'Das ist nicht angekommen. Versuch es bitte noch einmal.',
    /** The undo bar after removing (knowledge/features/removing-tokens.md). */
    removed: (label: string) => `${label} vom Feld genommen`,
    undo: 'Rückgängig',
    /** The DM's list of removed tokens, in the fight's top bar. */
    removedList: 'Vom Feld genommen',
    removedListCount: (count: number) => `Vom Feld genommen (${count})`,
    restore: 'Zurückholen',
    /** A removed token's accessible restore name, e.g. "Goblin 3 zurückholen". */
    restoreRow: (label: string) => `${label} zurückholen`,
    /** When a token was taken off, e.g. "um 20:15". */
    removedAt: (time: string) => `um ${time}`,
  },

  /** Fog of war and creature spawn (fog frontend lane). */
  fog: {
    /** Tapping a hidden cell as a player: no terrain, no height. */
    unexplored: 'Unerkundet',
    /** The closed-eye mark's accessible name. */
    hiddenMark: 'Verborgen',
    needsConnection: 'Dafür braucht es eine Verbindung zum Tisch.',

    /** The session DM's board: fog mode, previews, the confirm bar. */
    board: {
      fogButton: 'Nebel',
      playerView: 'Spieleransicht',
      /** Shown while "Spieleransicht" is on. */
      playerViewNote: 'So sehen die Spielenden den Tisch. Es wird nichts gesendet.',
      toolsLabel: 'Nebelwerkzeuge',
      tools: { area: 'Bereich', brush: 'Pinsel', rect: 'Rechteck' },
      reveal: 'Aufdecken',
      hide: 'Verdecken',
      directionLabel: 'Felder',
      hints: {
        area: 'Tippe auf ein Feld, um einen Bereich zu wählen.',
        brush: 'Tippe auf die Felder, die du ändern willst.',
        rectFirst: 'Tippe auf die erste Ecke.',
        rectSecond: 'Tippe auf die gegenüberliegende Ecke.',
      },
      noArea: 'Auf diesem Feld liegt kein Bereich.',
      chooseArea: 'Welcher Bereich?',
      /** "12 Felder aufdecken?" / "1 Feld verdecken?" */
      confirmReveal: (count: number) => `${count} ${count === 1 ? 'Feld' : 'Felder'} aufdecken?`,
      confirmHide: (count: number) => `${count} ${count === 1 ? 'Feld' : 'Felder'} verdecken?`,
      nothingToChange: 'Diese Felder sind schon so.',
      cancel: 'Abbrechen',
      undo: 'Rückgängig',
      /** The undo bar after a change, e.g. "12 Felder aufgedeckt". */
      revealed: (count: number) => `${count} ${count === 1 ? 'Feld' : 'Felder'} aufgedeckt`,
      hidden: (count: number) => `${count} ${count === 1 ? 'Feld' : 'Felder'} verdeckt`,
      failed: 'Die Änderung ist nicht angekommen. Versuch es bitte noch einmal.',
      undoFailed: 'Das Rückgängigmachen ist nicht angekommen. Versuch es bitte noch einmal.',
    },

    /** The token card's buttons for a creature. */
    token: {
      reveal: 'Aufdecken',
      hide: 'Verbergen',
      revealAllHere: 'Alle verborgenen hier',
      /** A note on a hidden creature's card. */
      hiddenNote: 'Verborgen: Nur du siehst diese Kreatur.',
      /** The undo bar, e.g. "Goblin aufgedeckt". */
      revealed: (label: string) => `${label} aufgedeckt`,
      hidden: (label: string) => `${label} verborgen`,
      revealedMany: (count: number) => `${count} Kreaturen aufgedeckt`,
      failed: 'Das Aufdecken oder Verbergen ist nicht angekommen. Versuch es bitte noch einmal.',
    },

    /** "Kreatur hinzufügen": the picker, placing, the confirm bar (creature-spawn.md). */
    spawn: {
      button: 'Kreatur hinzufügen',
      pickerTitle: 'Welche Kreatur?',
      usedHere: 'In diesem Kampf',
      others: 'Weitere Arten',
      loading: 'Arten werden geladen…',
      loadFailed: 'Die Arten konnten nicht geladen werden.',
      empty: 'Diese Kampagne hat noch keine Kreaturenart.',
      /** A type's button, e.g. "Goblin hinzufügen". */
      pick: (name: string) => `${name} hinzufügen`,
      newType: 'Neue Art',
      newName: 'Name',
      newSize: 'Größe',
      newCreate: 'Anlegen',
      newNameTaken: 'Diese Kampagne hat schon eine Art mit diesem Namen.',
      newFailed: 'Die Art konnte nicht angelegt werden. Versuch es bitte noch einmal.',
      close: 'Schließen',
      /** While placing; `name` is the picked type. */
      placing: (name: string) =>
        `${name}: Tippe auf Felder, um Kreaturen zu platzieren. Tippe auf eine platzierte Kreatur, um sie wegzunehmen.`,
      /** Chips of what is placed, e.g. "Goblin × 2". */
      placed: (name: string, count: number) => `${name} × ${count}`,
      otherType: 'Andere Art',
      done: 'Fertig',
      /** The confirm bar: "3 Kreaturen erscheinen lassen?" */
      confirm: (count: number) =>
        `${count} ${count === 1 ? 'Kreatur' : 'Kreaturen'} erscheinen lassen?`,
      hidden: 'Verborgen',
      appear: 'Erscheinen lassen',
      cancel: 'Abbrechen',
      back: 'Weiter platzieren',
      /** The undo bar, e.g. "3 Kreaturen erschienen". */
      appeared: (count: number) => `${count} ${count === 1 ? 'Kreatur' : 'Kreaturen'} erschienen`,
      undo: 'Rückgängig',
      failed: 'Die Kreaturen sind nicht angekommen. Versuch es bitte noch einmal.',
    },

    /** The map editor, encounter mode. */
    editor: {
      tool: 'Nebel',
      /** The panel's heading for areas. */
      areas: 'Bereiche',
      turnOn: 'Nebel einschalten',
      turnOnHelp:
        'Mit Nebel ist die ganze Karte für die Spielenden verdeckt. Danach deckst du auf, was sie zuerst sehen sollen.',
      turnOff: 'Nebel ausschalten',
      on: 'Nebel an',
      shapes: { brush: 'Pinsel', rect: 'Rechteck', fill: 'Füllen' },
      shapesLabel: 'Werkzeug',
      reveal: 'Aufdecken',
      hide: 'Verdecken',
      modeLabel: 'Wirkung',
      revealAll: 'Alles aufdecken',
      hideAll: 'Alles verdecken',
      counts: (hidden: number, total: number) => `${hidden} von ${total} Feldern verdeckt`,
      help: 'Ziehen oder Klicken verdeckt oder deckt auf. Verdeckte Felder siehst du schraffiert; die Spielenden sehen dort nichts.',
      /** The cells chosen for a new area or a redraw. */
      selectCells: 'Felder wählen',
      selectCellsHelp:
        'Schalte „Felder wählen“ ein und male mit dem Pinsel oder Rechteck die Felder eines Bereichs, statt Nebel zu ändern.',
      selectionCount: (count: number) => `${count} ${count === 1 ? 'Feld' : 'Felder'} gewählt`,
      clearSelection: 'Auswahl aufheben',
      createArea: 'Bereich anlegen',
      areaName: 'Name des Bereichs',
      areaNameInvalid: 'Der Name braucht 1 bis 40 Zeichen.',
      noAreas: 'Noch kein Bereich.',
      areaCells: (count: number) => `${count} ${count === 1 ? 'Feld' : 'Felder'}`,
      rename: 'Umbenennen',
      redraw: 'Neu zeichnen',
      delete: 'Löschen',
      renameLabel: (name: string) => `${name} umbenennen`,
      redrawLabel: (name: string) => `${name} mit der Auswahl neu zeichnen`,
      deleteLabel: (name: string) => `${name} löschen`,
      showLabel: (name: string) => `${name} auf der Karte zeigen`,
      /** The creature panel's switch and the placement option. */
      hiddenSwitch: 'Verborgen',
      hiddenHelp: 'Nur du siehst diese Kreatur, bis du sie am Tisch aufdeckst.',
      placeHidden: 'Verborgen platzieren',
      placeHiddenHelp: 'Neue Kreaturen werden verborgen hingestellt.',
      /** The Prüfung note: an entrance lies entirely in the fog. */
      checksTitle: 'Prüfung',
      entranceInFog: (label: string) => `${label} liegt ganz im Nebel.`,
      entranceInFogHint: 'Meist beginnen die Charaktere dort. Die Begegnung kann trotzdem starten.',
      /** An entrance without a label. */
      entrance: 'Ein Eingang',
      /** Unnumbered creatures in an encounter with fog. */
      numbersNote: 'Mit Nebel bekommen Kreaturen ihre Nummer erst, wenn die Spielenden sie sehen.',
    },
  },

  /** The spectator screen and the join page (spectator lane). */
  spectator: {
    /** Accessible name of the screen. */
    screen: 'Zuschaueransicht',
    connecting: 'Verbinde mit dem Tisch …',
    reconnecting: 'Die Verbindung ist weg. Ich versuche es wieder …',
    offline: 'Kein Netz. Sobald es wieder da ist, geht es weiter.',
    paused: 'Pausiert. Tippe auf den Bildschirm, um fortzufahren.',
    idle: 'Pausiert, weil länger nichts los war. Tippe auf den Bildschirm, um fortzufahren.',
    denied: 'Du hast keinen Zugang zu dieser Sitzung.',
    deniedHint: 'Scanne den QR-Code der Sitzung noch einmal oder gib den Beitrittscode ein.',
    toJoin: 'Zum Beitreten',
    toHome: 'Zur Startseite',
    notStarted: 'Noch nicht gestartet',
    notStartedHint:
      'Der Kampf erscheint hier von selbst, sobald die Spielleitung die Sitzung startet.',
    ended: 'Sitzung beendet',
    endedHint: 'Wird die Sitzung fortgesetzt, tippe auf den Bildschirm.',
    waiting: 'Der nächste Kampf beginnt gleich',
    sessionDate: (date: string) => `Sitzung vom ${date}`,
    scanToJoin: 'Scannen, um mitzuspielen oder zuzuschauen',
    qrLabel: 'QR-Code zum Beitreten',
    characters: 'Die Helden',
    noCharacters: 'Noch keine Helden in dieser Kampagne.',
    /** Accessible name of a portrait, e.g. "Thorin". */
    portrait: (name: string) => `Bild von ${name}`,
    menu: 'Menü',
    menuLabel: 'Menü der Zuschaueransicht',
    fit: 'Ganze Karte',
    fullscreen: 'Vollbild',
    exitFullscreen: 'Vollbild beenden',
    leave: 'Zuschaueransicht verlassen',
    boardLoadFailed: 'Die Karte konnte nicht geladen werden.',
    retry: 'Noch einmal versuchen',
    /** Session page: a member turns this device into the session's screen. */
    open: 'Als Zuschauer öffnen',
    openHint: 'Dieses Gerät zeigt den Kampf für alle am Tisch und kann nichts verändern.',
    invite: 'Zuschauer einladen',
    inviteTitle: 'Zuschauer einladen',
    inviteHint:
      'Wer den QR-Code scannt oder den Link öffnet, kann mitspielen oder nur zuschauen. Zuschauer sehen nur diese Sitzung.',
    inviteLink: 'Link zur Sitzung',
    inviteCode: 'Beitrittscode der Kampagne',
    inviteShare: 'Zuschauer einladen',
    close: 'Schließen',
    /** The join page. */
    joinTitle: 'Beitreten',
    joinLoading: 'Suche die Kampagne …',
    joinInvalid: 'Diesen Beitrittscode gibt es nicht (mehr).',
    joinInvalidHint: 'Frag deine Spielleitung nach einem neuen Code oder QR-Code.',
    joinIntro: (campaign: string) => `Du wurdest zu „${campaign}“ eingeladen.`,
    joinMember: 'Du bist in dieser Kampagne schon dabei.',
    play: 'Mitspielen',
    playHint: 'Du wirst Mitglied der Kampagne und spielst mit deinem eigenen Gerät.',
    watch: 'Nur zuschauen',
    watchHint: 'Du siehst nur den Kampf dieser Sitzung und kannst nichts verändern.',
    pickSession: 'Welche Sitzung?',
    sessionRunning: 'läuft',
    sessionPlanned: 'geplant',
    noSessions: 'Zurzeit gibt es keine geplante oder laufende Sitzung zum Zuschauen.',
    /** The home page's join form: the same choice, for people who only want to watch. */
    joinFormWatch: 'Zuschauen …',
  },

  /** Who is here and local mode (shared table lane). */
  sharedTable: {
    /** The shared screen's name on pings, arrows and in the row of avatars. */
    tableName: 'Tisch',
    /** The row of avatars along the top of the board (knowledge/features/shared-table.md, "Who's here"). */
    presence: {
      label: 'Wer am Tisch ist',
      connected: 'verbunden',
      notConnected: 'nicht verbunden',
      /** The avatar's accessible name, e.g. "Eli, verbunden". */
      person: (name: string, connected: boolean) =>
        `${name}, ${connected ? 'verbunden' : 'nicht verbunden'}`,
      /** A person whose name the board doesn't list. */
      unknown: 'Jemand',
    },
    /** The play mode on the session page ("Spielweise"). */
    playMode: {
      title: 'Spielweise',
      byod: 'Eigene Geräte',
      local: 'Gemeinsamer Bildschirm',
      byodHint: 'Jede und jeder spielt am eigenen Gerät.',
      localHint: 'Ein Bildschirm in der Mitte des Tisches bewegt alle Figuren.',
      /** Shown to everyone but the session DM: the mode, which they can't change. */
      readOnly: (mode: string) => `Spielweise: ${mode}`,
      failed: 'Die Spielweise konnte nicht geändert werden.',
    },
    /** On the session page while the session is in local mode. */
    openScreen: 'Gemeinsamen Bildschirm öffnen',
    /** The shared screen's own controls. */
    screen: {
      /** The board is read-only again after the session DM switched back. */
      watchingOnly: 'Der Bildschirm zeigt nur noch zu.',
    },
  },

  /** The session DM's initiative list (knowledge/features/initiative.md). */
  initiative: {
    /** The top bar's button before initiative is on. */
    roll: 'Initiative würfeln',
    /** The top bar's button that shows or hides the list once it is on. */
    show: 'Initiative',
    setupTitle: 'Initiative würfeln',
    editTitle: 'Initiative bearbeiten',
    setupHint:
      'Die Spieler würfeln selbst und sagen dir ihre Werte. Die Kreaturen sind schon gewürfelt; du kannst alles ändern. Gespeichert wird nach Wert sortiert.',
    characters: 'Charaktere',
    creatures: 'Kreaturen',
    /** Column headings of the creature rows. */
    modifier: 'Mod.',
    rollMode: 'Wurfart',
    rolls: 'Wurf',
    /** Before a creature's d20s, e.g. "W20: 14 7". */
    d20: 'W20:',
    value: 'Initiative',
    /** Accessible names of a row's fields, e.g. "Initiative von Thorin". */
    valueOf: (label: string) => `Initiative von ${label}`,
    modifierOf: (label: string) => `Modifikator von ${label}`,
    rollModeOf: (label: string) => `Wurfart für ${label}`,
    rerollOf: (label: string) => `${label} neu würfeln`,
    rerollAll: 'Alle Kreaturen neu würfeln',
    /** A value typed in by hand, without a roll behind it. */
    typed: 'eingetragen',
    hidden: 'verborgen',
    rolling: 'Die Kreaturen würfeln…',
    save: 'Übernehmen',
    cancel: 'Abbrechen',
    /** The panel over the board. */
    listTitle: 'Initiative',
    collapse: 'Initiative einklappen',
    expand: 'Initiative ausklappen',
    edit: 'Bearbeiten',
    end: 'Beenden',
    endQuestion: 'Initiative für diesen Kampf beenden?',
    endConfirm: 'Ja, beenden',
    /** A row without a value yet. */
    noValue: '–',
    /** A creature's hit points in its row, e.g. "7/12". */
    hitPoints: (hitPoints: number, max: number) => `${hitPoints}/${max}`,
    hitPointsLabel: (hitPoints: number, max: number) => `${hitPoints} von ${max} Trefferpunkten`,
    /** A dead creature's row. */
    dead: 'tot',
    empty: 'Niemand steht in der Liste.',
    /** The row's accessible name, e.g. "Goblin 2 auswählen, Initiative 14". */
    select: (label: string, value: number | null) =>
      value === null
        ? `${label} auswählen, ohne Initiative`
        : `${label} auswählen, Initiative ${value}`,
    /** The drag handle's accessible name, e.g. "Goblin 2 verschieben". */
    handle: (label: string) => `${label} verschieben`,
    handleHint: 'Ziehen, oder mit den Pfeiltasten hoch und runter.',
    /** Read out after a move, e.g. "Goblin 2 ist jetzt an Stelle 3." */
    moved: (label: string, position: number) => `${label} ist jetzt an Stelle ${position}.`,
    needsConnection: 'Dafür braucht es eine Verbindung zum Tisch.',
    saveFailed: 'Die Initiative konnte nicht gespeichert werden.',
    rollFailed: 'Das Würfeln hat nicht geklappt.',
  },

  /** Failures without an error code. */
  requestErrors: {
    unknown: 'Das hat nicht geklappt. Versuch es bitte noch einmal.',
    network: 'Keine Verbindung zum Server. Prüf dein Netz und versuch es noch einmal.',
    signedOut: 'Du bist nicht mehr angemeldet. Melde dich bitte neu an.',
    forbidden: 'Dafür fehlt dir die Berechtigung.',
    notFound: 'Das gibt es nicht (mehr).',
  },
} as const

export type Messages = typeof de
