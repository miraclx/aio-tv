# AIO TV

The AIOStreams app, made for the sofa. Whatever the remote is on turns white, so you always know where you are, and nothing
jumps or grows. The words are big enough to read from across the room, and each screen holds only what a remote needs.
Subtitles is one press Right from Pause, every button says its name when you’re on it, and on Search the results stay in view
above the TV’s keyboard.

[See it](https://aio-tv.miraclx.workers.dev/) · [Why each choice was made](DESIGN.md) · [What’s new](CHANGELOG.md)

It’s one stylesheet, [`tv.css`](tv.css), for the AIOStreams app. It shows wherever the app’s TV layout is on: Android TV turns
that on by itself, and a TV that opens the app in its web browser needs it turned on once, in Settings → Interface → TV layout →
On. Phones, tablets and computers keep the app’s own look.

## Use it

**In your own app.** In the AIOStreams app, open Settings → Theme, paste this address under **CSS from the community or an
address**, and press **Add**:

```
https://raw.githubusercontent.com/miraclx/aio-tv/v1.0.3/tv.css
```

It follows your account, so every TV you sign in on wears it. (The **Custom CSS** box holds 20,000 characters, too few for the
look.) Each version has its own address; [What’s new](CHANGELOG.md) lists them.

**On your AIOStreams server.** Paste the whole of `tv.css` into the dashboard’s Branding settings, **App custom CSS** (or set
`APP_CUSTOM_CSS`). Everyone signed in to your server gets it, from the sign-in screen on, and their own CSS still applies on top.

**On an AIOHub hub, it’s already there.** Every [AIOHub](https://github.com/miraclx/aiohub) hub hands the look to the AIOStreams
apps signed in to it, with nobody installing anything. [On AIOHub](DESIGN.md#on-aiohub) has the details.

## Turn it off

In the app, Settings → Theme. Added by its address: turn off its switch, or remove it. From a server or a hub: turn off
**Use this server’s CSS**. If it ever breaks the app on some device, open the app with `?safe` at the end of its address, and the
CSS stays off for that visit.

## How it’s kept working

The look aims at names the app gives its parts: `data-ui` and `data-name` values, `UI-Button__root` classes, colours such as
`--ring`. When an AIOStreams release renames one, the rules aimed at it stop working on every TV, and nothing says so.

So once a day GitHub fetches the newest release’s source, reads it as text (it is never built or run), and looks for every name
the sheet uses: in the web app (`packages/web`) and in the kit of parts it is built from (`packages/ui`). Names that come from a
library the app bundles, the message stack’s and the switches’ `data-state`, count as there while the app still lists the
library. On release 2.39.4 it found all 222, used by 233 rules.

When something is gone, an issue opens: “AIOStreams v2.40.0: the TV look lost 2 part(s)”. It lists each missing name, the rules
that use it with their lines, and what TV viewers lose, in the words of the comment above the rule. An open issue with the same
title is not opened again. Fix the sheet, release a new version, then close the issue.

Run it from the Actions tab (**Check**, Run workflow), or on your own machine (Node 22 or newer, nothing to install) against a
release you have unpacked:

```sh
node scripts/check.mjs <unpacked release> --tag v2.39.4             # checks tv.css
node scripts/check.mjs <unpacked release> --sheet <another sheet>    # checks a sheet in progress
npm test                                                             # the check’s own tests
```

GitHub stops a daily job in a repository that has had no commits for 60 days; Run workflow starts it again.

## The site

[aio-tv.miraclx.workers.dev](https://aio-tv.miraclx.workers.dev/) shows each screen without and with the look, and serves
the latest release’s sheet at `/tv.css` for previews. It’s files only, in `public/`, with no code. To retake its pictures,
put the pairs (`<n>-<screen>-without.png` and `<n>-<screen>-with.png`) in a folder, give each screen its group, name and line in
`site/screens.json` (its order there is the page’s), and run `npm run site -- <folder>` on a Mac. `npx wrangler deploy` publishes it.

A release is one commit: the sheet in `tv.css` and its copy in `public/tv.css`, its entry at the top of `CHANGELOG.md`, and the
version in `package.json`, the README and the page; `npm test` says what’s out of step. Then tag it and deploy the site.

## License

MIT or Apache-2.0, at your option.
