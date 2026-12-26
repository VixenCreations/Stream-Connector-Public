Stream Connector and VixForge Haptics Nexus are being rebuilt in Rust, with a new window. The aim is the same features and the same saved data on a faster, steadier base. This page shows where it's at.

> The first release is planned for January 2, 2027. It isn't out yet, so there's nothing to download: testers are trying it first. The current app stays free and keeps getting fixes.

The [Rust App Guide](/docs/rust-app-guide) has a picture of every screen and step-by-step tutorials.

## How it's checked

Each part is run against the current app with the same inputs, step by step, and has to come out the same. That turned up real bugs in the current app too, like random chains that never ran and OwO patterns playing on the wrong muscles. Those fixes are in [v7.6.0](/docs/changelog#v7-6-0).

The new app reads the same `saved/app.db`, so your chains, controls and settings come with you. When it finds your current app's data, it offers to bring it over, and it keeps what it had before in a backup folder.

## Where it's at

| Part | Status | Notes |
|---|---|---|
| Saved data | Done | Settings, filters, controls and chains, from the same `saved/app.db` |
| VRChat OSC | Done | Receiving, sending, filters, and finding VRChat |
| Avatar loading | Done | At startup, when you change avatars, and the avatar you're already wearing |
| Chains | Done | Steps, the queue, and random chains. Steps can wait a set time after the chain starts |
| Keyboard keys for chains | Built | One key for each chain, from any program. Not tried with a Stream Deck yet |
| Live touch and avatar parameters | Done | Every version of SPS, TPS and PCS, plus any contact or PhysBone of your avatar. Reacting to speed isn't tried in VRChat yet |
| Live touch shapes | Done | |
| Intiface Central | Done | In chains and live touch. Checked against a live Intiface Central |
| PiShock | Done | In chains and live touch, and over USB, with a limit for the strongest shock. Used on live streams, and checked with a real hub over USB |
| OpenShock | Built | With a token from your account, in chains and live touch. Not tried with a real shocker yet |
| OwO vest | Built | In chains and live touch. Checked against a copy of the OwO Visualizer's rules, not a real vest yet |
| GiggleTech | Done | In chains and live touch |
| DG-LAB Coyote V3 | Built | Bluetooth and the DG-LAB relay, in chains and live touch. Checked against stand-ins, not a real Coyote yet |
| Lovense | Built | Over your PC's Bluetooth or the Lovense USB dongle, in chains and live touch. Used on live streams over Bluetooth, and tested with a real Hush on the dongle |
| Toy sensors | Built | Squeeze, press or move a toy to start a chain or move something on your avatar. Checked against stand-ins, not a real toy yet |
| Serial devices | Built | Your own USB builds, TCode strokers and OpenShock hubs, in chains and live touch. Not tried with real ones yet |
| Discord presence | Done | |
| Chatbox | Built | Messages that take turns, and messages from chains. Testers are trying it in VRChat. New in the 1.1.0 test app: Format my messages for me, and the `{people}` and `{region}` codes |
| VRChat inputs, size, avatar switch and camera | Built | Chain sections. Not tried in VRChat yet |
| Joystick TV | Built | New in the Rust app, with goals, tip for time and timers. Tips and chat commands are used on live streams. Goals, tip for time and timers still need a try |
| Stream overlays | Built | 19 overlays for OBS, with your own words, pictures, sounds and chat commands. Testers are trying them now. New in the 1.1.0 test app: Now visiting shows how many are there, and `!where` |
| Live reaction | Built | Your webcam on stream when a chain goes off. Tried with a real webcam, not in OBS yet |
| Printing | Built | Notes from chains, on normal and receipt printers. Not tried with a real printer yet |
| License | Built, off for now | A Free tier, a 7-day trial of everything, and Pro and Lifetime keys for each app. It turns on for the first release |
| Update check | Built | On the Support screen. It shows new builds once the new app is released |
| Automations | Built | AFK helper, face automation, reminders, outfit presets and a panic hotkey. A tester has used the hotkey. The rest isn't tried in VRChat yet |
| TikTok, through TikFinity | Built | Gifts, subscribers, diamond totals, follows and chat commands. Not tried on a real LIVE yet |
| Streamer.bot and local API | Built | The same events and addresses as the Python app. Follows, subs, raids and cheers can also run any chain you pick. Checked against stand-ins, not the real Streamer.bot yet |
| Backup and restore | Built | One file with your chains, settings, overlays, sounds and pictures. Not tried by testers yet |
| Features | Built | Switch off what you don't use, and the app hides it and skips it. On a new install, everything that uses a network starts off |
| VRChat account | Built | Sign in with your email or username, password and two-factor code, behind a clear warning, for your world in the chatbox and on stream, boops and world invites. Signed in on a tester's PC; the rest isn't tried in VRChat yet |
| Extras in chains | Built | Dolly shots, eyes, faces, poses, media keys, boops and world invites. Not tried in VRChat yet. New in the 1.1.0 test app: set your VRChat status from a chain |
| Hand gestures and the safeword | Built | A gesture can start a chain or stop everything. Not tried in VRChat yet |
| VR body tracking and sleep mode | Built | Virtual tracker poses, couple poses, sleep mode and saved camera paths. Not tried in VRChat yet |
| Heart rate | Built | A Bluetooth band or Pulsoid, with a stop line for your devices. Not tried with a real band yet |
| VRChat log | Built | Who's in your instance, read from VRChat's own log, with chains for joins, leaves, stickers, photos, portals, vote kicks and resets. Tried on a real log. New in the 1.1.0 test app |
| VRChat pages | Built, coming next | Worlds with every tag and AI filter, Instance, Friends, Groups, My Stuff and Safety, with right-click menus. Used with a real VRChat account in the 1.1.0 test app. Coming in 1.2.0: the whole friends list, favorite groups, uploads, sections and sorting in My Stuff, VRChat's own world lists, liking or disliking worlds, and instance search |
| Right-click menus | Built | Copy, paste and each row's own buttons, everywhere in the app. New in the 1.1.0 test app |

### Screens

| Screen | Status | Notes |
|---|---|---|
| OSC Controls | Done | Your avatar's parameters, sending, the filter manager and Save Layout |
| Chain Controls | Done | Running chains, a Now running board of what's running and what's waiting, starter chains (with sets for your avatar), the on/off switch, delete, groups, import, export, Clear Queue, and the chain editor with every device's settings and pattern tables |
| OwO Controls | Test screen | For trying the vest and your sensation files |
| Overlays, Joystick Tools and Extras | Built | What was Stream Toys, now three screens: the overlays with their words, pictures, sounds and chat commands, Joystick TV's goals, time bank and timers, and the printer. Stream Connector only |
| Features | Built | A switch for each part of the app, with a Network tag on the ones that connect to something, and quick picks like No VRChat |
| Devices, App Connections, Streamer Connections and Networking | Built | What was Configuration, now four screens: your devices and PiShock login, VRChat, Discord and Intiface, your stream services, and the addresses and ports. Backup moves to Support, and Appearance joins Accessibility |
| Command Log Center | Built | Every log in one place, a log for each part of the app, each with its own debug switch |
| Shock Controls | Done | PiShock and OpenShock: Emergency Stop, the strongest shock limit, claiming shared devices, refreshing devices, a Test button for each device, and the USB hub card |
| Support | Built | Links to the guides, this page and our Discord, Check for Updates, the setup assistant, Save Log File, PiShock troubleshooting, What does what with the live touch shapes and the VRChat OSC list, quick fixes for when VRChat doesn't do what you expect, and the licenses of the open-source parts |
| Automations | Built | AFK helper, face automation, reminders, outfit presets, the panic hotkey, the gesture safeword, VR body and sleep mode, Send to your avatar, and camera paths |
| Chatbox | Built | Your messages, how long each one stays up, in turn or at random, Send Now, and Format my messages for me |
| VRChat: Worlds, Instance, Friends, Groups, My Stuff and Safety | Built, coming next | New screens for your VRChat account and the VRChat log, in the 1.1.0 test app. More comes in 1.2.0. Both apps |

## Progress log

### 2026-12-26

The test app is version 1.2.0, again with every feature unlocked for our beta testers. The new lists and uploads haven't been tried with a real VRChat account yet.

- Friends lists your whole friends list, offline too, with a search box and the day each offline friend was last on. [What it shows](/docs/rust-app-guide#friends)
- My Stuff follows your VRChat favorite groups, splits avatars, prints and items into sections, has a search box, and adds a Gallery tab for your pictures and profile icons. [What it shows](/docs/rust-app-guide#my-stuff)
- Upload prints, stickers, emoji, animated emoji, gallery pictures and profile icons, behind their own opt-in switch. The app shapes each picture the way VRChat takes it and shows it to you first. [How it works](/docs/rust-app-guide#upload-to-vrchat)
- Calls to VRChat wait their turn, 1.5 seconds apart, and when VRChat asks the app to slow down, it waits at least as long as VRChat asks.
- Like or dislike a world, the way VRChat does, from its right-click menu, its details or Instance. Your rating shows on the world's card, and **Worlds I liked** and **Worlds I disliked** list the worlds you rated. [How it works](/docs/rust-app-guide#like-and-dislike)
- Worlds has VRChat's own lists, like Spotlight and Trending, the worlds you made, the Trending and Hottest sorts, iPhone and iPad, and filters that leave out Community Labs, a platform or the worlds you disliked.
- Friends sorts by name, status or last seen, and each My Stuff tab by name or date.
- Instance has **Find an instance**: open instances from VRChat by world, category, vibe, region, platform, people and order, or VRChat's busiest list. A world's right-click menu finds its open instances too. [How it works](/docs/rust-app-guide#instance)
- Pictures load at the sizes vrchat.com uses, and world lists ask only for worlds the current VRChat client can open, as vrchat.com does.
- Fixed: prints and some item pictures didn't show, and calls made at the same moment could reach VRChat together instead of 1.5 seconds apart.
- Fixed: the Friends page stayed on Loading while another window was open.

Built after 1.2.0, so not in the test app yet:

- Copy and Paste for chains: copy a chain, then paste it onto any avatar as many times as you like. A copy arrives switched off. [How it works](/docs/rust-app-guide#chain-controls)
- A new Storage page under Configuration: where the picture cache, backups and log files live, and saving stickers, prints, emoji and photos from VRChat by themselves. [How it works](/docs/rust-app-guide#storage)
- VRChat pages open faster. Pictures no longer wait behind other calls to VRChat, each one is kept on your PC once it's shown, and lists are kept for a short while. The Friends lists open and close, and only the open ones load.
- Profiles show much more: banner, trust rank, languages, badges, links, where they are, their groups and the friends you share. [What it shows](/docs/rust-app-guide#friends)
- TikTok can start chains on likes, shares, joins, a viewer's first message or gift, emotes, treasure chests, questions, battles, super fans, a number of viewers and your stream ending. [How it works](/docs/rust-app-guide#stream-event)
- The Command Log Center shows the lines that matter, so the Show debug lines switches are gone.
- Fixed: TikFinity couldn't see the app, because TikFinity now asks from its own website and the app turned it away.
- Fixed: the world details in the chatbox stayed empty when you were already in a world as you signed in.
- Fixed: with Format my messages for me on, two details typed side by side now get your divider between them.

Version 1.1.0 came out earlier the same day. Its VRChat pages have been used with a real VRChat account; the rest hasn't been tried in VRChat yet.

- Six new VRChat pages, in both apps: **Worlds** searches every world by name and by every tag, including how its author says AI was used, **Instance** shows who's in your world, **Friends**, **Groups**, **My Stuff** and **Safety**. Right-click a world or a person for more, like saving a world to your own list or blocking someone. [What they do](/docs/rust-app-guide#vrchat-pages)
- **VRChat log** (a new switch under Features) reads VRChat's own log on your PC for who's in your instance. New chain events: someone joins or leaves, a sticker, a VRChat photo, a portal, a vote kick, an instance reset, a friend coming online, an invite, an invite request and a friend request.
- A chain can set your VRChat status, the chatbox has `{people}` and `{region}`, the Now visiting overlay shows how many are there, and viewers can type `!where`.
- Fixed: pressing Save on the Chatbox while another chatbox request was still waiting did nothing.
- Right-click menus everywhere: Cut, Copy and Paste in text boxes, the buttons of a row or card, and Copy for any text, log line or whole log. [How it works](/docs/rust-app-guide)
- Safety splits blocks, mutes and hides by kind, adds the avatars you hid for everyone, and has a search box.

### 2026-12-25

The test app is version 1.0.1. Our beta testers get it with every feature unlocked, before the license check comes back. None of this has been tried in VRChat or on a real stream yet.

- Four holiday overlays: Holiday sky, Holiday tree, Gift box and Countdown fireworks, with `!tree`, `!gift`, `!countdown` and `!snow`. Stream Connector only. [What they do](/docs/rust-app-guide#holiday-overlays)
- Accessibility: the app can read out what the mouse points at, with the voices on your PC. It has Dyslexia Friendly and Low Vision presets, OpenDyslexic, bigger text, more space between letters, words and lines, a reading tint and ruler, colorblind colors, shapes as well as colors, high contrast, bolder text and bigger buttons. [How to use it](/docs/rust-app-guide#accessibility)
- Select Chains changes many chains at once: on or off, strength, time, device parts, avatar, delay and queue, find and replace, and delete, with Undo. [How it works](/docs/rust-app-guide#change-many-chains)
- Convert a chain's device part to another device, like Intiface to Lovense, with its pattern and toys. [How it works](/docs/rust-app-guide#convert-between-devices)
- A chain's Lovense part can play a pattern now, not only one steady buzz.
- The VRChat sign-in now takes your email or username and your password, with a two-factor code when VRChat asks for one, behind a clear warning that VRChat's rules don't allow it. The browser sign-in is gone, because it never worked for this app. [How to set it up](/docs/rust-app-guide#vrchat-account)
- The Command Log Center gives each part of the app its own log: OSC and live touch, Chains, Intiface, Lovense, the other devices, and Overlays and printer have new ones, so App only shows the app itself.
- When a Lovense toy can't be reached, the log says once why, and a Scan that finds a waiting toy connects it right away.
- The menu is regrouped into Panels, Tools, Configuration and Help. Devices, App Connections, Streamer Connections and Networking replace Configuration, Stream Toys is now Overlays, Joystick Tools and Extras, Backup moved to Support, and Appearance is part of Accessibility. [Where things are](/docs/rust-app-guide)
- The Chatbox can format your messages for you: details that are empty right now are left out, extra spaces go, and a long message is shortened at a word so VRChat never cuts it off. [How it works](/docs/rust-app-guide#chatbox)
- Fixed: Heart rate wiped a stop line or Pulsoid token you were typing, and a reminder you removed came back when another Automations setting changed. A save error you can't see on screen now pops up too.

### 2026-12-24

A big VRChat update. It's built and comes in the next test app. None of it has been tried in VRChat, with a real heart-rate band or on a real stream yet.

- Every switch on Features that connects to something has a Network tag, and on a new install they all start off, so the app connects to nothing you didn't pick. If you had the app before, your switches stay as they were.
- Sign in with your VRChat account on VRChat's own page, so your password never goes into the app. The sign-in stays on your PC, locked to your Windows account, and never goes into a backup. [How to set it up](/docs/rust-app-guide#vrchat-account)
- With the account signed in, the chatbox can show your world, who made it, the kind of instance and how many people are in VRChat: `{world}`, `{world_author}`, `{instance}` and `{vrchat_online}`.
- A new VRChat event trigger runs a chain when you join a world or a friend boops you.
- The Now visiting overlay shows the world you're in on stream, with its picture. Stream Connector only.
- A new Extras section in the chain editor: dolly shots for your VRChat camera (with a Shot of the day and of the week), saved camera paths, your eyes (even looking at your camera), reaction faces, poses with virtual trackers (couple poses too), media keys, boops for friends, and invites to a random world or the world of the day or week. [What each row does](/docs/rust-app-guide#extras)
- Viewers can ask for a dolly shot with a chat command, like `!shot`. [How to set it up](/docs/rust-app-guide#let-viewers-ask-for-a-camera-shot)
- A Hand gesture trigger runs a chain when you hold a gesture, and the gesture safeword stops everything, hands-free in VR.
- Quick picks for the OSC trigger: sit, get up, leave the ground, fall, lie down, spin, go AFK, mute, and your voice driving your toys.
- VR body tracking reads your headset from VRChat, for the poses, eye contact and sleep mode. Sleep mode notices when you fall asleep, holds a pose and can run a chain when you fall asleep and when you wake.
- Heart rate from a Bluetooth band or Pulsoid: in the chatbox with `{heart}`, on your avatar, as a chain trigger, and with a stop line that stops every device when it gets too high. [How to set it up](/docs/rust-app-guide#heart-rate)
- Send to your avatar puts the time, your CPU and RAM, and your heart rate on avatar watches and displays.
- A VRChat extras set of starter chains.
- Configuration has two tabs now. Connections holds your VRChat account, TikTok, Streamer.bot, the local API, the Joystick TV connection, Going live, and addresses and ports. Stream Toys has no Connections tab anymore.
- The new Command Log Center shows every log in one place, each with its own debug switch.
- Support has quick fixes for when VRChat doesn't do what you expect, like touches that do nothing or a friend who can't see your avatar's toggles.
- Avatar names now come from VRChat too, so an avatar with no name in its file shows its real one, and so does `{avatar}`.
- VixForge Haptics Nexus no longer shows any stream tools: no Stream Toys, overlays or local API.
- The app is version 1.0.0 now, ready for its first release, planned for January 2, 2027. It isn't out yet.

### 2026-12-19

All of this is in the test app now. None of it has been tried in OBS, on a real stream, with a real Stream Deck or with a real toy sensor yet.

- You can make the overlays your own. Change every text, the fonts and the colors, use your own pictures and GIFs, and make up to five copies of one overlay. You copy a link once, and later changes show up in OBS by themselves. Copied a link before this? Copy it one more time.
- Alerts can look different for each kind, with their own words, picture, color and time on screen. Raids have an alert and a sound now, through Streamer.bot.
- You pick which toys the Toy status overlay shows and what they're called, and Now playing can skip a player, like your browser.
- Goals and the time bank are set up on their own overlays. They count TikTok and Streamer.bot too, and each one can run a chain.
- Hidden names keeps a rude name or a troll off every overlay, and can stop them from setting off your chains.
- The Joystick TV trigger is now called Stream event, and it listens to TikTok and Streamer.bot too. A follow, a raid or a chat command from there can run a chain. The chains you have keep working.
- Every chain can have its own keyboard key. It works while you're in VRChat, and a Stream Deck can send it. [How to set it up](/docs/rust-app-guide#run-a-chain-with-a-key-or-a-stream-deck)
- Backup puts your chains, settings, overlays, sounds and pictures in one file, so you can move to another PC.
- Strongest shock on Shock Controls is a limit for every PiShock and OpenShock shock, whatever started it.
- Configuration shows the toys Intiface Central found, and lets you change addresses and ports without opening a file.
- Connections has a New Stream button that starts the counts over, because TikTok and Streamer.bot don't say when you go live.
- The TikTok username box on Configuration is gone. Nothing used it, because your gifts come in through TikFinity.
- Save Log File now hides your PiShock and TikTok names too. A log you saved before this can have your PiShock name in it.
- A security checkup: the libraries the app is built on are all up to date, and none has a known security problem.
- If someone else at home plays VRChat too, like on a Quest or another PC, the app no longer mixes up their VRChat with yours.
- Your PiShock key and OpenShock token only ever go to their own sites, even if a site sends the app somewhere else.
- Toys that can feel things can start your chains. Squeeze, press or move one, and it can drive your other devices or move something on your avatar too. It works with pressure and button sensors through Intiface Central, and with Lovense Max and Nora over Bluetooth. [How to set it up](/docs/rust-app-guide#start-a-chain-by-squeezing-a-toy)
- The 7-day trial is ready for release day. Every feature is unlocked, and after that the app goes back to the Free tier with everything you made still saved.
- Support lists every open-source library in the app, with its license.
- There are a few easter eggs for anyone who tries to break the app on purpose. They only ever show a message.
- In Haptics Nexus, a reminder could wait for a Joystick TV stream, which that app doesn't have, so it never ran. That box is gone.
- A device could keep running after a quick touch, or when you held still with the Real drive. It now stops when it should.
- Any contact or PhysBone of your avatar can drive your devices, like a boop, a headpat or a pulled leash. You pick them from a list of what your avatar has. [How to set it up](/docs/rust-app-guide#react-to-a-boop-or-a-pulled-leash)
- Chains can react to how fast something moves, not only to how deep it is. It takes an avatar uploaded with VRCFury from November 2026 or newer.
- Distances, speeds and other numbers from your avatar work as a trigger too. You say which value counts as 0% and which as 100%.
- The touch zones of your avatar are buttons in the chain editor now, so there are no names to type.
- Live touch works on avatars with Poiyomi's TPS without extra settings, and on ones with VRCFury's new names.
- On older SPS avatars, a hand that only passed by could start a touch. It now has to be really close, every time.
- There are more touch starter chains: leash, tail, ears, hair and ShockOSC zones.

### 2026-12-18

- Live reaction: when a chain you picked goes off, your webcam slams onto the stream with shakes, shouts and a slow motion replay, so viewers see it in VR and in real life. It's off every time the app starts, it never uses your microphone, and one button cuts it. [How to set it up](/docs/rust-app-guide#show-your-webcam-when-a-chain-goes-off)
- Chat commands for the overlays: viewers can spin the wheel or ask for the top tippers, and your mods can put up a screen, start a tug of war or shout someone out. Each one is off until you switch it on.
- TikTok is in: gifts, subscribers and diamond totals run your chains, and gifts, follows and chat show on your overlays. There's a set of TikTok starter chains too.
- Streamer.bot and the local API are in, with the same addresses as the Python app, so your actions and scripts keep working.
- Features: switch off what you don't use, like VRChat, toys or stream tools. The setup assistant asks about it first.
- Stream Toys is a new screen for your stream, with 18 overlays for OBS: tip jar, spin wheel, tug of war, hype meter, token rain, top tippers, chat box, interaction text, alerts, recent events, goals, time bank, toy status, touch pulse, toy reactions, now running, now playing, and stream screens. Each one has a live preview and a link to paste into OBS. Joystick TV moved here too.
- Interaction text shows your viewers what they can do right now, built from the chains you have switched on.
- Every overlay sound has its own volume and switch, and you can set your own MP3 for each one.
- Chains can print. Turn on Print in a chain to get a note for every tip, on a normal printer or a receipt printer.
- Chain messages can say who set them off: `{who}`, `{amount}`, `{item}` and `{message}` work in the chatbox, on overlays and on prints.
- Live touch pauses while a tip, command or other trigger runs your devices, then picks up where it was. There's a switch for it on Chain Controls.
- OpenShock: connect with a token from your account, and your own and shared shockers work like PiShock ones, in chains, live touch and the emergency stop. PiShock Controls is now called Shock Controls.
- The OwO vest works in chains and live touch. Before, only the test screen reached it. Sensations also reach the OwO app and the Visualizer when both are open on your PC, and the app remembers your connection.
- If you change avatars while the app is closed, it loads the one you're wearing when it starts. Before, it stayed on the last one.
- VixForge Haptics Nexus has its own ports for VRChat, the same fix as in [v7.6.4](/docs/changelog#v7-6-4).
- Licenses are ready but switched off while the app is in testing, so everything is unlocked. The Free tier, Pro and Lifetime start at release. [Pricing](/docs/pricing) has the details.
- Save Log File on Support writes the last two days to a text file you can send us, without your logins, keys or email.
- Taking prizes off the spin wheel while it's spinning no longer breaks it.
- Editing a saved chain could bring old settings back, like a chat command that stayed on Subscribers after you picked Everyone. Your changes stay now.
- The Starter Chains buttons no longer get cut off at the bottom.
- The overlays haven't been tried in OBS yet, and OpenShock, the OwO vest in chains, and printing haven't been tried with real hardware.

### 2026-12-12

- PiShock over USB: plug your hub into your PC, press Connect over USB on PiShock Controls, and its shockers get their commands over the cable. They keep working when PiShock's servers are down, and the app remembers your choice.
- Serial devices on Configuration: your own Arduino or ESP32 build, TCode strokers like OSR2 and SR6, OpenShock hubs, and the Lovense USB dongle, in chains and live touch. A new Serial section in the chain editor picks them.
- The Lovense USB dongle works with both models. It was tested with a real Hush: it pairs, shows the toy's battery, and stops on its own when a chain ends.
- Emergency Stop on PiShock Controls now stops your serial devices too.
- Joystick TV goals: tips, follows or subscriptions count toward goals you set, and a chain runs when one is reached. Viewers can type `!goal` to see how far along you are.
- Tip for time: tips add time to a bank, and chains run while time is left. Timers post a chat message or run chains every few minutes, and wait for chat to be active.
- Chat commands can have a wait per viewer, a wait for everyone, and a limit per stream.
- Chatbox messages can show your connected devices, how many there are, and your toys' battery. Insert buttons add them where your cursor is, and a preview under each message shows exactly what VRChat gets.
- Themes: follow Windows, dark, light, an accent color, or your own colors, under Configuration > Appearance.
- A fresh look: menu icons, softer panels and buttons, and clearer highlights.
- The [Rust App Guide](/docs/rust-app-guide) is new, with a picture of every screen.
- Chain steps can wait: a step's Wait is how many seconds after the chain starts it runs, so an avatar toggle can turn on near the end of a buzz.
- Starter chains read the avatar you're wearing. Finishers for big tips, goals and the time bank turn on the finish toggle near the end of the buzz: Rock-it Shaft's or Thicc Water's Shoot, or PCS's Force Orgasm. There are also build-ups for tips, an `!edge` chain with the drip on, touch reactions for boops and headpats, a chain that follows PCS's lust, `!mouth` and other position commands for RimoShop's Quick settings SPS, and stream start and end routines.
- Clear Queue, Emergency Stop and the panic hotkey turn your avatar's fluid toggles off.
- New Automations screen: an AFK helper, face automation for avatars without a face tracker, chatbox reminders, outfit presets, and a panic hotkey.
- Chatbox messages can show the song playing on your PC, your stream's uptime, and your CPU and RAM use.
- The menu is shorter: Live touch shapes and VRChat OSC moved into What does what on Support. Every screen got the new look.
- Support has PiShock troubleshooting: quick fixes for a login that isn't accepted, a shocker that doesn't react, and USB, plus a button for PiShock's own FAQ. Join Discord on Support opens again; it was refused before.
- Chain Controls has a Now running board: the chains running right now, including live touch, and the waiting chains in the order they'll run.
- TCode strokers, OpenShock hubs, sending to a PiShock over USB, and the new automations haven't been tried with real devices or in VRChat yet.

### 2026-12-11

- The Support screen is in. The guides, this page and our Discord are one click away, and Check for Updates is ready for when the new app is out.
- The same fixes as [v7.6.2](/docs/changelog#v7-6-2), for toys that drop off Intiface, Intiface closing, DG-LAB, and Stand-Alone chains that skipped GiggleTech and DG-LAB.
- The same fixes as [v7.6.3](/docs/changelog#v7-6-3), for VRChat's input controls on OSC Controls and for a PiShock login that PiShock doesn't accept. PiShock Controls then shows Login not accepted and what to do. Your PiShock username is now sent exactly as you typed it, the API key is sent the way PiShock's servers now expect, and PiShock's new device list format is read.
- Resetting an avatar no longer fills the log with warnings about VRChat's own parameters, which it can't change anyway.
- Chatbox messages: a new Chatbox screen shows your messages in turn or at random, with `{time}` and `{avatar}` filled in, and Send Now. A chain can post its own message too, with a typing bubble first if you like.
- Starter chains: add ready-made chains from Chain Controls in one click, then make them your own. Joystick TV tips at four sizes, follows, subscriptions, a `!buzz` chat command, and live touch.
- A setup assistant opens the first time you start the app. It checks VRChat, reads your avatar's touch zones, finds your devices, offers the starter chains, and ends with a short, gentle test. Open it again from Support.
- Lovense toys connect straight over your PC's Bluetooth, with nothing else to install. Add them on Configuration, then use them in chains and live touch.
- New chain sections for VRChat itself: press inputs like Jump or walking, change your avatar's size for a while, switch avatars, and take photos or change camera settings.
- Clear Queue now also drops chatbox messages that were still waiting to post.
- Chatbox, Lovense and the new VRChat sections haven't been tried in VRChat or with a real toy yet.

### 2026-12-10

- VRChat now finds the new app. After the 2026-12-06 update it still couldn't.
- Live touch works on avatars uploaded with a newer VRCFury, the same fix as [v7.6.1](/docs/changelog#v7-6-1).
- The new app now keeps its log in `saved/app.db`, like the current app, so problems after a stream can be looked into.

### 2026-12-06

- VRChat now finds the new app and knows which one it is, Stream Connector or VixForge Haptics Nexus, like the current app. Before, VRChat couldn't find it.
- PiShock Pulse can send shocks, vibrations or beeps, with Hit and Delay set in seconds, also new in [v7.6.0](/docs/changelog#v7-6-0).
- The PiShock and Intiface fixes from [v7.6.0](/docs/changelog#v7-6-0) are in the new app too, so Burst, Oscillation, Randomized wobble and Intiface Random Devices work as their settings say.
- The Joystick TV Client ID now shows as dots, so it stays off your stream. Click Show to see it.
- Fixed a stray teal bracket at the top of every screen.

### 2026-12-04

- Chains and live touch now drive Intiface toys and PiShock devices. Before, chains ran without moving them.
- DG-LAB Coyote V3, over Bluetooth or the DG-LAB relay, in chains, live touch and the Configuration screen.
- Discord presence, with the same on/off switch as the current app.
- The new app offers to bring over your chains, controls, devices and settings from the current app.
- A Stepper option for Intiface Custom mode, also new in [v7.6.0](/docs/changelog#v7-6-0).
- Checking these against the current app turned up bugs in its Clear Queue, Configuration, DG-LAB Bluetooth and Discord presence. Those fixes are in [v7.6.0](/docs/changelog#v7-6-0).

### 2026-12-01

- The Configuration screen: your logins, GiggleTech units and DG-LAB pairing.
- GiggleTech in chains and live touch.
- On a fresh start, the new app asks VRChat which avatar you're wearing, like the current app.

### 2026-11-27

- The chain editor's Intiface and OwO pages, and the pattern tables for PiShock, Intiface and OwO. Pattern edits save with the chain.
- Checking the pattern tables against the current app turned up bugs in its pattern playback, including Intiface patterns that played every step at full power. Those fixes are in [v7.6.0](/docs/changelog#v7-6-0).

### 2026-11-26

- Joystick TV support, new in the Rust app. Sign in with your Joystick TV account, and tips, follows, subscriptions and chat commands can run your chains. A few streamers are testing it next.
- Chain Controls: Import, Export and Clear Queue.
- The PiShock Controls screen: Emergency Stop, claiming shared devices, refreshing devices, and a Test button for each device.
- The chain editor's PiShock, GiggleTech and DG-LAB pages.

### 2026-11-17

- The OSC Controls screen is done: your avatar's parameters, sending, the filter manager and Save Layout.
- Chain Controls: the chain list with its groups, running a chain, the on/off switch, and delete. Chains run in the background, so a long chain doesn't freeze the window.
- The chain editor: create and edit chains, with every trigger and the steps list. Device settings come to the editor as each device is hooked into the app. Until then it keeps whatever a chain already has saved for them.
- Checking the editor against the current app turned up four bugs in its chain editor, including one that cleared a chain's PiShock or Intiface devices when you saved while they were offline. Those fixes are in [v7.6.0](/docs/changelog#v7-6-0).

### 2026-11-16

- OwO vest support, with a test screen for sensations and your sensation files.

### 2026-11-15

- Intiface Central support, checked against a live Intiface Central.
- PiShock support, including shockers shared with you.
- Avatar changes, the same way the current app does them.

### 2026-11-14

- The base of the new app: saved data, VRChat OSC, live touch shapes, chains and live touch.
