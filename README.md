# GIM Website

Statische Unternehmenswebsite mit Nuxt 4, Vue 3, Tailwind CSS 3, Nuxt Content 3 und Pages CMS. Das Projekt verwendet keine zusätzliche Animations- oder Theme-Bibliothek.

## 1. Entwicklung und Deployment

Voraussetzungen: Node.js **24 LTS** (oder eine zu allen Paketen im Lockfile kompatible Node-22-Version, mindestens 22.19; einzelne Pakete verlangen neuere 22.x-Versionen), npm und Git. Immer das bestehende `package-lock.json` verwenden.

```bash
npm ci
npm run dev
```

Die Entwicklungsseite läuft unter `http://localhost:3000`. Test und statischer Build:

```bash
node --experimental-strip-types --test tests/*.test.mjs
npm run generate
```

Nuxt/Nitro schreibt die statische Website nach `docs/`. `npm run build` baut die Serveranwendung, `npm run preview` dient der lokalen Vorschau eines erzeugten Builds. Für GitHub Pages ist `npm run generate` maßgeblich. `public/CNAME`, `public/.nojekyll`, `public/robots.txt`, Schriften und Bilder werden mitkopiert. Nicht die erzeugten Dateien als Quellcode bearbeiten.

**Pages CMS und GitHub Actions:** Das CMS committet Änderungen direkt ins Repository; es erzeugt keinen Nuxt-Build. Der vorhandene Deployment-Workflow im eigentlichen Repository soll auf Push nach `main` mit `npm ci` und `npm run generate` bauen und nach GitHub Pages deployen. In GitHub unter Settings → Pages → Source muss dafür GitHub Actions gewählt sein. Die Datei `.github/workflows/deploy-pages.yml` ist in diesem gelieferten Projektarchiv nicht enthalten und wurde deshalb nicht verändert. Vor dem Deployment im echten Repository prüfen.

## 2. Aufbau

| Ordner/Datei | Aufgabe |
|---|---|
| `app.vue`, `layouts/default.vue` | Gemeinsames Seitenlayout, Header, Footer, genau ein Hauptbereich, Skip-Link |
| `pages/` | Dateibasierte Routen und Zusammenstellung der Abschnitte |
| `components/Layout/` | Einheitliche Seitenbreite, Desktop-/Mobilnavigation, Footer |
| `components/Ui/` | Wiederverwendbare Buttons und Theme-Schalter |
| `components/` | Slider, Leistungsabschnitte, FAQ, Blogkarten, Bilder, Partner und Dialoge |
| `assets/css/main.css` | Schriften, semantische Farbwerte, Typografie, Abstände und Animation |
| `tailwind.config.ts` | Tailwind-Farbnamen, responsive Breakpoints und Plugins |
| `.pages.yml` | Medien und editierbare CMS-Felder |
| `content/home`, `content/aboutus`, `content/services` | JSON-Daten für Startseite, Unternehmen, Leistungsübersicht |
| `data/pages/` | JSON-Inhalte der weiteren Seiten, inklusive Rechtstexte |
| `content/blog/` | Markdown-Artikel mit Frontmatter |
| `content.config.ts` | Definiert die Markdown-Collection `content` für Nuxt Content 3 |
| `composables/` | Blog-Abfragen, Datumsformat und SEO |
| `utils/cms-html.ts` | HTML-Allowlist für Rich Text; schützt auch statisch generierte Inhalte |
| `utils/partners.ts` | Validiert CMS-Links und Bildpfade |
| `plugins/reveal.ts`, `utils/reveal.ts` | Ein gemeinsamer IntersectionObserver für Scroll-Animationen |
| `tests/` | Automatisierte Regressionstests ohne zusätzliche Testbibliothek |

## 3. Inhalte bearbeiten

### Pages CMS

Text, Bilder, Leistungsdaten, rechtliche Angaben, SEO und CTA-Beschriftungen weiterhin in den bestehenden CMS-Feldern pflegen. Die CMS-Konfiguration und alle vorhandenen JSON-/Markdown-Inhalte sind bei dieser Überarbeitung unverändert. Kein Text muss erneut eingetragen werden.

### Blog

