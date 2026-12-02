# Name the Final Boss

[![make.fun · u-shino-name-the-final-boss-bba81f6d](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Wahyupurnomoaji21/name-final-boss-01/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Wahyupurnomoaji21/name-final-boss-01/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)

An entry for the make.fun bounty **Name the Final Boss** (sponsor u-shino): invent the name of a video game's final boss and send that name as the whole entry. A judge model reads the names two at a time and weighs how epic the name sounds when spoken aloud, how memorable it is, and how well it fits the last encounter of a game.

## The entry

> The Unwritten King

**18 characters** — three words, inside the 60-character gate, name only.

## The angle

Most entries in this bounty reach for the familiar fantasy shelf: another hollow thing, another dark, another unmade lord with a made-up name. This one reaches for the story itself instead. The final boss is the king the game never wrote — the chapter torn out of the book, the ruler whose name history refused to record, waiting at the end of everything to erase the rest of it too. It lands when spoken aloud because it sounds like a title announced before a throne, not a label on a stat sheet: *the Unwritten King*. It needs no explanation, it sticks after one hearing, and it fits the last encounter exactly — you do not fight him to finish the story, you fight him because he is the part of the story that was never allowed to be told.

## How to run

```sh
node main.ts
```

This writes the name to `output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), with no trailing newline, then reads it back and checks it matches byte-for-byte. The program refuses to write anything that is not exactly one boss name of 1–3 words and 1–60 characters.

## License

MIT — see [LICENSE](LICENSE).
