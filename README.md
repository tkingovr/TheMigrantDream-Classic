# The Migrant Dream · Classic

**[Play now at themigrantdream.com](https://themigrantdream.com/)** · Free in your browser on mobile or desktop. Your progress stays in this browser.

You arrive in a new country with $50. Do you take another shift, pay for a place to sleep, or travel to a city with better opportunities? Each choice changes how much time, money and energy you have for the next one.

This is the original, menu-driven edition of *The Migrant Dream*. It is a single-player browser RPG with eight origins, four backgrounds, mentors, a rival and multiple routes to citizenship. The story uses political satire and depicts discrimination, violence and other mature themes. Its events and immigration rules are fictional.

## A first day in Border Town

| [Start the game](https://themigrantdream.com/) | Choose a background | Plan your route | Meet Tío Ramon |
| --- | --- | --- | --- |
| [![Classic title screen with New Game](docs/screenshots/title.jpg)](https://themigrantdream.com/) | ![Lina chooses the Scholar background](docs/screenshots/character.jpg) | ![Travel options from Border Town with $50 left](docs/screenshots/border-town.jpg) | ![Tío Ramon offers advice and three ways to respond](docs/screenshots/ramon.jpg) |

Screenshots from [the live game](https://themigrantdream.com/). Select an image to see it full size, or select the title screen to play.

## Play locally

Download the source and open **index.html** in a modern browser. No sign-in, API keys, package installation or server is required for basic play.

1. Choose **New Game**, enter a character name, select an origin and pick a background.
2. Open **Work** to see available jobs. Check the energy cost and how much attention a job attracts.
3. Return to the location screen to rest or travel. Check **Quests** to choose a long-term goal.
4. Choose **Continue** on your next visit. Progress is kept in one browser save slot. Changing the site address, moving a local file or clearing site data can make the save unavailable.

Use the bottom navigation on touchscreens. On a keyboard, **1–5** select the five tabs and **Escape** closes a dialog.

## Develop and test

Use Node.js 22.14 or newer and npm. The web build and test suite use Node's built-in modules. The optional local server needs Python 3.

```sh
npm test
npm start
```

Open [the local game](http://127.0.0.1:3000/). The server binds to this computer and serves only the generated **dist/** directory. Stop it with **Ctrl+C**. Rebuild after source changes.

| File | What to edit |
| --- | --- |
| [js/data.js](js/data.js) | Origins, jobs, events, locations and dialogue |
| [js/game.js](js/game.js) | Player state, progression, rules and saving |
| [js/ui.js](js/ui.js) | Menus, choices and story scenes |
| [js/main.js](js/main.js) | Startup, keyboard controls and native hooks |
| [index.html](index.html) and [css/style.css](css/style.css) | Page structure and appearance |
| [sw.js](sw.js) | Offline assets and cache version |

## Distribute the web game

Run `npm run build` and deploy only the **contents of dist/** to a static HTTPS host. The game supports subdirectories. Visit online once to install the offline cache in a supported browser. Bump the cache version in **sw.js** whenever a cached file changes.

## Optional native projects

The original Capacitor configuration is included for development. It uses the same web build. Start with `npm install` and `npm run build`, then add the platform you want with `npx cap add ios` or `npx cap add android`. Run `npm run sync` after game changes. Use `npm run ios` with Xcode on macOS or `npm run android` with Android Studio.

Review dependencies, change the example app identifier in **capacitor.config.ts** to one you control, and configure signing locally before distributing a native build. Store credentials and signing files outside the repository. The web tests do not exercise platform plugins or signing.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) for testing and pull requests, [SECURITY.md](SECURITY.md) for private reporting, and [LICENSE](LICENSE) for the MIT terms.
