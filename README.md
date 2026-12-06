# Brückenbauer 5.0 – Physik-Neubau

Alle Dateien (ausser dem optionalen Node-Test) ins Hauptverzeichnis von GitHub Pages kopieren. Keine externen Abhängigkeiten.

## Physik
Gelenkiges 2D-Fachwerk, 20 px/m, SI-Einheiten, Eigengewicht je Träger, 240 Hz, XPBD mit nachgiebigen axialen Elementen. Zug-/Druckkraft aus dem Constraint-Multiplikator; Druckgrenze mit Euler-Knicklast; Seile nur auf Zug. Zeitabhängiger Bruch und vereinfachte Federkontakte an zwei Fahrzeugachsen. Kein starrer Pfadzwang für die vertikale Fahrzeugposition. Vor der Einfahrt wird die Verformung der Fahrbahn unter Eigengewicht geprüft (max. 1.5 m Absenkung oder Steigung 65 %). Bei fehlender Befahrbarkeit wird abgebrochen. Die Materialwerte sind Spielparameter, keine validierten realen Baustoffquerschnitte. Fahrbahnsegmente sind gelenkig, nicht als biegesteife Durchlaufträger modelliert. Fahrzeugantrieb und Radkontakte bleiben vereinfacht. Keine identische Kopie der proprietären Referenzengine.

## Regressionstest
`node test-physics.cjs` – sechs unverstrebte Fahrbahnen mit 2, 3, 4, 6, 8 und 12 Segmenten müssen scheitern; Stahlfachwerk mit vier Fahrbahnsegmenten muss für leichtes und schweres Fahrzeug bestehen. Testet Level-1-Geometrie ohne Browser; andere Levels noch nicht vollständig kalibriert.

Grafik, Editor, Sandbox, Zeitlupe und Zoom aus 4.0 bleiben erhalten.
