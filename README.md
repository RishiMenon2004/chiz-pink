![Welcome Splash](docs/images/splash_panel.png)

<img src="docs/ai-assisted-badge.svg" alt="AI-assisted with Claude Opus 5.5" width="260" />

**Chiz.Pink** is your pinkest companion, ascension planner and pull tracker for Neverness To Everness :3

I made this because I wanted a nice looking and easier to use
companion tool than what already exists. Inspired by a combination
of [Paimon.moe](https://paimon.moe), [Genshin Center](https://genshin-center.com), and [Star Rail Station](https://starrailstation.com).
These are tools that I've used for a very long time and I wanted a similar experience for NTE.

The inventories on Genshin Center and Star Rail Station were
sorted in the same order as the items were in-game. But almost all
NTE tools I've seen, sorts alphabetically or by the item type. It
was frustrating to scroll up and down and find the right item.
That frustration is what made **Chiz.Pink**.

> I'm not affiliated with or endorsed by the Hotta Studio, it's just a fan project.

[![Chiz.Pink dashboard showing stamina, daily tasks, farming list, current banners and the event calendar](docs/images/dashboard_preview.png)](https://chiz.pink)

## What it does

- :house: **Dashboard** - Your stamina, daily tasks, farming list, current banners and an event calendar,
  all in one place.
- :calendar: **Character & Arc Planners** - Plan and track levelling and ascension progress. Knows when you
  can cover missing materials with substitutes like Material Selection Boxes.
- :books: **Character & Arc Catalog** - Browse every Character and Arc for a basic overview, including
  abilities, awakenings and banner history.
- :gift: **Bond Planner** - Pick a target bond level and how many days you want to take, and get the gifts,
  Fons cost and a daily plan.
- :school_satchel: **Inventory Tracker** - Keep account of every usable item - owned/required/acquired.
  Comes with a variety of ways to Filter, Group and Sort items just the way you need it.
- :game_die: **Pull Tracker** - Keep a record of all your pulls across both the limited banners and the
  permanent banner, with a handy pity counter and stats for those nerds. Import your history or log pulls by hand.
- :bookmark_tabs: **Daily/Weekly/Bi-Weekly Checklist** - You will never miss earning even a single fon.
  Ever. Trust. :heart: You can add your own tasks too.
- :inbox_tray: **Data Import** - Bring in your pulls and inventory straight from the game with
  [NTE History Exporter](https://github.com/RishiMenon2004/nte-exporter/releases/latest), or move your data
  over from NTEWiz or NTE Planner. Inventory files from
  [NTE Optimizer](https://github.com/Apen/nte-optimizer) work too.
- :computer: **Offline-First** - Works fully offline out of the box, no account needed. Everything
  lives in your browser's IndexedDB.
- :cloud: **Cloud Sync** (Optional) - Sign-in with Google if you want to sync across devices - your data
  gets encrypted on your own device before it ever touches the database, so
   I couldn't read it even if I wanted to. Full breakdown here: [`Privacy Policy`](https://chiz.pink/privacy)
  if you're curious how that works.
- :iphone: **Native App** - Install Chiz.Pink as a PWA. If you don't know what that is, it installs the webapp on
  your device like any other app you find on the Play Store, App Store or Microsoft Store.
- :globe_with_meridians: **Languages** - Available in English and Português (Brasil), with more on the way
  thanks to community translators.

## What it doesn't

- Chiz.Pink is not a database or a wiki for NTE. It does provide information on all Characters and Arcs.
  But beyond that please don't expect any builds or guides.

## Tech Stack

Built with [Next.js 16](https://nextjs.org) (App Router) + React 19.

Sign-in runs on [next-auth](https://next-auth.js.org) v4 (Google OAuth).

Cloud sync runs on [Convex](https://www.convex.dev). Poke around `convex/` and
`src/helpers/CloudSyncProvider.tsx` if you want to see how it all fits
together. **Full transparency:** I built this part with Claude, the
syncing/encryption and Convex backend were vibe-coded. I am not a back-end dev,
so apologies to all the purists out there, just believe me when I say that I
would've done it myself if I could. Some things were just too complicated
for my skillset :shrug:

Styling's just plain CSS Modules, nothing fancy.

## Contribution

**Translations are welcome!** They're done on
[Weblate](https://hosted.weblate.org/engage/chiz-pink/), no coding needed. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for details.

[![Translation status](https://hosted.weblate.org/widget/chiz-pink/svg-badge.svg)](https://hosted.weblate.org/engage/chiz-pink/)

As for the code, I'm not looking for any contributors at the moment. The code was not
written with contributors in mind. I'm just a guy :standing_person: I just do what works.

## Special Thanks

A huge thank you to the community translators helping bring Chiz.Pink to more players :heart:

- **Português (Brasil)** - [resdryn](https://hosted.weblate.org/user/resdryn/)

## License

Copyright (C) 2026 Rishi Menon

The source code is licensed under the [GNU Affero General Public License v3.0](LICENSE).
In short: you're free to read, learn from, and reuse it, but if you distribute it or run a
modified version for others to use (including as a website), you must release your full
source code under the same license and keep the original copyright notices.

**Name and branding are not included.** The AGPL covers the code, not the identity of the
project. The "Chiz.Pink" name, logo, and app icons (`public/app_icon.png`,
`public/app_icon_maskable.png`, `public/favicon.png`, `src/app/favicon.ico`) are not
licensed for reuse. If you fork this project, give it a different name and logo, and don't
present it as Chiz.Pink or as affiliated with it.

**Game content is not mine to license.** Character art, item icons, names, ability text, and
other material from Neverness To Everness belong to Hotta Studio and their respective
owners, and are used here for fan purposes only. Third-party fonts in `public/fonts/` keep
their own licenses.
