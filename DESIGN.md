# The design of the TV look

Friday night, Nora sits down with the remote and a film in French. They press Down and the player’s buttons appear, Pause in
white. One press Right and the white moves to the next button, with “Subtitles” written under it. OK opens the list on Off, the
languages right below it. Nora never has to know which little icon means subtitles.

That’s the TV look: the AIOStreams app, made for a TV. White shows where you are, nothing jumps, the words are big enough to
read from the sofa, and each screen holds only what a remote needs. It shows wherever the app’s TV layout is on; phones, tablets
and computers keep the app’s own look. Anyone can add it to their app, a server can hand it to everyone signed in, and every
AIOHub hub hands it out by itself ([the README](README.md) has all three).

This page is the why behind every choice in it, for anyone who uses it, serves it, or wonders why their TV looks the way it does.

## Where it came from

It started with one evening in the home it was first made for, on an AIOHub hub. A member pressed Down to reach the subtitles,
and the volume went down instead. The likely cause: their TV opened the app in its web browser, where the app can leave its TV
layout off, and there the arrow keys change the volume. With TV layout on, the keys work, and the next question was what a TV
should look like once it is.

The look was made over eleven rounds on 31 Dec 2026, with its maker going through pictures of every screen after each one.
Every round was walked with the arrow keys, OK and Back alone, on a stand-in server at a TV’s size, and checked again press by press
against the round before. Halfway through, the design was set beside 17 TV apps and design guides, from Apple’s and Google’s
to Kodi, Jellyfin, Nuvio and LG’s.

## At a glance

What changed on the sofa, measured on the stand-in server:

- Subtitles is one press Right from Pause, every time. It was two or three, and the count could change while you pressed, as the
  Audio button turned up a few seconds into a film, and sometimes left again.
- A subtitle language is 4 presses into the menu. It was 6, past a timing page that OK opened by mistake.
- A show’s title page has 4 stops in its row of buttons, where it had 8. A film has 3, where it had 6. A title with trailers has
  one more.
- On Search, the first results are one press Right from the field, and they stay in view above the TV’s keyboard. They were 5
  presses Down, past the suggestions, and hidden under the keyboard while you typed.
- The side menu has 7 places, where it had 10.
- The smallest words on screen are 24 pixels tall on a 1080p TV, where they were 21. Overviews are 28, where they were 27.

## What it holds to

### White means where you are

Whatever the remote is on turns white, and nothing else is ever white. A button, a tab or a one-line row (a menu’s, a suggestion
or recent search) fills white with dark words. A poster, an episode, or a row with a picture or several lines (a stream, a
calendar entry, a trailer) gets a thin white ring just inside its edge.

Why: from across a room, one sign is easy to follow. The app painted some buttons white when you weren’t on them, Play among
them, so on the title page you couldn’t tell where you were. A search field had two marks at once, a coloured edge and a ring.
Now Play is a stronger grey than the buttons beside it, so it still reads first, and it turns white only when you’re on it. Sign
in and Continue, the main action of their screens, wear the same stronger grey.

White also means the arrows will move from there. Once a click or a tap hands the page to the pointer, the app stops moving
focus with the arrows, and the white goes too. It used to stay: a window left and come back showed Audio in white while Left and
Right moved through the film.

### Nothing grows

The button or poster you’re on stays its size, and so does everything around it. Only colour changes. Faces on the profile
screen stay their size too.

Why: the app’s arrow keys go by where things sit on the screen. In an early round, the focused button grew by a tenth, as most
TV apps do. A grown Pause reached 3 pixels into the seek bar above it, so Right went to the seek bar, and Subtitles couldn’t be
reached at all. A card that grows also pushes the row along under you. The one thing that still changes size is the seek bar, a
thin line that thickens while you’re on it.

### One sign for chosen