Neue Artikel unter `content/blog/` in Pages CMS anlegen. Frontmatter: `title`, `description`, `date` (ISO-Datum), `published`, `category`, `image`, `imageAlt`. Der Markdown-Body ist der eigentliche Artikel. Nur ausdrücklich mit `published: false` markierte Beiträge bleiben nach der vorhandenen Veröffentlichungsregel verborgen, auch bei direkter URL. Die Startseite zeigt bis zu drei neueste Artikel. Blogliste und Vorschau verwenden jetzt beide `BlogCard.vue`. Nuxt Content 3 verwendet `queryCollection` und `ContentRenderer`, nicht mehr `ContentDoc` und `documentDriven`.

### Partner

`Startseite → Partnerübersicht` im CMS: Titel, optionale Beschreibung, Partnername, lokales Logo und HTTP(S)-URL. `PartnerShowcase.vue` blendet sich bei einer leeren oder ungültigen Partnerliste aus. **Im gelieferten Stand war die Einbindung in `pages/index.vue` auskommentiert. Das bleibt bewusst so, damit keine Dummy-Partner veröffentlicht werden.** Sobald reale Partnerdaten vorliegen, den kommentierten Komponentenaufruf wieder aktivieren. Vorhandene Demo-SVGs sind unverändert.

## 4. Design, Layout und Theme

