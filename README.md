# Dokumentation - PONG!

## Installation
- [Node.Js](https://nodejs.org/en/download "Node.Js")

**Ohne Git**  
[ZIP Download](https://gitlab.iue.fh-kiel.de/wa/ause/-/archive/main/ause-main.zip "ZIP Download")

**Mit Git**  
`git clone https://gitlab.iue.fh-kiel.de/wa/ause/-/tree/main/Pong/backend`
1.  `npm install`
2. `npm start`


## Aufgabenverteilung
- Desktop- und Mobiledarstellung (Tom Augustin)
- Spielsteuerung (inkl. Gyroskop) (Dan Even Segler)
- Leveleditor (Dan Even Segler / Tom Augustin)
- Umsetzung Level (Dan Even Segler)
- Darstellung Spielobjekte (Dan Even Segler / Tom Augustin)
- Multiplayer (Dan Even Segler)
- Sessions (Dan Even Segler)
- Spielablauf/Dokumentation (Tom Augustin/ Dan Even Segler)

---

## Spielidee
Die Spielidee von PONG! ist, ein klassisches Pong-Spiel in einer modernen Version umzusetzen. Das Spiel soll auf Desktop- und mobilen Geräten spielbar sein. 

Die Spieler steuern jeweils einen Schläger am linken bzw. rechten Rand des Bildschirms und versuchen, den Ball zurückzuschlagen, indem sie den Schläger nach oben oder unten bewegen. Das Ziel ist es, den Ball so zu steuern, dass er am gegnerischen Schläger vorbeigeht. 

Das Spiel beinhaltet verschiedene Levels mit unterschiedlichen Herausforderungen. Ein Level-Editor ermöglicht es den Spielern, eigene Levels zu erstellen und zu teilen. Die Darstellung der Spielobjekte soll ansprechend gestaltet sein, um eine gute Spielerfahrung zu gewährleisten. 

Darüber hinaus wird eine Multiplayer-Funktion implementiert, bei der zwei Spieler über den gehosteten Server gegeneinander antreten können. Um in die Highscore Liste zu gelangen, muss der Spieler einem Multiplayer Spiel beitreten und gewinnen.

---

## Spielprogrammierung
### Informationen
Gehostet wird der Server mit `Node.js`, die Seiten basieren auf HTML, CSS und JavaScript.   
Die Spiellogik wird mit JavaScript Serverseitig umgesetzt.  
Folgende Module werden verwendet:
- `Express`: Server
- `WebSocket`: Kommunikation zwischen Server und Client
- `uuid`: Generierung von eindeutigen IDs

### Implementierungen
- `Zielgerät`:  Desktop, Mobil
- `Steuerung`: Tastatur (Pfeiltasten), Gesten (Hoch-  & Runterwischen), Gyroskop
- `Speilzüge`: Echtzeit
- `Darstellung der Spielobjekte`: Echtzeit, je Server-Tick
- `Kollision der Spielobjekte`: Echtzeit, je Ball
- `Spielmodus`: Singleplayer, (Multiplayer)
- `Level`: Unendlich viele, über Level Editor erstell-, teil und ladbar


### Backend Features
- `Player-Manager`: Verwalten des beitretens, verlassen des Spiels, aktulisierung des Spielers
- `Session-Manager`:  Verwaltung aller laufenden Spiele

### Seiten
Die aufrufbaren Seiten sind:
- `/`: Startseite
- `/game`: Spiel
- `/editor`: Leveleditor
- `/highscore`: Highscore Liste
- `/multiplayer`: Multiplayer Spiel
- `/create`: Neues vordefiniertes Spiel
- `/enter`: Einem Spiel beitreten

### REST-API
Die Endpunkte für die Kommunikation zwischen Server und Client sind:
- `POST: /api/session/new`: Neue Session erstellen
```json
{
    "gamemode": 0,
    "game": {
        "levels": []
    }
}
```
- `POST: /api/session/delete`: Session löschen
```json
{
    "sessionID": "NJAPBPNJIM4D"
}
```
- `POST: /api/session/state`: Sessions starten und pausieren
```json
{
    "sessionID": "NJAPBPNJIM4D",
    "running": true
}
```
- `GET: /api/session/list`: Liste aller Sessions
- `GET: /api/highscore`: Alle Highscores

### WebSocket
- `ws://:3004`: WebSocket
```json
{
    "sessionID": "NJAPBPNJIM4D",
    "nickname": "Nickname",
    "y": 0,
    "agent": "Mozilla..."
}
```

---

## Level Editor JSON Output
```json
{
    "levels": [
        {
            "name": "Level 1",
            "pongsize": 50,
            "balls": {
                "amount": 1,
                "speed": 1,
                "size": 1
            },
            "objects": [
                {
                    "id": 1,
                    "type": 3,
                    "x": 20,
                    "y": 20
                },
                {
                    "id": 1,
                    "type": 3,
                    "x": 500,
                    "y": 430
                },
                {
                    "id": 2,
                    "type": 3,
                    "x": 500,
                    "y": 20
                },
                {
                    "id": 2,
                    "type": 3,
                    "x": 20,
                    "y": 430
                }
            ]
        }
    ]
}
```