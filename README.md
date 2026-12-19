# So funktioniert diese Homepage

Diese Anleitung liegt immer bei der Homepage. GitHub zeigt sie automatisch unter der Dateiliste an.

## Das Wichtigste in drei Sätzen

1. **Ordner = Inhalt.** Was du in einen Ordner hochlädst, erscheint auf der Homepage, zum Ansehen und zum Herunterladen.
2. **`aufbau.txt` = Namen und Reihenfolge.** Dort steht, wie die Bereiche heißen und wie sie sortiert sind.
3. **Alles andere kannst du in Ruhe lassen.**

## Was liegt wo?

| Datei oder Ordner | Wozu | Anfassen? |
|---|---|---|
| `mathe`, `torah`, `evangelium`, `philosophie-sprache` | deine Dateien | ja, jederzeit |
| `aufbau.txt` | Namen und Reihenfolge | ja, für Umbenennen und neue Bereiche |
| `bilder/hintergrund.jpg` | Hintergrundbild | ja, zum Austauschen |
| `impressum.html` | Name und Anschrift | ja, nur den markierten Block |
| `README.md` | diese Anleitung | ja, für Notizen |
| `index.html` | die Startseite | nein |
| `semitische-sprachen` | eigene Seite für „Semitische Sprachen“, **ohne Dateien** | nein |
| `ansehen.html` | zeigt eine Datei an, ohne sie herunterzuladen | nein |
| `technik` | Aussehen, Technik und Hilfsprogramme für PDF, Formeln und Code | nein |
| `schrift` | Schriftdateien | nein |

## Aktueller Aufbau

```
mathe
   logik
   analysis
   lineare-algebra
   wahrscheinlichkeitstheorie
torah
   01-bereschit
   02-schemot
   03-wajikra
   04-bemidbar
   05-dewarim
   06-psalms
   07-semitische-sprachen
      01-zusammenschau
      02-bibelhebraeisch
      03-aramaeisch
      04-arabisch
      05-altsyrisch
evangelium
   01-matthaeus
   02-markus
   03-lukas
   04-johannes
philosophie-sprache
```

## Anleitungen

Alles geht im Browser auf github.com. Nach jeder Änderung auf **Commit changes** klicken. Das heißt einfach „Speichern“. Nach ein paar Minuten ist die Änderung online.

### Datei hochladen

1. Den passenden Ordner öffnen, zum Beispiel `mathe`, dann `logik`.
2. **Add file**, dann **Upload files**.
3. Datei auswählen und **Commit changes**.

Angezeigt werden `.pdf`, `.py` und `.ipynb`. Der Dateiname wird zum Titel: Aus `Satz_von_Bayes.pdf` wird „Satz von Bayes“.

### Was Besucher mit einer Datei machen können

Neben jeder Datei stehen automatisch zwei Knöpfe. Du musst dafür nichts einstellen.

| Knopf | Was passiert |
|---|---|
| **Ansehen** | Die Datei öffnet sich auf der Homepage. Oben stehen „Zurück“ und „Herunterladen“. |
| **Herunterladen** | Die Datei wird direkt gespeichert. |

So sieht die Vorschau aus:

- **PDF:** alle Seiten untereinander
- **Python (`.py`):** farbig markierter Code
- **Notebook (`.ipynb`):** Texte, Formeln, Code und gespeicherte Ergebnisse

Code wird nur angezeigt, nicht ausgeführt. In Notebooks erscheinen Ergebnisse und Plots nur, wenn sie vor dem Hochladen **ausgeführt und mitgespeichert** wurden.

### Datei löschen

1. Datei anklicken.
2. Oben rechts auf die drei Punkte, dann **Delete file**.
3. **Commit changes**.

### Neuen Unterordner anlegen

1. Den Bereich öffnen, zum Beispiel `mathe`.
2. **Add file**, dann **Create new file**.
3. Als Namen `geometrie/platzhalter.txt` eintippen. Der Schrägstrich erzeugt den Ordner.
4. **Commit changes**.

Fertig, der Ordner erscheint von selbst als „Geometrie“ am Ende der Liste. Für einen anderen Namen oder Platz eine Zeile in `aufbau.txt` ergänzen:

```
mathe/geometrie = Geometrie
```

Unterordner in Unterordnern funktionieren genauso.

### Neuen Bereich auf der Startseite anlegen

1. `aufbau.txt` öffnen und auf das Stift-Symbol klicken.
2. Eine Zeile ergänzen, zum Beispiel `physik = Physik`.
3. **Commit changes**.
4. Den Ordner `physik` wie oben anlegen, diesmal auf der obersten Ebene.

