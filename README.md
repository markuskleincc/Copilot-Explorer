# COPILOT EXPLORER – Digital Fitness Arena

Interaktive Lern- und Entscheidungshilfe für Mitarbeitende rund um **Microsoft 365 Copilot-Projekte**, **Copilot-Notizbücher** und **Copilot Workspaces**.

## Funktionen
- **Startseite**: Moderner Einstieg mit Hero, drei interaktiven Produktkarten inkl. Detail-Modal und visuellem Lernpfad.
- **Interaktiver Werkzeugfinder**: Deterministische Entscheidungslogik (maximal 3 Fragen, dynamisches Überspringen nicht benötigter Fragen, Zurück/Neustart, konkrete Empfehlung mit Praxisbeispiel, Vorteilen, Einschränkungen und nächstem Schritt).
- **Dynamischer Funktionsvergleich**: 14 Kriterien, Werkzeug- und Kategoriefilter, Suchfeld, Hervorhebung von Unterschieden, Gemeinsamkeiten-Zusammenfassung, Verifizierungsstatus („Bestätigt“, „In Prüfung“, „Nicht verifiziert“) sowie mobiler Kartenvergleich.
- **Interaktives Praxislabor**: 5 geführte Lernmodule mit Schritt-für-Schritt-Simulation (ohne echte M365-Aktionen oder Datenspeicherung).
- **Wissenscheck**: 12 Fragen (Single Choice, Multiple Choice, Szenarien) mit sofortigem Feedback, Erklärung und Verlinkung zu passenden Lernmodulen.
- **Aktualitäts- & Quellenverwaltung**: Sichtbarer Ausgangsstand (`10.12.2026`), Statusberechnung ohne vorgetäuschte Prüfung und verlinkte Microsoft-Quellen.

## Projektstruktur
```text
src/
  types/domain.ts         # Fachliches Datenmodell
  data/                   # Getrennte Fachinhalte (Produkte, Vergleich, Labore, Quiz, Quellen, Version)
  logic/                  # Deterministische Logik (Finder, Vergleich, Quiz, Aktualität)
  components/             # UI-Komponenten (Navbar, HomeView, FinderView, ComparisonView, LabView, QuizView, GovernanceView, Footer)
  __tests__/              # Automatisierte Unit- und UI-Integrationstests
```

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
