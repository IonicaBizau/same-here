# Same Here

Find the hobbies two people both want. Live at https://ionicabizau.github.io/same-here/

1. One person takes a ten-question quiz, sorts cards, or goes through the full list of 658 hobbies, marking each *no*, *try* or *love*.
2. They send a link, or hand over the device, and the other person does the same.
3. The compare page shows what they share, what each could show the other, how keen each is by category, and where they differ.

Or play **together**: enter the same number on two devices, answer the same 40 cards, and swap a 20-character code to compare. A longer *full code*, for pasting into a message, holds a name and every answer.

## How it works

It is a static site with no build step, no dependencies and no server. Answers are kept in the browser's local storage. Share links carry the answers (two bits per hobby) after the `#`, a part browsers don't send to the web server. Anyone who has a link can read the answers in it.

| File | What it holds |
| --- | --- |
| `hobbies.js` | The hobby list and its format |
| `core.js` | Links, quiz scoring, card order and comparison |
| `app.js` | The interface |
| `art.js` | One picture per category |

## What's on the list

The list is vegetarian, alcohol-free and caffeine-free, and favours calm, useful and shared activities over competition and spectacle. Hobbies that don't fit are named in `RETIRED` in `hobbies.js`. They keep their position so old links still work, but the app never shows them.

## Meaningfulness

Each hobby is rated *light fun*, *enriching* (skill, knowledge or health) or *meaningful* (helps others, deepens bonds or beliefs, or leaves something that lasts). The ratings are opinions, set in `hobbies.js` and easy to change.

## Adding hobbies

Add lines to `LATER` at the bottom of `hobbies.js`. Never reorder or delete existing lines, because links store answers by position.

## Development

    npm start   # http://localhost:8080
    npm test

The fonts, Gabarito and Figtree, are under the SIL Open Font License.