### Eigene Seite für einen Ordner

„Semitische Sprachen“ hat eine eigene Seite: <https://kreussito.github.io/semitische-sprachen/>

**Wichtig:** Die Dateien gehören weiterhin in `torah/07-semitische-sprachen`. Der Ordner `semitische-sprachen` auf der obersten Ebene enthält nur die Seite selbst.

So bekommt ein weiterer Ordner eine eigene Seite, hier am Beispiel Logik:

1. `semitische-sprachen/index.html` öffnen und den ganzen Inhalt kopieren.
2. Auf der obersten Ebene **Add file**, **Create new file**, Name `logik/index.html`, Inhalt einfügen.
3. Darin `data-ordner="..."` auf `mathe/logik` ändern und den Link „Zurück zu Torah“ auf `./#mathe` und „Zurück zu Mathe“.
4. In `aufbau.txt` hinter den Namen einen Strich und die Adresse setzen: `mathe/logik = Logik | logik`

### Umbenennen oder umsortieren

In `aufbau.txt` den Text **rechts** vom `=` ändern oder die Zeilen verschieben. Links steht der echte Ordnername. Der bleibt, wie er ist.

### Bereich oder Unterordner entfernen

- **Bereich ausblenden:** seine Zeilen in `aufbau.txt` löschen. Die Dateien bleiben auf GitHub öffentlich.
- **Unterordner entfernen:** alle Dateien darin löschen und die Zeile in `aufbau.txt` löschen.

### Impressum ändern

1. `impressum.html` öffnen und auf das Stift-Symbol klicken.
2. Nur den Text zwischen `HIER STEHEN DEINE ANGABEN` und `ENDE DEINER ANGABEN` ändern. Die Zeichen `<br>`, `<p>` und `</p>` stehen lassen.
3. **Commit changes**.

### Hintergrundbild tauschen

Ein neues Bild **mit genau dem Namen** `hintergrund.jpg` in den Ordner `bilder` hochladen. Am besten quer, etwa 2400 Pixel breit, unter 1 MB und oben dunkel, damit die weiße Schrift lesbar bleibt.

## Etwas ist schiefgegangen

| Problem | Lösung |
|---|---|
| Neue Datei fehlt | Ein paar Minuten warten, dann neu laden. Endung prüfen: `.pdf`, `.py` oder `.ipynb`? |
| „Ansehen“ zeigt keine Plots | Notebook ausführen, speichern und neu hochladen. |
| „Die Vorschau klappt bei dieser Datei nicht“ | Datei herunterladen und prüfen, ob sie sich dort öffnen lässt. Passwortgeschützte PDFs gehen nicht. |
| Datei liegt im falschen Bereich | Dort löschen und im richtigen Ordner hochladen. |
| Bereich heißt falsch oder fehlt | Zeile in `aufbau.txt` prüfen: `ordner = Name` |
| „Die Liste lässt sich gerade nicht laden“ | GitHub erlaubt nur eine begrenzte Zahl von Abfragen pro Stunde. Später neu laden. |
| Ich möchte den alten Stand zurück | Datei öffnen, **History** anklicken, alte Version öffnen, Inhalt kopieren und wieder einfügen. |

## Gut zu wissen

- **Alles hier ist öffentlich,** auch diese Anleitung und ältere Versionen gelöschter Dateien. Nichts Privates hochladen.
- Eine einzelne Datei darf beim Hochladen im Browser höchstens 25 MB groß sein.

## Änderungen

Neues oben eintragen. So bleibt nachvollziehbar, was wann passiert ist.

| Datum | Was |
|---|---|
| 19.12.2026 | „Semitische Sprachen“ hat eine eigene Seite |
| 19.12.2026 | Unterordner „Semitische Sprachen“ bei Torah mit fünf eigenen Unterordnern ergänzt |
| 19.12.2026 | Impressum-Seite und Link auf der Startseite ergänzt |
| 19.12.2026 | Dateien lassen sich vor dem Herunterladen ansehen (PDF, Python, Notebook) |
| 19.12.2026 | Unterordner „Psalms“ bei Torah ergänzt, nummerierte Ordner mit führender Null (01, 02 …) |
| 19.12.2026 | „Philosophie & Sprache“ und alle Unterordner ergänzt, Anleitung geschrieben |
| 19.12.2026 | Erster Entwurf mit Mathe, Torah und Evangelium |