What’s chosen but not where you are is a quiet grey: the page you’re on in the folded side menu, the season, the subtitle or speed
that’s on, “Resume from” or “From the start”, and “Playing” beside the stream you’re watching. Its neighbours are words alone,
and so are buttons like “All episodes” or “Try again” until you’re on them.

The open side menu is the one exception. There the page you’re on is its name in white and bold, with no pill, because a grey
pill a few rows from the white one that follows the remote read as a second place you were on.

The round buttons on a title page are the same quiet grey at rest. They’re never read as chosen because of their shape: a chosen
thing is one grey pill among plain words, and a row of round buttons is grey shapes side by side.

One mark keeps the app’s own colour: a watched title’s tick stays purple, on its poster and on its title page, because purple is
the app’s colour for “done” and for progress. On a title page it’s a lighter purple with a thin dark edge, so it holds on any
picture.

Why: grey never looks like white, so chosen and focused never get mixed up. One round marked a chosen button with a tick as well
as the grey, and the maker’s answer was that two signs for one thing is one too many. The app’s player menus did exactly that,
with a tick, grey and bold on the track that’s on; on TVs it’s the grey alone.

### Less on each screen

Fewer buttons on title pages, fewer places in the side menu, no second poster, no dots under the banner, no copy buttons.

Why: on a remote, every button is one more press between you and the one you want, and every extra thing is one more to read
from the sofa. What went is still in the app on a phone or a computer.

### Words a size up, inside the edge

Nothing is smaller than 24 pixels on a 1080p TV. Overviews are 28. Words that matter less are 70% white, never dimmer. A twentieth
of the screen is kept clear at every edge, and rows of posters still run off the right side, so a cut-off poster says there’s more
that way.

Why: Apple, Google, LG and Kodi put their smallest words at 23 to 25 pixels, and Apple, Amazon, LG and Kodi their body words at
28 to 30. Some TVs cut off the edge of the picture, and 5% is the margin Google’s, Amazon’s and Roku’s guides keep clear.

### Every button says its name

An icon button you’re on says its name under itself: “Subtitles”, “Mark watched”, “Add favorite”. The names are the app’s own,
so they follow its language and what the button will do next (“Remove favorite” once it is one). The name is drawn on a layer of
its own, so the button itself doesn’t change size.

Why: an icon is a guess. A tick means watched here, and “in your watchlist” in Apple’s and Amazon’s apps. The member who couldn’t
find subtitles needed a word on the button. The app’s small pop-up names are off on TVs, as the app already does in its own
player, so nothing says a thing twice.

### No links out

The IMDb, TMDB and TVDB links on title pages and people’s pages are gone on TVs.

Why: each opens a website a remote can’t use, and the ratings line already shows those scores. The app already leaves them out of
its own TV apps; a computer with TV layout on still showed them.

### Calm to run

Frosted glass behind menus is off, nothing grows when you’re on it, and dialogs and menus open in place instead of zooming or
sliding in. The sign-in screen keeps its own small motion: the app drives it itself, and a style sheet can’t stop it.

Why: frosted glass is redrawn on every frame something moves under it, the costliest effect there is on a TV box.

## Screen by screen

### Home

