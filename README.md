# COPILOT EXPLORER – Digital Fitness Arena

Interaktive Lern- und Entscheidungshilfe für Mitarbeitende rund um **Microsoft 365 Copilot-Projekte**, **Copilot-Notizbücher** und **Copilot Workspaces**.

## Funktionen
- **Startseite**: Moderner Einstieg mit Hero, Problem-Einstieg („Wobei brauchst du heute Hilfe?“), Produktkarten inkl. Detail-Modal und visuellem Lernpfad.
- **Rollenpfade**: 8 Rollen mit je 2–3 Rezepten, einem Lernmodul, 5 passenden Quizfragen und Prompt-Vorlagen. Der lokale Fortschritt zeigt, wie viele Rezepte je Rolle bereits belegt sind.
- **Werkzeug-Lexikon & Werkzeugfinder**: 22 Werkzeuge und Oberflächen – von Copilot Chat über Copilot in Word, Excel, PowerPoint, Outlook, Teams, Loop, SharePoint, OneNote und Planner bis GitHub Copilot sowie den Arbeitsflächen und Agenten. Der Finder führt über 14 Aufgaben und Verfeinerungen zu einer Empfehlung.
- **Interaktiver Werkzeugfinder**: Deterministische Entscheidungslogik (maximal 3 Fragen, dynamisches Überspringen nicht benötigter Fragen, Zurück/Neustart, konkrete Empfehlung mit Praxisbeispiel, Vorteilen, Einschränkungen und nächstem Schritt).
- **Dynamischer Funktionsvergleich**: 14 Kriterien für alle 22 Werkzeuge, Werkzeug- und Kategoriefilter, Suchfeld, Hervorhebung von Unterschieden, Gemeinsamkeiten-Zusammenfassung, Verifizierungsstatus („Bestätigt“, „In Prüfung“, „Nicht verifiziert“) sowie mobiler Kartenvergleich.
- **Praxis-Rezepte als prüfbare Experimente**: 25 rollenbasierte Rezepte in acht Rollen – inklusive Finance & Controlling und Marketing & Kommunikation. Vor jedem Prompt steht ein Datencheck (Testdaten / freigegebene interne Daten / gesperrt). Jedes Rezept enthält ein Pflicht-Erfolgskriterium, einen Prüfschritt und eine Folgeaktion; gemessene Zeit vor/nach und der Prüferfolg werden als Protokoll lokal im Browser gespeichert. Erfahrungswerte zur Zeitersparnis sind sichtbar als „nicht gemessen“ gekennzeichnet.
- **Interaktives Praxislabor**: 7 geführte Lernmodule mit Schritt-für-Schritt-Simulation (ohne echte M365-Aktionen oder Datenspeicherung), darunter ein quellengebundenes Controlling-Notizbuch und ein markenkonformer Kampagnen-Workspace.
- **Prompt-Baukasten**: 14 Schnellstart-Vorlagen, 6 Ziele, 4 Zielgruppen, 7 Ausgabeformate und 6 Qualitäts- und Sicherheitsregeln (u. a. Datencheck, Markenregeln, Vier-Augen-Kennzeichnung).
- **Wissensbibliothek & Wissenscheck**: 20 KiKA-basierte Lernmodule mit Redaktionsmodus (lokal) sowie 30 Quizfragen (Single Choice, Multiple Choice, Szenarien) mit sofortigem Feedback und Verlinkung zu passenden Lernmodulen.
- **Aktualitäts- & Quellenverwaltung**: Sichtbarer Ausgangsstand (`10.12.2026`), Statusberechnung ohne vorgetäuschte Prüfung und verlinkte Microsoft-Quellen.
- **Content-Betrieb**: Register mit 140 Inhalten (Rezepte, Lernmodule, Quizfragen, Wissensmodule, Prompt-Vorlagen, Rollenpfade, Werkzeuge, Vergleichskriterien) inklusive Owner als Fachredaktion-Rolle, Version, letzter Prüfung, Quellen und Prüfstatus. Die fachliche Freigabe steht derzeit für alle Inhalte aus.

## Projektstruktur
```text
src/
  types/domain.ts         # Fachliches Datenmodell
  data/                   # Getrennte Fachinhalte (Produkte, Vergleich, Labore, Quiz, Quellen, Version)
  logic/                  # Deterministische Logik (Finder, Vergleich, Quiz, Aktualität, Praxistest-Protokoll)
  components/             # UI-Komponenten (HomeView, FinderView, ComparisonView, LibraryView, LabView, PromptWorkbench, QuizView, GovernanceView, Footer)
  __tests__/              # Automatisierte Unit- und UI-Integrationstests
```

