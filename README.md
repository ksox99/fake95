# Porthole 95

A pretend 1995 home computer. Switch it on, wait for the hum, and poke at things.

There are about seventy programs: a corridor shooter, a very large role-playing
game, a children's paint program with dynamite in it and a
plain one without, a landscape renderer, visualizers, an
office suite of doubtful use, a number shop, a dial-up web, a DOS prompt with
BASIC, a MIDI jukebox, empty 3D rooms, and a disc of 1001 programs that invents
itself again each time you boot. Twelve marbles are hidden somewhere.

## Run it

Double-click a launcher:

- **Windows:** `play-windows.bat`
- **Linux:** `play-linux.sh` (choose *Run* if asked)

With [Node](https://nodejs.org) installed it gets its own full-screen window; the
first start downloads what that needs. Without Node it opens in your browser.
Opening `index.html` yourself works too. The game itself never goes online.

Or from a terminal:

```bash
npm install
npm start
```

F11 or Alt+Enter leaves full screen.

## Make the Windows and Linux programs

```bash
npm run dist
```

This writes `dist/Porthole95-win32-x64` (run `Porthole95.exe`) and
`dist/Porthole95-linux-x64` (run `./Porthole95`). Zip a folder to hand it to
somebody. The `build-desktop` workflow does the same on GitHub at every push: open the
Actions tab, pick the latest run and download from the bottom of its page.

## Good to know

- Drawings, documents, saved games and settings stay on the computer you play
  on. *Forget Everything* in the Begin menu erases them.
- Many programs play music. The note by the clock turns it off.
- *Sound Card Setup* swaps the wave card for an FM card, or the PC speaker.
- One folder on the desktop is about old internet horror stories. It says so.

## Where things are

| Path | What it holds |
| --- | --- |
| `js/core.js`, `js/wm.js` | drawing, sound, windows, the desktop |
| `js/hg-*.js`, `js/dagger.js` | HAGGERFELL |
| `js/midi.js` | MIDI player, instruments, which program plays what |
| `js/midis.js` | the tunes, packed so the page works straight from disk |
| `midi/` | the same tunes as ordinary `.MID` files, and their credits |
| `js/smudge.js`, `js/deluxe.js`, `js/daub.js` | the two paint programs |
| `js/walls.js`, `js/savers.js` | wallpapers and screen savers |
| `desktop/` | the window for Windows and Linux |

## Credits

The music is public-domain work typeset by volunteers for the
[Mutopia Project](https://www.mutopiaproject.org) and released under CC0. See
`midi/CREDITS.txt` for every piece and typesetter. 3D drawing uses
[three.js](https://threejs.org) (MIT). Any resemblance to a real operating
system is affectionate.
