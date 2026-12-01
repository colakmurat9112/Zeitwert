# Zeitwert – für Vanessa

Statische PWA (kein Server, keine Datenbank). Alle Daten liegen nur im `localStorage` des Handys.

## Veröffentlichen (GitHub Pages)
1. Neues Repository anlegen und alle Dateien dieses Ordners hochladen (Struktur beibehalten).
2. Settings → Pages → Source: „Deploy from a branch“ → `main` / `(root)` → Save.
3. Nach ~1 Minute unter `https://<nutzername>.github.io/<repo>/` öffnen.
4. iPhone: Safari → Teilen → „Zum Home-Bildschirm“. Android: Chrome → Menü → „App installieren“.

## Update ausrollen
In `sw.js` die Konstante `CACHE` hochzählen (z. B. `zeitwert-v1.0.1`), damit Handys die neue Version laden.

## Dateien
- `index.html` – Gerüst, Aquarell-Hintergrund, Delfin-Übergang
- `style.css` – Skizzenbuch-Design (Dusty Rose, Beige, Taupe), Animationen
- `app.js` – Logik, Berechnungen, DE/TR-Texte, Coach, PIN, Backup, SVG-Grafiken
- `manifest.json`, `sw.js` – PWA & Offline
- `icons/` – App-Icons (SVG + PNG)