## Mehrsprachigkeit & automatische UI-Übersetzung
Die UI-Sprachversionen liegen als Kataloge in `src/i18n/messages/`:
- `de.json` ist die einzige Pflegequelle.
- `en.json` und `fr.json` sind generierte bzw. maschinell aktualisierte Fassungen. Fehlende Einträge fallen zur Laufzeit auf Deutsch zurück.
- Manuelle Korrekturen stehen in `scripts/i18n/overrides/en.json` bzw. `fr.json` und haben Vorrang.
- Produktnamen und Fachbegriffe schützt `scripts/i18n/glossary.json`.
- Hardcodierte UI-Texte aus den `.tsx`-Komponenten werden über `npm run i18n:extract` als Hash-Einträge in den Katalog `ui` übernommen und zur Laufzeit über eine JSX-Übersetzungsschicht angewendet. Die Quelltexte bleiben im Code auf Deutsch.

Automatik:
- `npm run i18n:sync` übersetzt fehlende oder geänderte Einträge und aktualisiert den Hash-Cache. Unterstützt DeepL (`DEEPL_API_KEY`) und OpenAI-kompatible Endpunkte (`I18N_API_KEY`, `I18N_API_BASE_URL`, `I18N_MODEL`).
- `npm run i18n:check` prüft Vollständigkeit und Platzhalter; der Build führt diese Prüfung aus.
- In GitHub Actions läuft `i18n:sync` automatisch, sobald einer der beiden Dienste als Secret hinterlegt ist.
- `npm run i18n:audit` zeigt, wie viele JSX-Textstellen im UI-Katalog abgedeckt sind.
- Fachinhalte in den Datenmodulen (Rezepte, Lernmodule, Quiz, Wissensmodule, Werkzeuge, Vergleich) sind noch nicht Teil der automatisierten Übersetzung.

## Lokale Datenhaltung
Die App ist weiterhin eine statische Website ohne Backend oder Benutzerkonten. Zwei Funktionen speichern ausschließlich lokal im Browser (`localStorage`) und verlassen das Gerät nicht:
- **Wissensbibliothek**: redaktionell angelegte oder geänderte Module.
- **Praxis-Rezepte**: eigene Prüfprotokolle mit Datenklasse, Zeitmessung, Erfolgskriterium, Prüfschritt, Folgeaktion und Zeitstempel – **ohne Prompt-Inhalte und ohne Freitext**. Die Datencheck-Auswahl „Vertraulich, personenbezogen oder geheim“ wird nie gespeichert, sondern sperrt den Prompt.

Diese Protokolle sind eine lokale Selbstauskunft, kein auditfähiger Nachweis und kein Ersatz für DLP, Purview oder einen organisatorischen Freigabeprozess.

## Lokal starten, testen und bauen

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev

# Automatisierte Tests ausführen
npm test

# Produktions-Build erstellen (erzeugt statischen dist/-Ordner)
npm run build
```

## Deployment & optionale SharePoint-Online-Integration
Die Anwendung wird als rein statische Website (`dist/`) ohne Backend, Datenbank oder Benutzerkonten gebaut (`base: './'` in `vite.config.ts`). Sie kann auf jedem statischen Webserver (z. B. Azure Static Web Apps, GitHub Pages, interner Webserver) bereitgestellt werden.

### Optionale Nutzungsanalyse (Microsoft Clarity)
Für datensparsame UX-Messung ohne personenbezogene Daten kann optional `VITE_CLARITY_PROJECT_ID` (siehe `.env.example`) beim Build gesetzt werden:
1. Im [Microsoft Clarity Portal](https://clarity.microsoft.com/) ein Projekt anlegen.
2. Unter **Settings → Setup** die **Project ID** kopieren und als `VITE_CLARITY_PROJECT_ID` in `.env.local` bzw. der CI/CD-Umgebung hinterlegen.
3. Das Clarity-Skript wird ausschließlich im Production-Build geladen, wenn `VITE_CLARITY_PROJECT_ID` gesetzt ist (nie in Development oder Tests).

Für eine spätere optionale Einbindung in **Microsoft SharePoint Online** (z. B. über ein Embed-Webpart oder ein SPFx-Wrapper-Webpart) sind keine SharePoint-APIs, Zugangsdaten oder Authentifizierungen fest verdrahtet. Eine tatsächliche Einbettung in SharePoint Online setzt eine separate Prüfung und Freigabe der jeweiligen Hosting-Domain bzw. CSP-/Tenant-Richtlinien durch die IT-Administration voraus.
