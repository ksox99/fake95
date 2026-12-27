# Porthole 95

A pretend 1995 home computer. Switch it on, wait for the hum, and poke at things.

There are about 140 programs. Some of what is in there:

- **HAGGERFELL**, a very large role-playing game, and **GLOOM**, a corridor shooter
- an entertainment pack: Free Cells, hearts, tiles, a minefield, pinball, skiing
- games to finish: fishing at night, a platformer, trolley racing, chess
- 3D places to walk around, among them **Up Late**, seven nights in the house
  that the computer is in
- two paint programs, a tracker, a flipbook, falling sand, comics, an icon editor
- a word processor, a spreadsheet and the rest of an office
- a television with teletext, a shortwave radio, a telephone, a dial-up web,
  newsgroups and a bulletin board
- an encyclopedia, an atlas, the night sky, a chemistry set
- a DOS prompt with BASIC, and a disc of 1001 programs that is different each
  time the computer starts
- 235 MIDI files, about 130 wallpapers, 39 screen savers and 25 hidden marbles

## Play it

**Download it** from the [Releases page](https://github.com/ksox99/fake95/releases/tag/latest).
There is nothing to install.

- **Windows:** unzip `Porthole95-win32-x64.zip` and run `Porthole95.exe`. If
  Windows says it does not know the program, choose *More info*, then *Run anyway*.
- **Linux:** unpack `Porthole95-linux-x64.tar.gz` and run `play.sh`.

**Or, from a copy of this repository,** double-click `play-windows.bat` or
`play-linux.sh`. The first time, it downloads the program for you; after that it
starts straight away.

Opening `index.html` in a browser works too. The game itself never goes online.
F11 or Alt+Enter leaves full screen.

## Build it yourself

Only needed if you change something. With [Node](https://nodejs.org) installed,
`npm install` then `npm start` runs it, and `npm run dist` writes the Windows and
Linux programs to `dist/`. The `build-desktop` workflow does the same on every
push and updates the Releases page.

The launchers keep the program they downloaded. Delete `dist/` to fetch a newer one.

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
| `js/pack.js`, `js/games*.js`, `js/arcade.js` | games |
| `js/make2.js`, `js/learn2.js`, `js/office*.js` | creative, learning and office programs |
| `js/walks.js`, `js/bedroom.js` | places in 3D |
| `js/tv.js`, `js/library.js`, `js/net.js` | television, encyclopedia, web, mail, newsgroups |
| `js/pasta*.js` | the folder of old internet horror stories |
| `js/extras.js` | more wallpapers and savers, the marble list, the folders |
| `desktop/` | the window for Windows and Linux |

## Credits

The music is public-domain work typeset by volunteers for the
[Mutopia Project](https://www.mutopiaproject.org) and released under CC0. See
`midi/CREDITS.txt` for every piece and typesetter. 3D drawing uses
[three.js](https://threejs.org) (MIT). Any resemblance to a real operating
system is affectionate.