- Eine gemeinsame Inhaltsbreite (`LayoutContainer`, maximal 1280 px) und responsive Innenabstände. Innerhalb eines Containers keinen weiteren Container ohne fachlichen Grund verwenden. Die Willkommens-Komponente nimmt die gesamte verfügbare Breite ein; CTA-Buttons stehen beieinander, mobil untereinander.
- `section-space` gibt Abschnitten konsistente vertikale Abstände; `section-eyebrow` gestaltet kleine Themenüberschriften, `editorial-copy` gruppiert Rich-Text-Absätze.
- Montserrat für Überschriften, Roboto für Fließtext. Browser-Schriftgröße nicht überschreiben, linksbündiger Fließtext, lange Wörter dürfen innerhalb ihrer Spalte umbrechen. `min-w-0` und `minmax(0,...)` verhindern horizontalen Überlauf.
- Das originale GIM-Grün bleibt als CI-Farbe `brand` erhalten (#63a930 im hellen Theme). Für bedienbare Elemente und Text wird im Hellmodus ein kontrastreicheres Grün (`primary`, #38771b) eingesetzt. Dunkle CTA-Flächen mit Weiß verwenden #27551d. Neutrale Überschriften und feine Trennlinien statt überall grüner Titel, starker Schatten oder großer Rundungen.
- Darkmode: das Skript in `nuxt.config.ts` setzt die Klasse `dark` früh. Der Theme-Schalter in `components/Ui/ThemeToggle.vue` verwendet `prefers-color-scheme`, solange keine manuelle Auswahl im Local Storage (`gim-color-theme`) vorhanden ist. Eine manuelle Auswahl hat Vorrang. Zurück zur Automatik: `localStorage.removeItem('gim-color-theme'); location.reload();` in der Browserkonsole. Bei gesperrtem Speicher gilt die manuelle Wahl bis zum Neuladen.
- Designorientierung: [Tailwind UI Blocks](https://tailwindcss.com/plus/ui-blocks/application-ui) (einheitliche Navigation, Container und Karten), [Cloudflare](https://www.cloudflare.com/) (klare inhaltliche Hierarchie, getrennte Leistungsbereiche). Eigenständige Umsetzung, keine kopierten Template-Codeblöcke oder neuen Bilder.

## 5. Animation und Interaktionen

`v-reveal` an einen Abschnitt oder ein ausgewähltes Element schreiben:

```vue
<section v-reveal class="section-space">
  <h2>Abschnittstitel</h2>
</section>
```

Ein gemeinsamer [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) in `utils/reveal.ts` prüft die Position nach dem Seitenaufbau. Schon sichtbare Inhalte bleiben stehen. Weiter unten liegende Komponenten blenden beim Scrollen einmal über 600 ms ein. Damit die Animation beim Text ankommt, löst sie erst etwas oberhalb des unteren Bildschirmrands aus. Es ändert sich nur die Deckkraft. Nach dem Einblenden oder beim Entfernen der Komponente endet die Beobachtung.

`v-reveal` pro Abschnitt nur einmal setzen. Ohne JavaScript oder Observer, beim Drucken und mit [reduzierter Bewegung](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) bleiben die Inhalte sofort sichtbar. Auch Tastaturfokus zeigt die Komponente direkt an.

Weitere Interaktionen:

- Slider: ein H1, flexible Mindesthöhe, bestehende CMS-Bilder, Vor/Zurück, direkte Folienwahl, Pause. Automatik hält bei Hover, Fokus, reduzierter Bewegung oder in einem ausgeblendeten Tab an. Nach sechs Sekunden wird bei laufender Automatik weitergeschaltet. Timer und Listener werden entfernt.
- Header: gemeinsame Navigationsliste für Desktop und Mobil; Routenwechsel/Linkklick/Escape schließen das Menü. Untermenü mit Klick bedienbar, mobile Navigation scrollbar.
- Die FAQ nutzen native `details` und `summary`. Beim Öffnen wächst die Antwort über 300 ms auf ihre tatsächliche Höhe und blendet ein. Bei reduzierter Bewegung erscheint sie sofort. Alle bisherigen CMS-Antwortformate und die Bedienung per Tastatur und Screenreader bleiben erhalten.
- Lightbox und Terminbuchung: native `dialog`-Elemente (moderne Browser, Safari/iOS ab 15.4). `showModal()` setzt Dialog in die oberste Ebene und verwaltet Fokus/Modalität; Escape und Schließen stellen den vorherigen Fokus wieder her. Buchungs-Iframe erst nach Benutzerklick laden; auf Mobilgeräten die gewählte Buchungsseite in neuem Tab öffnen. Originale Buchungs-URLs bleiben unverändert.
- Social-Icons: identische Klickfläche und korrigierte SVG-ViewBox für LinkedIn.

## 6. Konventionen für neue Komponenten

- Überschriftenhierarchie: ein H1 pro Seite, Abschnitt H2, Unterabschnitt H3. Nur ein `main` im Layout. Semantische Abschnitte, Listen, Navigationen und Skip-Link beibehalten.
- Navigation mit `NuxtLink`, Aktionen mit `button`; `UiButton` wählt das passende Element. Fokus sichtbar, kein positives `tabindex`, externe Tabs mit `noopener noreferrer`. Alt-Texte für informative Bilder; dekorative Icons `aria-hidden`; Bilder unterhalb des sichtbaren Bereichs lazy laden.
- Inhalte nicht ausschließlich durch Farbe vermitteln. Kontraste in beiden Themes kontrollieren. Fehlermeldungen als Text, Formularfelder beschriften und dynamische Statusmeldungen angemessen ausgeben.
- Rich-Text aus CMS ausschließlich über `cmsInline` (innerhalb eines Absatzes) oder `cmsBlock` (mit Absätzen/Listen) ausgeben; kein unbereinigtes `v-html` hinzufügen. Ausführliche Kommentare in den Hilfsfunktionen erklären die Sicherheitsgrenzen.
- Keine unnötigen Wrapper, CSS-Klassen oder Listener duplizieren. Datenfelder nicht umbenennen, wenn sie im CMS verwendet werden. Komplexe Blöcke mit Zweck und Datenfluss dokumentieren; offensichtliche einzelne Tags nicht redundant beschreiben.

## 7. Cleanup beim Übernehmen des ZIP-Updates

Das ZIP enthält nur neue und geänderte Dateien. Ein ZIP-Overlay kann keine alten Dateien löschen. Nach dem Entpacken im Projekt-Root die folgenden **sieben nachweislich ungenutzten/duplizierten** Dateien entfernen (vorher vorhandene uncommittete Änderungen sichern). Wenn Git sie verwaltet:

```bash
git rm --ignore-unmatch -- assets/css/output.css components/Ui/Logo.vue components/singleWithEyebrow.vue index.js pages/template.env plugins/sanitizeImagePath.js robots.txt
```

Falls sie ungetrackt sind, können sie manuell gelöscht werden. Gründe: altes nicht eingebundenes CSS-Artefakt, leere Logo-/Index-Datei, nicht referenzierter Platzhalter, alte Tailwind-Beispielseite, nicht verwendeter Bildpfad-Plugin und identische `robots.txt`-Kopie (`public/robots.txt` bleibt erhalten). Die ZIP-Archive `gim-website.zip` und `pages/services.zip` sind keine Quellcode-Eingaben; aus dem Arbeitsverzeichnis verschieben, sofern als Backups benötigt. Sie wurden nicht gelöscht und stehen jetzt in `.gitignore`. Optionale Trainingskomponenten bleiben für spätere Nutzung bestehen. Paketliste/Lockfile wurden bewusst nicht verändert; wegen nicht ausführbarem vollständigem Build keine Abhängigkeiten auf Verdacht entfernen.

## 8. Prüfung vor Veröffentlichung

1. `npm ci`, `node --experimental-strip-types --test tests/*.test.mjs`, `npm run generate` ausführen.
2. Startseite, alle Leistungsunterseiten, SAP-Seiten, Über uns, Blogliste, Artikel, Kontakt, Datenschutz, Impressum und unbekannte Route im Browser öffnen; Konsole und Netzwerkfehler prüfen.
3. Bei 320, 375, 390, 430, 768, 1024, 1280 und 1440 px: keine horizontalen Scrollbalken, korrekte Bildgrößen und Zeilenumbrüche, breite Willkommens-Komponente, korrekt ausgerichtete Social-Icons.
4. Burger und SAP-Untermenü öffnen; Navigation, derselbe Link, Escape und Browser-Zurück testen. Bei kurzer Viewport-Höhe muss das Menü scrollbar bleiben.
5. Mit heller/dunkler Systemeinstellung und gespeicherter manueller Auswahl testen. Bewegung reduzieren, Slider-Pause, Scroll-Animationen, FAQ, Bilddialoge (inklusive Fokus/Escape) und Terminbuchung testen.
6. Blog und CMS auf vorhandene Inhalte prüfen, keine Dummy-Partner veröffentlichen; `docs/CNAME`, `docs/.nojekyll`, `docs/robots.txt` und Links kontrollieren.
7. Test auf echtem iPhone/Safari; bei produktiver Freigabe zusätzlich Accessibility-Prüfung mit Axe/Lighthouse und manuelle Tastaturprüfung.

### Prüfung der Zentrierung und Animationen

Mit Node.js 24 liefen alle 20 Projekttests und `npm run generate` erfolgreich. In Chromium wurden die Startseite bei acht Breiten zwischen 320 und 1920 px, die Navigation zwischen Seiten und alle 68 Antworten auf sieben FAQ-Seiten geprüft. Die Prüfung umfasste auch Tastaturbedienung, schnelles Wiederöffnen und reduzierte Bewegung. Der Build meldet weiterhin die bisherigen Warnungen zu Schriftpfaden, Icons und `useSeoMeta`.

### Frühere Prüfung vor diesen Anpassungen

**Stand der Überarbeitung:** Vollständiger Nuxt-Build konnte in der Arbeitsumgebung wegen `EAI_AGAIN registry.npmjs.org` nicht installiert/ausgeführt werden. Die lokale Node-Version 22.16 unterschreitet zudem die Engine-Anforderungen mehrerer Lockfile-Pakete. Die Prüfungen in der Arbeitsumgebung ersetzen keinen vollständigen Projektbuild und keinen echten Safari-Test.

**Durchgeführte Prüfungen:** 19 automatisierte Tests bestanden. 57 Skripte wurden syntaktisch geprüft, 46 Vue-Templates kompiliert. Im isolierten Chromium-Test (Vue 3, lokal verfügbare Tailwind-4-CSS-Erzeugung, simulierte Nuxt-Router-/Content-Schnittstellen) wurden 48 Seiten-/Viewport-Kombinationen ohne horizontalen Überlauf oder Laufzeitfehler geprüft. Zusätzlich wurden die Willkommensbreite, Social-Icon-Ausrichtung, Slider-Wechsel, Mobilmenü, Lightbox, FAQ, Scroll-Animation und Terminbuchungsdialog getestet. Die tatsächliche Nuxt-/Tailwind-3-Integration, der Markdown-Build und externe Buchungsdienste wurden nicht vollständig getestet.
