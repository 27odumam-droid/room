# Outpost: Escape Room Studio

Outpost is a browser-based escape-room creator and game. Create rooms with a theme, storyline, time limit, hints, and sequential puzzles, then explore a small interactive scene to find and solve each clue. The included starter collection features distinct settings and puzzles, from a haunted clockmaker's workshop to a space station and a museum.

## Features

- Create, edit, and delete escape rooms.
- Choose a room theme and difficulty, write a story, and set a time limit and hint supply.
- Add sequential puzzles with a type, title, prompt, answer, optional hint, and optional scene-object label.
- Play rooms with keyboard controls or an on-screen direction pad on small screens. Easy mode adds time and hints.
- Search and filter your room library by difficulty.
- Save room data in browser local storage and export or import JSON backups.

Room data stays in the browser on the device where it was created unless you export and move a backup.

## Run locally

The app has no package installation or build step. From the project directory, either open `index.html` in a modern browser or start a local web server.

With Python 3:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. Stop the server with `Ctrl+C`.

## Use the app

1. Select **Play room** on a room card.
2. Move with **WASD** or the **arrow keys**; on a phone, use the on-screen direction pad.
3. Walk close to the highlighted object and press **E** or tap **Interact**.
4. Enter the answer to reveal the next clue. Request a hint when you need one.

To make a room, choose **Room creator**, fill in the room details, add at least one puzzle, and save it. Your rooms are available under **My escape rooms**. Use **Export backup** to download your rooms as JSON, or **Import backup** to merge rooms from a valid Outpost backup. Rooms with duplicate IDs are skipped.

## Project files

- `index.html` — application views and controls
- `styles.css` — responsive layout and visual styling
- `app.js` — room catalog, interface, gameplay, and scene rendering
- `domain.js` — room and puzzle validation, serialization, and local storage
- `tests/domain.test.js` — domain validation and storage tests

## Run tests

Install Node.js, then run the built-in test runner from the project directory:

```powershell
node --test tests/domain.test.js
```