- The big picture at the top follows the poster you’re on, so its words always describe what you’re looking at (an app setting:
  [The app settings that finish it](#the-app-settings-that-finish-it)).
- While you’re in the rows, the banner tells you what the title is, as Netflix and Google TV do: its logo, its details line
  (year, rating, genres) and two lines of its story, in the shaded part and off the faces, as on a title page. Its buttons,
  where the banner has them, step out of sight where the story goes, and Up still lands on Play, bringing the page back to the
  top with the whole story. The words keep the same room whatever the title, so the logo stays put from one title to the next
  and the rows below never move. Why: the app scrolls the banner up when Home opens on the first row. The words used to be hidden there because they had been
  cut off, which fixed the layout but left you guessing what the title was.
- The dots under the banner are gone: a remote can’t use them.
- A row’s name loses the small “Movies” or “Shows” after it. Why: on a TV it mostly said the name twice (“Recommended Movies
  Movies”), and a row that mixes films and shows never had one.
- The mouse arrows at a row’s ends are gone.

### A title page

- The row of buttons is Play or Resume, Restart, Trailers, Mark watched and Favourite. Random, Rate, Add to playlist, Drop,
  Watch together and Play on another device are gone on TVs; they’re still in the app everywhere else. Play on another device
  turns up late, once another device answers, and pushed Watched and Favourite along while you pressed. Why: a show went from 8
  stops to 4, a film from 6 to 3, close to Swiftfin’s one Play and at most four round buttons.
- Trailers is a round button like the others, saying “Trailer” or “Trailers” when you’re on it.
- No poster beside the backdrop and the logo: it was a third copy of the same art, and the words get its room.
- Genres are plain words with dots between them. They looked like buttons, and a remote can’t reach them.
- The overview is a size up and stays in the shaded part of the backdrop, off the faces. A long one keeps its “More”, which turns
  white like any button.
- Seasons are words: the season you’re on is grey, the rest words alone, and the episodes sit right below. Why: a show whose
  seasons have their own art showed a row of tall posters, 218 pixels of a 1080-pixel screen, before the first episode. As words
  the row is 44 pixels tall. The maker chose it after seeing both. It costs the tick on a watched season’s poster.
- An episode’s description shows only on the episode you’re on, in the space it always has, so nothing moves.

### Choosing a stream

- The stream you’re on wears the white ring around its whole row, with a light tint.
- The button that copies a stream’s link is gone, and so is the “…” menu on each stream in the player’s list: a TV can’t copy a
  link, and the arrow keys never reached that menu. Each row has one stop fewer.
- “Resume from 21:36” and “From the start”, above the list, choose where the stream you pick starts. The app drew them as two
  halves of one bar, which read like tabs. On TVs they’re two buttons drawn like the season names: the chosen one grey, the other
  words alone, white when you’re on it.
- “Search again” says its name.
- A list opened from Home (holding OK on a poster, or “Choose a version”) has no Details button above it. Why: Back and OK on the
  same poster reach that page in as many presses, and the button was one more stop before the streams.

### The player

- Subtitles, then Audio, come first after Pause. Why: one press Right from Pause always reaches Subtitles. Before, “Versions” came
  first and Audio turned up anywhere from 2 to 8 seconds in, so Subtitles was two or three presses away, and moved while you
  pressed. Apple’s own player puts Subtitles, then Audio, in the same order.
- The subtitles menu opens on Off, right above the languages. The app opened it on Timing, so the first OK opened the timing page.
  On TVs, Timing and Style are hidden: subtitle timing can’t be changed from a TV’s player, and Style is still in the app’s
  Settings → Subtitles. Why they aren’t moved down: [Where the app has to change](#where-the-app-has-to-change).
- Watch together and Statistics are gone from the bar.
- The button you’re on is a solid white circle and says its name under itself. It never grows: the grown Pause is what sent Right
  to the seek bar.
- The audio menu opens on its languages, like the subtitles menu. Its Sound page (dialogue boost, night mode, delay) is still in
  the app’s Settings → Audio → Sound.
- The seek bar is one rounded bar: thicker, and brighter and 16 pixels tall while you’re on it. The part you’ve watched ends
  round, so watched and still to come read as one bar filling up. It changes height at once, without an animation, so its layers
  never part. Words over the video have a soft dark edge, so they read over a bright frame.
- The clock is quiet and small, so it doesn’t read as the title. “Ends at 4:07 AM” is gone: it was grey on moving video, and
  the clock already tells the time.
- Menus are wider with bigger rows. The row you’re on is white; the track that’s on is grey, so you see it without moving onto it.

### Search

The field, its suggestions and your recent searches sit in a column on the left, and results fill the right.

Why: on a TV, the keyboard is the TV’s own and covers the bottom half of the screen. With a field across the top and results
under it, as most apps lay it out, every result hides under the keyboard and you type blind. With the two columns, the first row
of results shows above the keyboard and changes as you type. Right from the field is the first result, and Left from any result
comes back. It costs two posters across: four, where there were six.

Suggestions and recent searches are TV-sized rows, white when you’re on them, four of them above the keyboard. The field is a
quiet grey box, so it reads as a field from across the room.

### The side menu

- You, Home, Search, Discover, Favorites, Calendar and Settings (Search above Discover: people search about twice as often). Activity, Playlists and Watch together are gone on TVs.
  Why: Google’s guide for TV apps says five or six places. They’re still in the app everywhere else.
- No logo at the top: it was a picture, never a stop, and You sits there now. The logo is gone from the screens before signing
  in too (Who’s watching, its PIN, sign-in, Quick Connect, a server that can’t be reached and the server list), so it never pops
  in and out between steps and each screen’s own heading leads.
- Folded, each place is a clean circle; open, a pill with its name. The page you’re on is a grey circle folded, and its name in
  white and bold when open.
- On a TV driven by a remote’s arrows, the menu’s icons sit inside the twentieth kept clear at the edge, folded or open, and
  stay put as it opens. The page moves along with it, so the gap to the first poster stays, and pages end a twentieth in on the
  right as well, so a grid sits evenly between the menu and the right edge. The same holds for the floating menu. Why: a TV fed
  by an HDMI box (Shield, Chromecast, Fire Stick) crops that much unless its picture size is set to “Just Scan” or “Fit”.
- With a mouse or trackpad (a computer window, which never crops) the menu and the page sit where the app puts them, so there’s
  no empty strip at the window’s edge.
- Folded or open, wherever it sits, the thin lines between You, the places and Settings follow the entries: folded, as wide as a
  circle and centred under it; open, as wide as the pills.
- Panels that slide in from the side, such as the player’s list of streams, stop inside the edge on every device.
- The places sit in the middle of the screen, with You at the top and Settings at the bottom. Why: Left from the middle of a
  page lands on a place you go to, such as Calendar, rather than on Settings, and the column balances. Nuvio’s side menu does
  the same.

The trade-off: the look tells the two apart by whether the device reports a pointer that can hover. A TV browser driven by a
pointer remote (LG’s Magic Remote) reports one, so it gets the app’s own placement and loses the margin. That’s acceptable: a
modern TV shows an app whole unless its picture size crops, and the app’s own placement still keeps its icons 28 px in. (What
Chromium reports comes from the device’s input: an Android TV with only a remote reports no hover and no pointer, a phone
reports no hover, a computer reports both. Not yet checked on a real Android TV, Tizen or webOS set.)

### Settings, signing in and the rest

- Settings rows and their help are a size up. A switch that’s off is an outlined track with a grey knob: off was dark grey on
  near-black, which couldn’t be read from a sofa.
- Signing in: a bigger heading and help, and a Quick Connect code big enough to read while you type it on your phone.
- Who’s watching: round faces with a round white ring, the name you’re on in white, and a padlock on a face with a PIN that sits
  above the ring. Change server is gone from under the faces in AIOStreams’ own apps: a TV set up for your server never needs it
  there. It stays on the sign-in form, on the screen for a server that can’t be reached (the way out when it’s down), and in
  Settings > Account once signed in.
- The face you press keeps its white ring while it signs in, and the ring breathes slowly (brightness only, nothing grows); the
  others dim. Why: the app swapped the white for a pulsing purple ring, which read as something else happening. A TV set to
  reduce motion keeps the ring steady.
- A PIN starts as four rings, and each digit you type fills the next one. A longer PIN keeps adding dots, up to 12, so the
  rings say how a PIN works without saying how long yours is. The rings are white while you’re on them and grey once you move
  to Continue, with no line under them: the PIN itself shows where you are. Every dot is drawn by the look’s own tiny font
  (364 bytes, inside the sheet), the same size as a ring and on its centre line on every device. Why: each device drew its own
  dot, bigger and lower than the ring on a Mac, and Android shows each digit for a moment as you type; with the font, that digit
  is a dot too.
- The calendar’s days, titles and times are a size up, and two titles still fit a day.
- Messages stay inside the TV’s edge.

## How it compares

How the choices sit beside the TV apps and guides studied. The study used public sources: makers’ guides and help pages, the
published code of the open apps, and press and forum reports.

| The TV look | What others do | Sources |
|---|---|---|
| Nothing grows | Most platforms grow the focused item. Jellyfin’s newest Android TV focus ring is drawn inside the card, as ours is, and Nuvio’s cards don’t grow. LG grows only a background layer, so a button’s box never moves. | [Jellyfin](https://raw.githubusercontent.com/jellyfin/jellyfin-androidtv/master/app/src/main/java/org/jellyfin/androidtv/ui/base/indication/FocusBorderIndication.kt), [LG Sandstone](https://github.com/enactjs/sandstone/blob/develop/Button/Button.module.less) |
| White for focus, grey for chosen | LG’s TV design system: a light fill with dark words for focus, a quiet grey for chosen, about 70% white for words that matter less. Google’s TV kit fills a focused button near-white. | [LG Sandstone](https://github.com/enactjs/sandstone/blob/develop/styles/colors.less), [Google TV Material](https://raw.githubusercontent.com/androidx/androidx/androidx-main/tv/tv-material/src/main/java/androidx/tv/material3/ButtonDefaults.kt) |
| A side menu of 7 | Apple’s TV app moved to a side bar in tvOS 17.2; Max and Plex moved back to one in 2025 and 2026. Google’s guide: five or six places. | [Apple](https://support.apple.com/guide/tv/atvb59b423ba/tvos), [Max](https://9to5google.com/2025/01/30/max-google-tv-redesign/), [Plex](https://forums.plex.tv/t/941751), [Google](https://developer.android.com/design/ui/tv/guides/components/navigation-drawer) |
| Play and up to four round buttons | Swiftfin: one Play and at most four round icons, Watched before Favourite. Google: one main action, focused first. Kodi: up to 13. | [Swiftfin](https://github.com/jellyfin/Swiftfin/tree/main/Shared/Views/ItemView/Components), [Google](https://developer.android.com/design/ui/tv/guides/components/buttons), [Kodi](https://github.com/xbmc/xbmc/blob/master/addons/skin.estuary/xml/DialogVideoInfo.xml) |
| Every button says its name | Jellyfin prints a name under every button on its title page. Kodi prints the focused player button’s name. | [Jellyfin](https://raw.githubusercontent.com/jellyfin/jellyfin-androidtv/master/app/src/main/res/layout/text_under_button.xml), [Kodi](https://github.com/xbmc/xbmc/blob/master/addons/skin.estuary/xml/VideoOSD.xml) |
| Subtitles, then Audio, first | Apple’s player puts Subtitles, then Audio, so turning on subtitles is easy to find. Jellyfin’s main row ends Subtitles, Audio. | [Apple](https://developer.apple.com/videos/play/wwdc2021/10191/), [Jellyfin](https://raw.githubusercontent.com/jellyfin/jellyfin-androidtv/master/app/src/main/java/org/jellyfin/androidtv/ui/playback/overlay/CustomPlaybackTransportControlGlue.java) |
| Smallest words 24 px, body 28 | Apple: at least 23, body 29. Google and LG: 24. Amazon: body at least 28. | [Apple](https://developer.apple.com/design/human-interface-guidelines/typography), [Google](https://raw.githubusercontent.com/androidx/androidx/androidx-main/tv/tv-material/src/main/java/androidx/tv/material3/tokens/TypeScaleTokens.kt), [Amazon](https://developer.amazon.com/docs/fire-tv/design-and-user-experience-guidelines.html) |
| 5% clear at the edges | Amazon: the outer 5%. Google: 48 dp at the sides, the same width as ours. Roku: 5% for anything you act on. | [Amazon](https://developer.amazon.com/docs/fire-tv/design-and-user-experience-guidelines.html), [Google](https://developer.android.com/design/ui/tv/guides/styles/layouts), [Roku](https://sdkdocs-archive.roku.com/UX-Design-Guidelines_4265438.html) |
| Play starts the top stream | Infuse, Swiftfin, Jellyfin and Plex play at once and keep the choice one step away. Infuse opens it with a hold, as here. | [Infuse](https://community.firecore.com/t/infuse-7-8-play-version/49462.md), [Swiftfin](https://github.com/jellyfin/Swiftfin/blob/main/Shared/Views/ItemView/Components/ActionButtons/PlaybackActionButton.swift), [Plex](https://forums.plex.tv/t/how-do-select-the-file-to-play-when-there-are-two-or-more-versions/904132) |
| The banner follows the poster | Jellyfin on Android TV fills the page with the focused title’s backdrop. Nuvio’s banner follows the focused card. | [Jellyfin](https://raw.githubusercontent.com/jellyfin/jellyfin-androidtv/master/app/src/main/java/org/jellyfin/androidtv/ui/presentation/CardPresenter.kt) |

Two choices rest on thinner sources: seasons as words (Apple TV and Infuse, from forum reports) and results beside the keyboard
(described in articles, never by an app’s maker).

## The app settings that finish it

The look styles what the app draws. A few things are the app’s own settings, and only the app can change them. Set once, they
finish the look:

- **Settings → Browsing → Home → Hero: “Follows the selected card”.** The big picture at the top of Home follows the poster you’re
  on, instead of taking turns through featured titles on a timer. It follows your account, on every device you sign in on.
- **Settings → Playback → Versions: “Auto-play the first version”.** Play starts the top stream at once. To choose another, hold
  OK on Play, or hold OK on a poster and pick “Choose a version”. Why: AIOStreams sorts the best stream first, so the list is one
  step away for the times you want it, as in Infuse or Plex. It follows your account too.
- **Settings → Browsing → Trailers: Sound off,** and **Posters and grids: “Preview the card you rest on” off.** Why: on a TV the
  app plays trailers with sound, behind a title page, behind the banner and inside that preview, and the preview grows a card and
  pushes the row along. The look can hide the preview, but not stop its trailer, which would then play with sound and nothing on
  screen. So both stay settings. These two are kept on each device.

## Where the app has to change

The look can change how things are drawn, but not what the remote does or which buttons the app has. Where that falls short, the
fix is the app’s, and these are the asks for AIOStreams:

- The subtitles menu, languages first. The app’s menu lists Timing and Style before the languages. Moving them down on screen
  doesn’t move them for the remote: tried, the menu still opened on Timing, now at the bottom, and Down from Style jumped to the
  top. So on TVs they’re hidden instead. The ask: open on the subtitle that’s on, list the languages first, and put Timing and Style
  after them. Then the look can stop hiding them. Not asked yet.
- A split Play when a title has more than one stream: Play on one side, and the list of streams on the other, so the choice shows
  without the hold. Only the app can add a button. Not asked yet.
- Trailers a remote can use. Up on a title page’s trailer opens it full screen with YouTube’s own controls, which the remote can’t
  reach: only Back works there. Not asked yet.
- Calling it a watchlist. The heart is Favorites in the app, and on AIOHub it’s your watchlist everywhere else. Asked: let a server
  name that list Watchlist, with a bookmark icon if it likes
  ([AIOStreams #2366](https://github.com/Viren070/AIOStreams/issues/2366)).
- TV layout on by itself in a TV’s browser. On a TV that opens the app in its web browser, a VIDAA TV for one, the app’s Automatic
  leaves TV layout off, so the look doesn’t show and the arrow keys change the volume. Asked
  ([AIOStreams #2361](https://github.com/Viren070/AIOStreams/issues/2361)). Meanwhile, turn it on once on that TV: in the
  app, Settings → Interface → TV layout → On.

## Turning it off

- Added by its address: in the app, Settings → Theme, turn off its switch under “CSS from the community or an address”, or remove
  it. That holds for your whole account.
- From a server: in the app, Settings → Theme, turn off “Use this server’s CSS”. The app’s own look comes back on that profile and
  device. Your own Custom CSS, if you have any, applies either way, and wins where both style the same thing.
- On a device it breaks: open the app with `?safe` at the end of its address. Custom CSS and the server’s stay off for that visit.

## How it keeps working

The look aims at names the app gives its parts: a button’s name, a menu’s, a page’s. When an AIOStreams release renames one, the
rule aimed at it stops working on every TV, and nothing on screen says so.

So once a day this repository on GitHub fetches the newest AIOStreams release and looks for every one of those names in it. On
release 2.39.5 it found all 236, used by 255 rules. When one goes missing, it opens one issue naming each lost part and what TV
viewers lose with it. Until it’s fixed, any part that still fits keeps working. How the check works:
[How it’s kept working](README.md#how-its-kept-working).

The look is one file, [`tv.css`](tv.css), with each rule’s why written above it. Nearly every rule works on any TV that runs the
app (Chromium 92 or later). A few use newer features, and an older TV simply keeps the app’s own look there: the PIN screen’s
rings need Chromium 123 (older TVs show the dots alone), and two small touches need Chromium 105 (an empty link row under Who’s
watching closing up, and the name of a face signing in staying white). The look loads nothing from outside: its one font is
inside the sheet.

The Mac app draws with Safari’s engine, which has three habits the sheet is written around:

- **While the window is in the background, nothing counts as focused.** Coming back, the engine restyles only what starts to
  apply; what stops applying keeps its old look. So the side menu is styled folded to begin with, and only its open state
  has rules of its own, as the app’s own menu does. A rule for the shut menu folded every entry in the background and
  snapped it open a frame after you came back.
- **Where a rule has to say “not focused”,** a twin rule for the focused state gives the engine something that starts to
  apply, so the banner, an episode’s summary and the floating menu come back as they were.
- **A text field keeps a pixel past its last letter for the cursor.** The PIN field leaves that room inside it, so a fourth
  digit doesn’t scroll the dots off their rings.

Not yet tried: a real TV’s own keyboard on Search, whose size the design assumed (half the screen). The look was walked on the
stand-in server, then each release tried first on an Android TV and in the Mac app.

## On AIOHub

[AIOHub](https://github.com/miraclx/aiohub) is where the look was made, and every hub hands it out by itself:

- **Nobody installs anything.** The hub hands the look to every AIOStreams app signed in to it, as its server’s CSS, from the
  sign-in screen on. When the AIOStreams server behind the hub has CSS of its own, both apply, and the look wins where they style
  the same thing.
- **A pinned copy.** Each AIOHub release builds in one version of this sheet, and a new version reaches a hub with its next update.
  Every app has it within about five minutes of the deploy.
- **The settings above, for everyone.** The hub turns on Hero “Follows the selected card” and “Auto-play the first version”, and
  turns trailer sound and card previews off, for everyone in it. Each person’s own choice in the app wins: the first two follow
  the person, and the last two stay with each device.
- **Off for the whole site.** Whoever runs it sets `TV_LOOK` to `off`
  ([Site settings](https://aiohub.pages.dev/docs/configuration/)). Every app drops the look the next time it checks in with the
  hub, within about five minutes, with no deploy.
