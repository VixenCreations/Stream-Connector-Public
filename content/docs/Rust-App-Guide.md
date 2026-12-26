A tour of every screen in the new Rust app, with pictures, then step-by-step tutorials for the things people set up first.

> The Rust app is still in testing, so there's nothing to download yet. The [Rust Rewrite](/docs/rust-rewrite) page shows what's done. The pictures use sample data.
>
> Testing it already? Get the newest build first. The [progress log](/docs/rust-rewrite#progress-log) lists what's new in it.
>
> Parts marked **New** are built, but they aren't in the test app yet and nobody has tried them in VRChat so far.

The menu has five groups. **Panels:** OSC Controls, Chatbox, Chain Controls, Overlays, Joystick Tools and Extras. **VRChat:** Worlds, Instance, Friends, Groups, My Stuff and Safety. **Tools:** Automations, Shock Controls, OwO Controls, Features and Command Log Center. **Configuration:** Devices, App Connections, Streamer Connections, Networking and Storage. **Help:** Support and Accessibility.

**New: right-click anything** for what you can do with it. A text box gives you Undo, Cut, Copy, Paste, Select All and Clear. A row, a card or a list item gives you its own buttons, like Edit, Test or Remove, and Copy Row. Any text, a log line or a whole log can be copied. Right-clicking a table row picks it first. Hold Shift while you right-click for the browser's own menu.

**Jump to:** [Setup assistant](#setup-assistant) · [OSC Controls](#osc-controls) · [Chatbox](#chatbox) · [Chain Controls](#chain-controls) · [Chain editor](#chain-editor) · [Devices](#devices) · [App Connections](#app-connections) · [Streamer Connections](#streamer-connections) · [Networking](#networking) · [Storage](#storage) · [Accessibility](#accessibility) · [Automations](#automations) · [Shock Controls](#shock-controls) · [OwO Controls](#owo-controls) · [VRChat pages](#vrchat-pages) · [Overlays](#overlays) · [Joystick Tools](#joystick-tools) · [Extras](#extras) · [Features](#features) · [Command Log Center](#command-log-center) · [Support](#support) · [Tutorials](#tutorials)

## Setup assistant

The setup assistant opens the first time you start the app. Open it again any time from **Support**.

![Setup assistant](/docs-images/rust/setup-assistant.png)

It walks you through seven steps, and skips the ones you don't need:

1. **Easy to read:** read aloud, Dyslexia Friendly, a font, a bigger text size, colorblind colors and high contrast, before anything else. More in [Accessibility](#accessibility).
2. **What you use:** switch on what you need, like VRChat, your toys or the stream tools. Anything marked **Network** starts off on a new install, so the app connects to nothing you didn't pick. You can change it later under [Features](#features).
3. **VRChat:** checks that VRChat and the app can talk over OSC.
4. **Your avatar:** shows the avatar you're wearing, how many OSC controls it has, and its touch zones. Live touch chains react to touches on those zones.
5. **Devices:** shows which devices are ready. **Open Devices** takes you to your device settings and your PiShock login, and **Get Intiface Central** opens its download page.
6. **Starter chains:** adds ready-made chains you can change later.
7. **Test:** sends a light buzz, 10% for 1 second, to the devices you tick. PiShock only vibrates here, and DG-LAB starts unticked.

## OSC Controls

Your avatar's parameters. Pick one, set a value and send it to VRChat.

![OSC Controls](/docs-images/rust/osc-controls.png)

- **Send** a value with the button or the Enter key. A **Timer** puts the value back to its default after that many seconds.
- **Add OSC Control** adds one parameter. **Add INT Series** adds a numbered run of integer controls in one go.
- **Filter Selected** hides the rows you picked and keeps them from coming back. **Manage Filters** opens the filter list.
- **Save Layout** saves this avatar's controls. **Save Avatar Snapshot** saves the avatar's current values now.
- Right-click a row for more. What the app is doing shows in the [Command Log Center](#command-log-center).

### Filters

Filters stop the app reacting to OSC addresses that change all the time, like face tracking. Touch addresses used for live touch always get through.

![Filter manager](/docs-images/rust/filter-manager.png)

Pick a list at the top, then add or remove entries. **Noisy** lists match exact addresses, address prefixes and VRCFury names. **Nuclear** lists match tracking addresses loosely, so they catch every variation.

## Chatbox

Messages that take turns in your VRChat chatbox.

![Chatbox](/docs-images/rust/chatbox.png)

1. Add your messages and press **Save**. Each one can be up to 144 characters and 9 lines.
2. Click into a message, then use the **Insert** buttons to add live details where your cursor is.
3. Set how long each message stays up, tick **Random order** or **Play the chatbox sound** if you like, and press **Start**.

| Insert | Adds | VRChat shows, for example |
|---|---|---|
| Next interaction | `{interaction}` | Tip 50: Good buzz |
| Interactions | `{interactions}` | Everything viewers can do right now |
| Time | `{time}` | 9:41 PM |
| Avatar | `{avatar}` | Fox |
| Devices | `{devices}` | Lush 3, OSR2, Collar |
| Device count | `{device_count}` | 3 |
| Battery | `{battery}` | Lush 3 82%, Lovense Hush 100% |
| Song | `{song}` | Artist - Song title |
| Uptime | `{uptime}` | 1h 23m |
| CPU | `{cpu}` | 27% |
| RAM | `{ram}` | 48% |

Next interaction changes each time the message shows, and both come from the chains you have switched on (see [Interaction text](#overlays)). Devices lists what's connected right now: PiShock shockers, Intiface toys, Lovense toys and serial devices. Battery covers the toys that report one, the Lovense toys. With nothing connected, both say "none". Song is whatever is playing on your PC, in a player Windows knows about, and says "none" when nothing is playing. Uptime is how long you've been live on Joystick TV, and says "none" off stream.

**New:** with the [VRChat account](#vrchat-account) signed in, four more codes work. `{world}` is the world you're in, `{world_author}` is who made it, `{instance}` is the kind of instance (Public, Friends+, Friends, Invite+, Invite or Group), and `{vrchat_online}` is how many people are in VRChat right now. `{heart}` is your [heart rate](#heart-rate). **New:** with the [VRChat log](#vrchat-log) switched on, `{people}` is how many are in your instance and `{region}` is its region, like US West or Europe.

Under each message, **VRChat shows** is exactly what the game gets, with the live details filled in. **Send Now** posts one message straight away. A chain can post its own message too (see [Chatbox](#chatbox-section) in the chain editor), and that one goes first while the cycle waits its turn.

**New: Format my messages for me.** Tick it above your messages, and the app lays them out for you. A part is one line, or the text between dividers like `|` or `┆`. A part whose details are all empty right now is left out, so you never see "Song: none". Extra spaces go, a divider left on its own goes, and a message that's too long is shortened at the end of a word, so VRChat never cuts it off in the middle. **Layout** keeps your own lines, puts every part on one line, or gives each part its own line. **Divider** picks the mark between parts that share a line. It counts for the messages your chains post too. It's on for a new setup. If you already had messages, tick it yourself.

## Chain Controls

Your saved chains. A chain is what happens when something triggers it: a tip, a touch, a click.

![Chain Controls](/docs-images/rust/chain-controls.png)

- Press a chain to run it. The switch on each card turns it on or off.
- A chain with a [keyboard key](#keyboard-key) shows it on its card, so you can run it from any program.
- Chains are grouped by avatar. A chain with OSC steps only runs on the avatar it was made for.
- **Create Chain** opens the [chain editor](#chain-editor). **Edit** and **Delete** sit on each card.
- **New:** **Copy** on a card, then **Paste** next to an avatar's name, adds a copy of that chain there. Paste as often as you like to build a long run of chains, then change each one. Copies are named "(copy)", "(copy 2)" and so on. A copy arrives switched off and without its [keyboard key](#keyboard-key), so it never runs together with the first one. Switch it on when it's ready. The avatar you're wearing gets a **Paste** too, even with no chains yet.
- **New:** **Select Chains** changes many chains at once. More in [Change many chains](#change-many-chains).
- **Export Chains** and **Import Chains** move chains between PCs or share them.
- **Clear Queue** stops the running chain and every device, drops the chains that were still waiting, and turns your avatar's fluid toggles off.
- **Pause live touch while chains run** is on at first: when a tip, command or other trigger runs your devices, live touch waits until those chains are done, then carries on.
- **Now running** shows what's going on right now. **Running** lists the chain the queue is working on, chains that run right away, and live touch chains driving your devices, each with how long it's been going. **Up next** numbers the waiting chains in the order they'll run. A chain stays under Running until its device buzz and timers finish.

### Change many chains

**New.** Press **Select Chains**, and a tick box shows on every chain. Tick the ones you want, pick a change, then press **Apply**. **Tick All** ticks every chain in the open groups.

![Change many chains](/docs-images/rust/chain-bulk.png)

| Change | What it does |
|---|---|
| Switch off, Switch on | Every ticked chain. The Free tier still runs 3 at once, so the rest stay off |
| Change strength | **Set to** gives every device part the same power. **Scale by** changes each one by a percent: 50 is half as strong, 120 a bit stronger. Live caps change with it, and a pattern keeps its shape |
| Change time | **Set to** makes every part run that many seconds, and a whole pattern last that long. **Scale by** 200 doubles every time |
| Switch device parts on or off | One kind of device in every ticked chain, like PiShock off for a calm stream. Switching on only touches chains that already have that part |
| Convert one device to another | See [Convert between devices](#convert-between-devices) |
| Copy to an avatar, Move to an avatar | Any avatar you've worn or that has chains. A copy whose name is taken gets "(copy)". Check chains with OSC steps on the new avatar, because its parameters may differ |
| Delay and queue | The delay between steps and **Queue mode**. Leave a box empty to keep each chain's own |
| Find and replace text | Words in chain names and chatbox text, and in Stream Connector printer and overlay text too. Tick **Match capitals** to replace only exact matches. Two chains never end up with the same name |
| Delete | Asks you to press again before it deletes |

- **Undo** puts back your last change, even a delete. Only the last one.
- Close the chain editor first.
- It's free on every tier.

### Convert between devices

**New.** Moved your toys from Intiface Central to the app's own Lovense connection, or swapped one device for another? Tick the chains, pick **Convert one device to another**, then **From** and **To**.

![Convert between devices](/docs-images/rust/chain-convert.png)

- The power, time, live touch shape and pattern move to the new device part. The old part is switched off, not deleted, and **Undo** puts it all back.
- **Intiface and Lovense** keep patterns both ways and find your toys by name: a Lush on Intiface becomes your Lush on Lovense. Add the toy on **Configuration** first, or the app tells you to tick it later.
- Other devices get one steady step at the pattern's strongest power, for the pattern's whole time.
- **PiShock and DG-LAB** parts come in switched off, with PiShock set to **Vibrate**. Check them in the chain editor, then switch them on.
- The message after **Apply** lists anything to check, like toys to tick.

### Starter chains

Ready-made chains for your stream. **Starter Chains** opens the list.

![Starter chains](/docs-images/rust/starter-chains.png)

Tick the ones you want and the devices to use, then press **Add Chains**. They land in your chain list like any other chain. PiShock starter chains only vibrate, DG-LAB starts unticked with a low strength cap, and you can add a thank-you message in your chatbox. There's a set for Joystick TV and one for TikTok. The TikTok ones start unticked.

The list also reads the avatar you're wearing and offers chains built for it:

![Starter chains for your avatar](/docs-images/rust/starter-chains-avatar.png)

| Set | What you get | Shows up when your avatar has |
|---|---|---|
| Finishers | Tips 300+, one of your goals reached, or the time bank running out: a buzz, with the finish toggle in its last 6 seconds | A finish toggle: Rock-it Shaft's Shoot, Thicc Water's Shoot, or PCS's Force Orgasm |
| Build-ups | Tips raise it a little, more, or all the way, then it relaxes | Rock-it Shaft's State |
| Edge with drip | `!edge` in chat: a slow 20-second buzz with the drip on and no finish | A drip toggle |
| Touch reactions | A tiny buzz when someone boops, pats or kisses you, rubs your belly, pokes an ear, or pulls your leash, tail or hair | Those touch contacts. They start unticked |
| Follow your lust | Your toys follow PCS's lust: gentle at first, full at the climax, then off | PCS |
| Positions | Viewers type `!mouth`, `!pussy`, `!ass` and the rest to move your active SPS spot | RimoShop's Quick settings SPS. They start unticked |
| Stream routines | Stream started: resets your avatar and says hello. Stream ending: fluids off, avatar reset, and a thank-you | Always offered. They start unticked |

**New:** the **VRChat extras** set shows off the [Extras](#extras) section and the new triggers. They all start unticked.

| Starter | What it does |
|---|---|
| Viewer camera shot | Viewers type `!shot`, and your VRChat camera flies a random dolly shot around you. Stream Connector only |
| Shot of the day | One dolly shot that stays the same all day. Press it, or give it a trigger of your own |
| Peace sign smile | Hold a peace sign for a second and your avatar smiles, on avatars that take VRChat's face tracking |
| Your voice drives your toys | Your toys follow how loud you talk in VRChat while the chain is on |
| World of the day | VRChat invites you to one random world, the same all day |
| Thanks for the boop | When a friend boops you, your chatbox thanks them by name |
| Say where you are | When you join a world, your chatbox says which one and who made it |
| Racing heart | When your heart rate passes 130, your chatbox says so |

## Chain editor

Every chain has a list of sections on the left. **Settings** and **Steps** are always there. Each device or VRChat section has an **Enable** box, and only what you enable runs. Press **Save Chain** when you're done.

### Settings

![Chain editor: Settings](/docs-images/rust/chain-editor-settings.png)

Name the chain and pick its **Trigger**:

| Trigger | The chain runs when |
|---|---|
| Click to run | You press it |
| Stream event | Something happens on your stream, like a tip, a follow, a raid or a chat command |
| TikTok gift | Someone sends the gift you named, or any gift if you leave it empty. You can also set how many it takes, what one has to be worth, and whether only subscribers or moderators count |
| TikTok subscriber | Someone new subscribes on TikTok |
| TikTok diamond total | The gifts you've got since the app opened add up to your number. It runs once |
| SPS touch | Someone touches a [zone of your avatar](#sps-touch) in VRChat |
| OSC parameter or toy sensor | A [contact, PhysBone or other value](#osc-parameter-or-toy-sensor) of your avatar changes, or you squeeze, press or move a [toy that can feel it](#toy-sensors) |
| Random | You press it. It then plays its steps in a shuffled order with random waits, once or over and over |
| Hand gesture | You make a [hand gesture](#hand-gesture) in VRChat and hold it |
| VRChat event | You join a world, someone joins or leaves your instance, a friend boops you, and more. See [VRChat event](#vrchat-event) |

**Hand gesture** and **VRChat event** are new.

**Queue mode** waits for the chain before it to finish. **Priority** decides which waiting chain goes first: a lower number runs first. **Reset before** and **Reset after** put every OSC value back to its default around the chain.

#### Stream event

Pick where it comes **From**, then the **Event**:

| From | Events |
|---|---|
| Joystick TV | Tips, follows, subscriptions, chat commands, [your goals](#goals-and-time-bank), the time bank, timers, and Joystick TV's own tip goals, milestones, wheel spins, subathons, stream start and stream end |
| TikTok | Gifts, follows, subscriptions and chat commands. **New:** likes, shares, viewers joining, a viewer's first message or gift, emotes, treasure chests, questions, battles, super fans, a number of viewers, and your stream ending |
| Streamer.bot | Cheers, Super Chats and Kicks, follows, subscriptions, raids and chat commands |
| Anywhere | Any of your connections, plus your goals and the time bank |

- For a tip or a gift, set the smallest and largest amount, or name one tip menu item or gift. For a raid, set the smallest number of viewers.
- **New:** **Likes** counts the taps from all your viewers together and runs each time it reaches **Taps**, 100 if you leave it empty. **Viewers reach a number** runs once a stream. **A viewer's first message or gift** runs once for each viewer in a stream.
- **Wait per viewer**, **Wait for everyone** and **Uses per stream** hold it back when it gets busy. They work for tips, follows, subscriptions and raids too.
- For a chat command, you also pick who can use it. You, the streamer, are never held back.

#### SPS touch

![Chain editor: SPS touch](/docs-images/rust/chain-editor-touch.png)

Your devices react to touches on your avatar's SPS zones. Every version of SPS works, and so do Poiyomi's TPS and PCS.

- **Mode:** Continuous follows the touch. Threshold runs the whole chain once for each touch.
- **Watch contacts** is who and what counts. Hover over a name to see what it means. The ones ticked at first are right for most people: other people's hands and parts.
- **Watch how fast it moves** reacts to speed instead of depth. It takes an avatar uploaded with VRCFury from November 2026 or newer.
- **Zones on this avatar:** press one or more to only react to those. With none pressed, all of them count.
- **Drive:** Real follows your thrusting and stops when you hold still. Depth follows how deep it is.

#### OSC parameter or toy sensor

![Chain editor: OSC parameter](/docs-images/rust/chain-editor-parameter.png)

Your devices react to any contact, PhysBone or other value of your avatar, or to a [toy sensor](#toy-sensors). Click a **Parameter** box to pick one: what your avatar has comes first, each with a short label.

- **Continuous** follows the value for as long as it lasts. **Threshold** runs the whole chain once when it gets to **Fire at**.
- **Zero at** and **Full at** are the values that count as 0% and 100%. Leave them at 0 and 1 for a normal contact. For something in metres, like a distance, you can swap them, so closer means stronger.
- **New:** the **Quick picks** buttons add a row for something VRChat tells the app by itself: you sit in a seat or get up, leave the ground, fall fast, lie down, spin right or left, go AFK, or mute or unmute your mic. **Your voice drives your toys** follows how loud you talk.

#### Hand gesture

![Chain editor: Hand gesture](/docs-images/rust/chain-editor-gesture.png)

**New.** Pick the **Gesture** (Fist, Open hand, Point, Victory, Rock and roll, Finger gun or Thumbs up), the **Hand** (both, either, left or right) and how long to **Hold** it, from 0.3 to 10 seconds. The chain runs once each time you make the gesture and hold it. It works on every avatar, because VRChat sends your gestures itself.

#### VRChat event

**New.** Pick the **Event**.

- With the [VRChat log](#vrchat-log) switched on: **You join a world**, **Someone joins your instance**, **Someone leaves your instance**, **Someone drops a sticker**, **You take a VRChat photo**, **A portal opens**, **A vote kick starts** and **Your instance is about to reset**. Your own join never starts a chain.
- With the [VRChat account](#vrchat-account) signed in: **A friend boops you**, **A friend comes online**, **Someone invites you**, **Someone asks you for an invite** and **Someone sends you a friend request**. **You join a world** works here too.

`{who}` is the person's name. For joins and leaves, `{amount}` is how many are in your instance, and for a reset it's the minutes left.

#### Keyboard key

Press the box next to **Keyboard key**, then the key you want. It runs the chain from any program, also while you're in VRChat, and a Stream Deck button can send it too.

- F13 to F24 work alone. Your keyboard doesn't have them, so they're great for a Stream Deck.
- F1 to F12 and the number pad need Ctrl or Alt. Letters and numbers need two of Ctrl, Alt and Shift. That way, normal typing never sets anything off.
- The app asks Windows for the keys you picked and nothing else, so it doesn't see what you type.

### Steps

![Chain editor: Steps](/docs-images/rust/chain-editor-steps.png)

The OSC values this chain sends. Tick the ones to use, then set each **Value** and **Timer** (seconds before the value resets, 0 keeps it). **Wait** is how many seconds after the chain starts the step runs. Device buzzes start with the chain, so on a 20-second buzz a Wait of 14 fires the step near the end. A step marked **not on this avatar** belongs to another avatar and is kept when you save.

### PiShock

![Chain editor: PiShock](/docs-images/rust/chain-editor-pishock.png)

PiShock and OpenShock shockers, side by side. Tick your devices, pick a **Mode** (Vibrate, Shock, Beep, Pulse, Randomized wobble, Burst, Oscillation, Pattern or Rage), and set **Intensity** and **Duration**. **Stand-Alone** runs PiShock on its own with no OSC steps, and **Random Devices** fires a random number of the devices you ticked. For live touch, pick a **Shape** and whether a touch **Sends** a vibration or a shock.

Read **Where to put it** before you use shock: never across the chest, the throat or the head.

### Intiface

![Chain editor: Intiface](/docs-images/rust/chain-editor-intiface.png)

Your Intiface Central toys, with each motor listed. Pick the motors and a mode, and set **Max %** and **Interval**. **Rescan** picks up toys you turned on after the app started. **Mode** at the bottom runs every device its own way (**Per-device**) or plays a pattern.

### OwO

![Chain editor: OwO](/docs-images/rust/chain-editor-owo.png)

**Template** plays one of your saved sensation files. **Pattern** plays a step list you build here. **Queue with chain** waits for this chain's turn.

### GiggleTech

![Chain editor: GiggleTech](/docs-images/rust/chain-editor-giggletech.png)

Tick your units and set **Power**, **Live cap** and **Seconds**, plus a live touch **Shape**.

### DG-LAB

![Chain editor: DG-LAB](/docs-images/rust/chain-editor-dg-lab.png)

Pick channel A, B or both, and set **Power**, **Strength cap** (0 to 200), **Frequency** and **Seconds**. Your Coyote's own strength limit always wins.

### Lovense

![Chain editor: Lovense](/docs-images/rust/chain-editor-lovense.png)

Tick the toys connected over your PC's Bluetooth. **Mode** picks how they run:

- **Steady:** one **Power** for a number of **Seconds**.
- **New:** **Pattern** plays a list of steps, each with its own **Power**, **Seconds** and **Pause**, a rest with the toys off before the next step. **Up** moves a step earlier, **Copy** adds a copy right after it, and **Add step** copies the last one. A pattern holds up to 64 steps.

**Live cap** is the most a live VRChat touch may drive them. Live touch chains follow the touch, so their mode is greyed out. Every motor on a toy runs at the same power.

### Serial

![Chain editor: Serial](/docs-images/rust/chain-editor-serial.png)

Drives the devices on a USB cable that you added under [Configuration](#serial-devices): your own builds, TCode strokers, OpenShock shockers and toys on the Lovense USB dongle. Set **Power**, **Live cap** and **Seconds**. An OpenShock shocker uses the mode and the max % you set for it. A TCode stroker on an L or R axis strokes faster at higher power, and follows the touch when live.

<a id="chatbox-section"></a>

### Chatbox

![Chain editor: Chatbox](/docs-images/rust/chain-editor-chatbox.png)

Posts a message in your chatbox when the chain runs. The same **Insert** buttons add the time, your avatar, your devices or their battery, and **VRChat shows** previews it. **Who**, **Amount**, **Item** and **Message** fill in what set the chain off, so a tip can be thanked by name. **Show typing first** shows your typing bubble for a few seconds before it posts. A chain can be just a message, with no steps or devices.

### Print

![Chain editor: Print](/docs-images/rust/chain-editor-print.png)

Prints a note when the chain runs. Type the text and use the **Insert** buttons for who set it off, the amount and the message. Printing is off until you turn it on under [Stream Toys](#printer).

### Overlay

![Chain editor: Overlay](/docs-images/rust/chain-editor-overlay.png)

Shows a message in the Alerts overlay when the chain runs.

### Spin Wheel

![Chain editor: Spin Wheel](/docs-images/rust/chain-editor-spin-wheel.png)

Spins the wheel when the chain runs. The prizes are on [Overlays](#overlays), under Spin wheel. The chain doesn't wait for the wheel: the prize runs its own chain when it stops.

### Inputs

![Chain editor: Inputs](/docs-images/rust/chain-editor-inputs.png)

Presses VRChat inputs like Jump, Run or walking. Each row has a **Value**, a **Start** time and a **Hold** time, and rows that overlap run together. **Try It** sends them now without saving. Take care with Voice and Panic Button, which the list marks as careful.

### Avatar Size

![Chain editor: Avatar Size](/docs-images/rust/chain-editor-avatar-size.png)

Changes your avatar's size: a multiple of your size, an exact eye height, or the largest or smallest the world allows. **Change over** grows or shrinks you smoothly, and **Back after** returns you to your size (0 keeps the new size). Clear Queue and closing the app also put you back.

### Avatar Switch

![Chain editor: Avatar Switch](/docs-images/rust/chain-editor-avatar-switch.png)

Switches you to another avatar. Pick one you've worn or paste an avatar ID. VRChat only switches to avatars you uploaded, bought, favorited or wore recently. With more than one, each run picks at random. **Back after** switches you back, and the app waits at least 10 seconds between switches so a burst of events can't keep swapping you.

### Camera

![Chain editor: Camera](/docs-images/rust/chain-editor-camera.png)

Takes photos and changes camera settings in VRChat. Rows run at their start times, so you can zoom in, take a photo and zoom back out. Open your camera in VRChat first. The dolly needs VRC+.

### Extras

![Chain editor: Extras](/docs-images/rust/chain-editor-extras.png)

**New.** VRChat extras that run with the chain. Tick **Enable**, press **Add Row**, and pick **What** each row does. **Start (s)** is when it runs, from 0 to 120 seconds after the chain starts, and **For (s)** is how long it lasts, from 1 to 60 seconds. A chain can have up to 20 rows.

| Row | What it does |
|---|---|
| Dolly shot | Flies your VRChat camera around you: an orbit, a half orbit in front, a slow push in, a pull out, a crane up or a spiral. Or a new random shot each time, the Shot of the day, the Shot of the week, or a path you kept under [Camera paths](#camera-paths). Open your camera first; the dolly needs VRC+ |
| Eyes | Closes your eyes or half closes them, looks up, down, left or right, rolls them up, goes cross-eyed, or looks at your VRChat camera. Looking at the camera needs [VR body tracking](#vr-body-and-sleep-mode) |
| Face | A reaction face: smile, big grin, pout, kiss, tongue out, surprised, angry, sad, wink or dazed. It works on avatars that take VRChat's face tracking |
| Pose | Virtual trackers hold you in a pose, like kneeling, sitting cross-legged, on all fours or lying on your side. The couple poses come in halves, like sit on their lap and be the lap, and each of you picks your own half in your own app. Needs [VR body tracking](#vr-body-and-sleep-mode) |
| Media key | Play, pause, next or previous track, in the player on your PC |
| Boop a friend | Sends a friend a boop with the emoji you pick. **Load Friends** lists your friends who are online. Needs the [VRChat account](#vrchat-account) |
| Invite me to a world | VRChat sends you an invite to a random world, the World of the day, the World of the week, or a world you pick by its ID. Needs the VRChat account |
| Set my VRChat status | Join me, Online, Ask me or Do not disturb, for example Do not disturb when a chain starts your stream. At most once a minute. Needs the [VRChat account](#vrchat-account) |

Clear Queue opens your eyes, puts your face back and stops the pose.

**Viewers can ask for a shot.** Give a chain a chat command with the [Stream event](#stream-event) trigger and add a Dolly shot row. The **Viewer camera shot** [starter chain](#starter-chains) is one, with `!shot`.

## Devices

Your devices and toys, all on one page under **Configuration** in the menu. Each one shows up once its switch in [Features](#features) is on.

![Devices](/docs-images/rust/configuration.png)

- **PiShock:** your username and API key (you'll find the key in your PiShock account settings), and the shockers on your account. Test them and set the strongest shock under [Shock Controls](#shock-controls).
- **DG-LAB:** pair your Coyote V3 here.
- **GiggleTech:** add each unit with its IP address. **Power** is a ceiling on the motor, and **Start** is the smallest value that gets it moving. **Test** runs the selected unit at 60% for one second.
- **Lovense:** tick **Use Lovense over Bluetooth**, switch your toy on, press **Scan** and add it. A toy talks to one app at a time, so disconnect it in Intiface Central or the Lovense app first. If it still won't connect, see [Toys not connecting](#toys-not-connecting-lovense-intiface-and-bluetooth).

### Serial devices

Devices on a USB cable, no Intiface Central needed. Tick **Use serial devices**, pick a kind and press **Add**, then fill in its settings and press **Save**.

![Serial device editor](/docs-images/rust/serial-device-editor.png)

| Kind | What you set |
|---|---|
| Custom serial device | Port, speed, an **On line** like `V{percent}` and an **Off line**. Placeholders: `{percent}` (0 to 100), `{level}` (0.000 to 1.000), `{byte}` (0 to 255) and `{duration_ms}` |
| TCode stroker | Port, speed (most use 115200), the **Axis** (L0 is the main stroke, V0 and V1 vibrate) and the stroke's low and high ends |
| OpenShock hub | Port, the shocker's **model** and **ID** as set in OpenShock, the **Mode** (vibrate, shock or sound) and **Max %**. Add one entry per shocker; they can share a hub |
| Lovense USB dongle | Nothing. Plug in the dongle and switch your toy on, and it pairs with the first toy it finds. Both dongle models work |

**Show Ports** lists the USB serial ports on your PC, with a guess at what each one is and whether something is already using it. **Test** runs a device at 50% for a second and a half. An OpenShock shocker always vibrates on Test, whatever its mode.

### Toy sensors

![Toy sensors](/docs-images/rust/toy-sensors.png)

Some toys can feel things. Tick **Read toy sensors**, and a squeeze, a press or a movement can start a chain, drive your other devices, or move something on your avatar.

- **Through Intiface Central:** toys with a pressure or button sensor, like the kGoal Boost.
- **Over Bluetooth:** Lovense Max and Nora feel when you move them. While the toy's own motor runs, its movement counts as zero, so it can't set itself off.
- The bar shows what the toy feels right now. **Copy Address** is for using it in a chain: [here's how](#start-a-chain-by-squeezing-a-toy).
- **Avatar parameter** sends the sensor to your avatar too, from 0 to 1. Type the parameter's name, or leave it empty.

### Heart rate

![Heart rate](/docs-images/rust/heart-rate.png)

**New.** Your heart rate from a Bluetooth band, or from Pulsoid for watches and phones. Pick where it comes from first.

- **A Bluetooth band:** put it on, press **Scan**, pick your band and press **Use This One**. The app only ever connects to the band you picked. **Forget** stops using it.
- **Pulsoid:** press **Get a Token** and make one with heart rate access on Pulsoid's page, then paste it and press **Save**. Pulsoid makes tokens on its paid plan or its trial. The token stays hidden, so it doesn't show on stream.
- **Stop line (bpm):** every device stops when your heart rate gets this high, and stays stopped until it drops 10 below. Leave it empty for no stop line.

Use `{heart}` in the [chatbox](#chatbox), send it to your avatar with **Send to your avatar** on [Automations](#automations), or start a chain from it: pick the **OSC parameter or toy sensor** trigger and use `/toys/heart/bpm`. It reads 0 to 1, where 1 is 200 beats a minute.

## App Connections

VRChat, Discord and Intiface. Each one starts only when its switch in [Features](#features) is on.

![App Connections](/docs-images/rust/connections.png)

- **VRChat account:** **New.** [See below](#vrchat-account).
- **Discord Rich Presence:** shows what you're running on your Discord profile. It needs the Discord desktop app.
- **Intiface:** shows whether the app reaches Intiface Central and which toys it found. **Rescan** looks for toys you just switched on.

### VRChat account

**New.** Sign in to VRChat to show your world in the chatbox and on stream, run chains when you join a world or a friend boops you, boop friends, and get invites to random worlds.

**Read this first: VRChat's rules don't allow this.** This app is not made, approved or supported by VRChat, and VRChat has no other way for it to sign in, so signing in means typing your VRChat login into the app:

- [VRChat Creator Guidelines, section "API Usage / Bots"](https://hello.vrchat.com/creator-guidelines#api-usage): apps must not ask you for your VRChat login, and must never ask for or keep your username, password or session. VRChat says it will moderate the app's maker and everyone who uses an app that breaks these rules.
- [VRChat Terms of Service](https://hello.vrchat.com/legal), section 13.2 "Prohibited Conduct", items i and j: no getting around VRChat's security features, and no reaching VRChat through tools it doesn't provide.

**Signing in can get your VRChat account moderated, up to a ban, and that risk is yours.** The sign-in boxes stay locked until you tick that you accept it.

1. Switch on **VRChat account** under [Features](#features).
2. On **App Connections**, read the warning and tick **I've read this and accept the risk to my VRChat account**. It's unticked again every time the app starts.
3. Type your VRChat email or username and your password, and press **Sign In**. The password goes straight to VRChat once, and the app never saves it or writes it to the log.
4. If VRChat asks for a two-factor code, the panel shows a **Code** box. Type the code from your authenticator app or your email, or a recovery code, and press **Verify**. The code goes to VRChat and is never saved.
5. Once you're in, the panel shows the world you're in, its picture, who made it and the kind of instance.

The saved sign-in stays on this PC, encrypted so only your Windows user can read it, and never goes into a backup. There's no Windows sign-in. **Sign Out** ends it.

## Streamer Connections

TikTok, Streamer.bot and Joystick TV, in Stream Connector only. Each one starts only when its switch in [Features](#features) is on. What comes in, and which chains it ran, shows in the [Command Log Center](#command-log-center).

![Streamer Connections](/docs-images/rust/streamer-connections.png)

- **TikTok:** open the TikFinity app on this PC and connect it to your LIVE. This app finds it by itself. Gifts count as tips on your overlays, one token for each coin. **Send a Test Gift** acts like a viewer sent one, so it runs your chains for real.
- **Streamer.bot:** start its WebSocket server, and its actions run the chain with the same name. The [Streamer.bot guide](/docs/stream-connector-dev-guide-streamer-bot) has the ready-made actions. Follows, subs, raids, cheers and Super Chats show on your overlays too, and can start a chain with the [Stream event](#stream-event) trigger.
- **Joystick TV:** press **Connect** and sign in. The Client ID is already filled in for the Stream Connector bot and stays hidden, so it doesn't show on stream.
- **Going live:** **New Stream** starts the totals and the uses per stream over. TikTok and Streamer.bot don't say when you go live, so press it then. Joystick TV does it by itself.

## Networking

The local API, and the addresses and ports the app uses.

![Networking](/docs-images/rust/networking.png)

- **Local API:** other programs on your PC can run your chains. The [External API guide](/docs/stream-connector-dev-guide-external-api) shows how. If the Python app is open too, it holds these addresses, so close it first.

### Addresses and ports

At the bottom of the Networking page. For when something runs on another PC or uses another port, like Intiface Central, TikFinity, Streamer.bot or VRChat's OSC. Most people never need it. A change counts the next time you open the app.

## Storage

**New.** Where the app keeps its picture cache, backups and log files, and where it saves pictures from VRChat.

![Storage](/docs-images/rust/storage.png)

- **VRChat picture cache:** each picture a VRChat page shows is kept on your PC, so the page opens fast next time. Pick how much space it may use, or press **Clear Cache** to start over.
- **Choose Folder** keeps the picture cache, your backups or your log files somewhere else, like another drive. **Use the Usual Place** puts it back. Your settings and chains always stay in the app's own folder.
- **Save pictures from VRChat** saves stickers, prints, emoji and photos from your instance by themselves, in a folder for each month. Pick a folder for each kind, then switch it on. It needs VRChat started with the launch option `--enable-sdk-log-levels` (in Steam: right-click VRChat, Properties, Launch Options) and the [VRChat log](#vrchat-log) switched on. Stickers, prints and emoji also need your [VRChat account](#vrchat-account) signed in.
- What you save is for you. Stickers, prints and emoji belong to the people who made them.

## Accessibility

How the app looks, and options that make it easier to read and use. Open **Accessibility** at the bottom of the menu, under **Help**. The setup assistant asks about it first too.

### Appearance

Pick how the app looks. It's at the top of the Accessibility page.

![Appearance](/docs-images/rust/appearance.png)

- **Theme:** Follow Windows switches between dark and light with your Windows setting. Or pick Dark, Light, or Custom colors.
- **Accent:** a color for the buttons and highlights.
- **Custom colors:** pick your own background, panels, fields, text, buttons and accent. Button text turns dark or light by itself so it stays readable.
- **Show icons in the menu** turns the icons on or off, in the menu, beside each screen's title and in the chain editor. **Reset to Default** goes back to the start.

![Chatbox in light mode](/docs-images/rust/chatbox-light.png)

### Reading, colors and movement

Have the app read to you, and make the text easier to read and see.

![Accessibility](/docs-images/rust/accessibility.png)

- **Read aloud:** tick **Read out what the mouse points at**, then point at a button, a box or some text. After a moment the app reads it, with its tip. It can also read where the keyboard is and the messages that pop up. Pick the voice, speed and volume, and press **Esc** to stop. It uses the voices on your PC, so nothing goes online. Windows Settings, Time and language, Speech adds more voices. **New:** tick **Only read while Ctrl is held** to keep it quiet until you want it, or **Read text I highlight** to hear any text you select.
- **Dyslexia Friendly** sets Verdana, more space between letters, words and lines, text lined up on the left, a cream tint and a clear outline. Change any of it afterwards.
- **New:** **Low Vision** sets bigger text, high contrast, bolder text, bigger buttons, a clear outline and shapes as well as colors.
- **New:** **Colorblind colors** gives on, waiting and off colors you can tell apart. Pick green-weak, red-weak or blue-yellow, or **No colors** for a grey app. **Shapes as well as colors** adds a tick, a circle or a cross to each status and message, and underlines links. The overlays in OBS keep their own colors.
- **New:** **High contrast**, **Bolder text** and **Bigger buttons and boxes** make everything easier to see and to hit.
- **Font:** OpenDyslexic comes with the app. Verdana and Tahoma are on every Windows PC, and **Another font on this PC** takes any font you've installed, like Lexend.
- **Text size** makes the whole app bigger, buttons too.
- **Reading tint** puts a soft color over the app. The **Reading ruler** dims everything above and below your mouse, so you keep your place.
- **Less movement** stops the app's animations, and **Clear focus outline** shows where the keyboard is. The overlays have their own **Less movement** switch. **New:** **Keep pop-up messages for** sets how long messages stay, and pointing at one keeps it open.

![Dyslexia Friendly with OpenDyslexic](/docs-images/rust/dyslexia-friendly.png)

![Low Vision with green-weak colors](/docs-images/rust/low-vision.png)

## Automations

Helpers that run on their own.

![Automations](/docs-images/rust/automations.png)

- **AFK helper:** when VRChat marks you AFK, it can stop your toys and chains, pauses the chatbox cycle and posts your AFK message. When you're back it posts your back message and picks the cycle up again. Chains can still run while you're AFK.
- **Face automation:** no face tracker? On avatars with face tracking parameters, the app blinks naturally, moves the eyes, opens the mouth with your voice, and holds a resting smile you set. Leave it off if you use a real face tracker.
- **Reminders:** chatbox lines that post every few minutes, like "Drink some water!". Tick **Only while I'm live on Joystick TV** to skip them off stream, and press **Save Reminders**.
- **Outfit presets:** type a name and press **Save Current Outfit** to keep what this avatar is wearing. **Apply** puts it back on, and **Make Chain** turns it into a chain you can give a chat command.
- **Panic hotkey:** one key that stops every device (PiShock, USB and serial ones too), turns fluid toggles off and clears the queue, even when the app is in the background. It starts on, set to Ctrl + Shift + F12; pick another key if a program already uses that one. **Try It Now** runs it straight away.
- **Gesture safeword:** **New.** A hands-free stop for VR. Tick **Turn on the gesture safeword**, pick the hand, the gesture and how long to hold it. Holding it does the same as the panic hotkey. It's off at first, and set to Rock and roll with both hands for 2 seconds: pick a gesture you never make by accident.
- **VR body and sleep mode:** **New.** [See below](#vr-body-and-sleep-mode).
- **Send to your avatar:** **New.** For avatar watches and displays. Type the name of your avatar's parameter next to each value you want: the hour, the minute, your CPU, your RAM, your heart rate, and your heart rate from 0 to 1. Set **Every (s)**, from 1 to 60, and tick **Send these to my avatar**.

### VR body and sleep mode

![Automations: gesture safeword, VR body and sleep mode, Send to your avatar](/docs-images/rust/automations-vr.png)

**New.** The app reads where your headset is from VRChat. It can pose your avatar with virtual trackers, keep your eyes on your camera, and notice when you fall asleep.

1. Switch on **VR body tracking** under [Features](#features). VRChat asks you once to allow it. If nothing arrives, turn OSC off and on again in VRChat.
2. Type **Your real height (cm)**: your own height, not your avatar's.
3. To set up the poses once, stand straight in VR and press **Calibrate**. Then open VRChat's Quick Menu and calibrate full body while the app holds the standing pose for a minute. VRChat counts the app's trackers like real ones.
4. Pick a pose and press **Try Pose**. Sit or lie the way the pose shows: your head and hands stay yours, and the app moves your hips, chest, knees and feet.

**Sleep mode:** tick **Turn on sleep mode**, and set **After (min)** to how many minutes your headset has to hold still. Pick a **Pose while asleep**, a **Chain when you fall asleep** and a **Chain when you wake**, if you like.

### Camera paths

**New.** Dolly shots for your VRChat camera. Open your camera first; the dolly needs VRC+.

- **Play Shot** tries a shot the app makes, for the seconds you set.
- To keep a path you made in VRChat, export it there, pick the file, give it a name and press **Keep This Path**. VRChat saves exports in Documents, VRChat, CameraPaths.
- **Saved paths** lists the ones you kept, up to 30. Play or delete them here, or play one from a chain with a Dolly shot row in [Extras](#extras).

## Shock Controls

Your PiShock and OpenShock shockers, a quick test for each, and the emergency stop.

![Shock Controls](/docs-images/rust/shock-controls.png)

- **PiShock** shows whether you're signed in. Your login lives under [Devices](#devices).
- **OpenShock:** paste a token from openshock.app and press **Connect**. You don't need a PiShock account for it. If you run your own OpenShock server, its address goes under **Advanced**. **Disconnect** stops your shockers, then forgets the token.
- **Strongest shock** is a limit for every PiShock and OpenShock shock, whatever started it: a chain, live touch, a wheel prize, a viewer or a test. At 0 there are no shocks at all. Vibrations and beeps stay as they are. Boards under [Serial devices](#serial-devices) have their own limit.
- **Shockers** lists your own and shared shockers. **Test** sends a 3-second vibration at 50%. To add a shocker someone shared with you, paste its share code and press **Claim Shared Devices**.
- **USB hub:** plug your hub into your PC with a USB data cable and press **Connect over USB**. While it's connected, commands for its shockers go over the cable instead of PiShock's servers, and those shockers get a USB tag in the list. The card shows the hub, its firmware, Wi-Fi network, server connection and shockers. The app remembers your choice next time.
- **Emergency Stop** stops every PiShock, OpenShock and serial device at once, including over USB, even when PiShock's servers are down. It also turns your avatar's fluid toggles off.

## OwO Controls

Connect to the OwO app, play your sensation files and try the vest.

![OwO Controls](/docs-images/rust/owo-controls.png)

Press **Start** to connect, then pick Stream Connector in the OwO app or the Visualizer. Both can be open on the same PC. Leave **App address** empty to find the OwO app on your network, or type its address. The app remembers the connection, and starts it by itself when one of your chains uses the vest. **Sensation files** lists the files in your `saved/controls/owo` folder, each with a **Play** button. **Test sensation** lets you pick muscles and set intensity, length and frequency, and **Pattern** runs a step list.

## VRChat pages

**New.** Six pages under **VRChat** in the menu, in both apps. They use your [VRChat account](#vrchat-account), and Instance also uses the [VRChat log](#vrchat-log). Right-click a world, a person or a row for more. The app asks VRChat at most once every second and a half, waits longer when VRChat asks it to slow down, and a page that refreshes by itself does it once a minute at most. Long lists come one page at a time, so they can take a moment.

### Worlds

![Worlds](/docs-images/rust/vrchat-worlds.png)

Search every world by name, or look at **VRChat's own lists**, **Popular right now**, **Featured**, your recent worlds, your favorites, **Worlds I made**, **Worlds I liked**, **Worlds I disliked**, or **My list**, your own list kept in this app.

**VRChat's own lists** are the rows of VRChat's world menu, like Spotlight and Trending, as VRChat sends them. Pick one from the list next to it. Your AI, tag and platform filters still apply.

- **Filters:** sort (18 ways, like Popular, Trending, Hottest, Newest public and Shuffle, and Exact name or Name contains when you search), order, the platform a world must work on (PC, Quest and Android, or iPhone and iPad), a platform to leave out, and featured only.
- **Leave out Community Labs** shows only worlds VRChat has approved, **Close matches too** finds names spelled a little differently from what you typed, and **Hide worlds I disliked** leaves out the worlds you rated Dislike.
- **AI:** what the world's author says about AI: **No AI**, **AI assets**, **AI code**, **AI other**, **Uses AI** (any kind), or **AI not declared**. Worlds uploaded with the current VRChat SDK always say. The app shows the author's words as they are.
- **Content warnings** and **world features:** click a chip once for must have, again for leave out, and a third time for any.
- **Author tags** a world must have, and any tags to leave out, separated by commas.

Click a world for its details: its picture, description, how AI was used, its tags, how many are there, capacity, favorites, visits, platforms and dates. **Invite Me There** makes a new instance and sends you an invite. **Favorite**, **Save to My List** and **Copy Link** are there too, and on right-click. **Find Instances** (**Find Open Instances** on right-click) shows the open instances of the world on Instance.

![World details](/docs-images/rust/vrchat-world-details.png)

#### Like and dislike

Rate a world the way VRChat does: right-click it and pick **Like** or **Dislike**, or use **Your rating** in its details, or on Instance for the world you're in. Click your rating again to take it back. A world you rated shows **Liked** or **Disliked** on its card.

VRChat has no list of the worlds you rated, so **Worlds I liked** and **Worlds I disliked** show the worlds you rated in this app. When you open a world here, the app asks VRChat for your rating, so a rating you gave in VRChat shows up too. Only you can rate: no chain, chat command or viewer rates a world for you.

### Instance

![Instance](/docs-images/rust/vrchat-instance.png)

- **Here now:** your world, its type, its region and how long you've been there. Signed in, it adds how many are there out of the most it holds, the queue, your friends there, and **Your rating** with **Like** and **Dislike** for the world.
- **People here:** everyone in your instance, from the VRChat log. Click a person for their profile, or right-click for a note, **Block**, **Mute**, **Mute chat**, **Hide avatar** and more. Names stay in the app's memory and never go into its log.
- **Stickers:** who dropped a sticker, and when.
- **Find an instance:** open instances you can join, from VRChat. **VRChat's picks** takes a world (its ID or link, or **Use This World**), a category, vibes, a region, a platform, an order (Most people, Most active, Best match or Random), how many people, and **Group instances only** or **Trending worlds only**. VRChat picks them in a new order each time. **Busiest right now** is VRChat's list of the fullest instances, with no filters. Click an instance to get an invite to it, or right-click it for the world, more instances of that world, and its link. Each search asks VRChat once.
- **Host an event:** pick a world, who can join (Public, Friends+, Friends, Invite+ or Invite) and the region, then press **Create and Invite Me**.

### Friends

![Friends](/docs-images/rust/vrchat-friends.png)

Your whole friends list, online and offline. **New:** click a list's name to open or close it. The lists start closed, only the ones you open load from VRChat, and the app remembers which ones you left open. Type in **Find a friend** to find someone in the open lists, and sort them by **Name**, **Status** or **Last seen**.

- **In a world** and **On the website or the app:** your friends who are on now, their status and where they are. Click one for their profile. Right-click to **Join** when their instance lets you, **Request Invite**, **Invite to Where I Am**, **Boop**, add a note, block or mute.
- **Invites and requests:** **Join** an invite, **Invite** someone who asked, **Accept** a friend request, or **Hide** it.
- **Offline:** everyone else, with the day they were last on. The app loads this list again every 10 minutes at most, or when you press **Refresh**.
- **New:** a profile shows their banner and icon, status, trust rank, platform, languages, badges, bio and links, where they are with **Join** and **World Details**, their groups, and for a friend, the friends you share. A link is copied when you click it; the app never opens it.

### Groups

![Groups](/docs-images/rust/vrchat-groups.png)

Your groups. Click one for its announcement, its posts, its next event and the group instances you can join. **Events** lists the events you follow and VRChat's featured ones.

### My Stuff

![My Stuff](/docs-images/rust/vrchat-my-stuff.png)

- **My avatars:** private and public. Click one to wear it. The app sends it over OSC, so VRChat needs OSC on.
- **Favorites:** your VRChat favorite groups for worlds, avatars and friends, with the names you gave them, how full each one is and who can see it. Right-click one to remove it from your favorites.
- **Prints:** newest first, a section for each month.
- **Stickers and items:** a section for each kind, like stickers, emoji, props and accessories. Right-click to equip or unequip one. **Spawn Here** needs its opt-in switch on Safety.
- **Gallery:** the pictures you uploaded for your VRChat gallery, and your profile icons.

Type in **Find by name** to narrow any tab, and pick how it's sorted: by name, newest or oldest, recently updated for avatars, or recently equipped for items. The app keeps each tab for 10 minutes, so switching back is quick. **Refresh** loads it again.

#### Upload to VRChat

**Upload a Print** on Prints, **Upload a Sticker** and **Upload an Emoji** on Stickers and items, and **Upload a Picture** and **Upload an Icon** on Gallery send a picture from your PC to your VRChat account. Pick a PNG, JPEG, WebP or GIF, and the app makes it the shape VRChat takes. You see it before you press **Upload**.

- **Print:** framed like a VRChat print. Add a caption, and the world you're in if you like.
- **Sticker**, **Emoji** and **Profile icon:** made square. An emoji can have an effect, like snow or confetti.
- **Animated emoji:** from a GIF or another animated picture, up to 64 frames, at the speed it plays. You can change the speed, or have it play forward, then back.
- **Gallery picture:** made smaller if it's over VRChat's 10 MB limit.

Uploading is an opt-in switch on Safety. The first time, the app shows the risk and asks you to accept it. VRChat's Community Guidelines apply to everything you upload, and some uploads need VRChat+. The app waits 20 seconds between uploads.

### Safety

![Safety](/docs-images/rust/vrchat-safety.png)

- **VRChat log:** the switch for the log reader.
- **Your account:** whether it's in good standing, and your status, status text and bio, saved straight to VRChat.
- **Blocks, mutes and hides:** split by kind: blocked, muted, chat muted, avatar hidden, avatar always shown, interactions off and on, and **Hidden avatars**, the avatars you hid for everyone wearing them. Type in the search box to find a person or an avatar by name or ID, or pick a kind to see only that one. Each row says since when, and has **Undo**. Right-click a person for their profile, a note or another moderation.
- **Opt-in switches:** things that carry a risk to your account, like spawning items in your instance, uploading pictures or clearing every block at once. Each one stays off until you switch it on. It shows its risk, with VRChat's Creator Guidelines and Terms of Service a click away, and you tick that you accept it.

### VRChat log

Switch on **VRChat log** under [Features](#features). The app then reads VRChat's own log on this PC, the newest one in VRChat's folder, for who's in your instance, and for joins, leaves, stickers, photos, portals, vote kicks and instance resets. It only reads the file, and nothing it reads leaves your PC. When the app starts while VRChat is already running, it reads the log once to catch up, without starting any chains.

## Overlays

Overlays for OBS: alerts, goals, a spin wheel and more for your viewers to play with. The old Stream Toys page is now three pages: Overlays, [Joystick Tools](#joystick-tools) and [Extras](#extras). They're in Stream Connector only: VixForge Haptics Nexus has no stream tools.

![Stream Toys](/docs-images/rust/stream-toys.png)

1. Tick **Turn on overlays**.
2. Pick an overlay on the left. The preview shows it live, and the test buttons try it out.
3. Press **Copy Link**, then add it in OBS as a **Browser** source with the size shown under the link.
4. Open the sections under it to [make it yours](#make-them-yours). You copy the link once: everything you change after that shows up in OBS by itself.

![Some of the overlays](/docs-images/rust/overlays.png)

| Overlay | What it does |
|---|---|
| Tip jar | Every tip drops coins into a jar. When it's full it bursts, can run a chain, and starts again |
| Spin wheel | Your prizes, each with its own chain. A tip, a chain or **Spin Now** spins it |
| Tug of war | Two sides, and viewers pull with a chat command and tips. The winning side runs its chain |
| Hype meter | Tips, follows and commands fill it up level by level, and it drains when things go quiet |
| Token rain | Tokens fall across the screen for a tip, hearts for a follow, stars for a sub, and both for a raid |
| Top tippers | Who tipped the most this stream |
| Chat box | Your Joystick TV and TikTok chat, with filters for bots, commands, links and words |
| Interaction text | What viewers can do right now, built from the chains you have switched on |
| Alerts | Tips, follows, subscriptions, raids, commands and messages from your chains |
| Recent events | The last few things that happened |
| Goals | Progress bars for your goals |
| Time bank | The time left from tip for time |
| Live reaction | Your webcam, way over the top, when a chain you picked goes off |
| Toy status | Your connected devices and their battery |
| Touch pulse | A heart or a line that moves with live touch |
| Toy reactions | A zap or buzz effect when a chain sets off a device |
| Now running | The chains running now, and what's next |
| Now playing | The song playing on your PC |
| Now visiting | The VRChat world you're in, with its picture, who made it, the kind of instance and how many are there. The picture and maker need the [VRChat account](#vrchat-account) signed in. With only the [VRChat log](#vrchat-log) on, it shows the world's name and how many are there |
| Stream screens | Starting soon, be right back and the end screen, with a countdown, plus up to six of your own |

**Now visiting** is new. You can hide each new world after a few seconds, and leave out the picture, the maker or the instance.

The overlays only work on your own PC. Nothing outside it can open the links.

### Holiday overlays

Four overlays for the holidays, in the **Holidays** group on the left. They work for any holiday, not only Christmas.

![The holiday overlays](/docs-images/rust/holiday-overlays.png)

| Overlay | What it does |
|---|---|
| Holiday sky | Snow, hearts, leaves, candy, confetti or stars drift across your screen. Each tip blows in a gust, and bigger tips blow more. Snow piles up at the bottom |
| Holiday tree | Each tip hangs an ornament, and bigger tips hang bigger ones. At your goal the star lights up and can run a chain |
| Gift box | A wrapped present that shakes more as tips fill it. At your goal it bursts open, can run a chain, and wraps itself again in a new color |
| Countdown fireworks | Counts down to New Year at midnight on your PC, or to a date you pick. The last seconds count in big numbers, and at zero the fireworks start and a chain can run, even with OBS closed. Tips launch fireworks any time |

- **Switch them on:** the tree, the gift box and the countdown start off, so they change nothing on your stream until you want them. Open **Setup** under the overlay and tick **Tips decorate the tree**, **Tips fill the box** or **Count down**.
- **A new stream:** the tree and the box empty when the tip jar does, with its **Empty it when a new stream starts**.
- **Closed at zero:** if the app isn't running when the countdown reaches zero, its chain doesn't run later.
- **Chat commands:** **!tree**, **!gift** and **!countdown** answer in chat, and **!snow** blows a gust, with a 30-second wait between gusts. Switch them on under [Chat commands](#chat-commands).
- **Alerts** and **Recent events** show the star, the opened box and zero.

### Make them yours

![Options of an overlay](/docs-images/rust/overlay-options.png)

Each overlay has its own sections. Open the ones you need:

| Section | What you change |
|---|---|
| Setup | How it works, like the prizes on the wheel, the points for the hype meter or the sides in a tug of war |
| Words | Every line your viewers read. Parts like `{who}` and `{amount}` fill themselves in, and a `-` hides a line |
| Look | Size, place, and what shows |
| Font and colors | The font, the colors, and the box behind the text: dark, light or none |
| Chat commands | The [commands](#chat-commands) that work this overlay |

**Alerts** has **Each alert** instead of Words. Every kind, from follows to big tips, gets its own words, picture, color and time on screen, with a **Test It** button.

**Add a Copy** makes a second one with its own look and link, for another scene. One overlay can have up to five copies, and they all show the same events.

The last group on the left, **For all of them**, works on every overlay at once:

- **Style for all:** your fonts and colors, set once. A change on one overlay wins over these. You also pick the word for what viewers tip, like tokens, coins or treats.
- **Pictures:** your own pictures, GIFs and short WebM clips, up to 10 MB each. Use them on Alerts, the tip jar's coins, the wheel, Tug of war and Stream screens. Only show pictures you made or have permission to use.
- **Hidden names:** keeps a rude name or a troll off your stream. Type words or viewers, and they show as Someone. **Hidden viewers can't set off chains** stops their tips and commands from running anything too.
- **Sounds** and **Chat commands** have their own parts below.

### Pick what shows

![Toy status](/docs-images/rust/toy-status.png)

- **Toy status** lists your toys. Untick one to hide it, or type another name for viewers to see. With **Show new toys by themselves** off, a new toy stays hidden until you tick it.
- **Now playing** lists your players. Untick your browser to keep videos off your stream. This also counts for `{song}` in the VRChat chatbox.

### Goals and Time bank

![Goals](/docs-images/rust/goals.png)

Set these up on the overlays themselves. They count tips, follows and subscriptions from Joystick TV, TikTok and Streamer.bot.

- **Goals:** each one has a name, what it counts and a target, and it can run a chain when it's reached. Viewers can type the chat command (like `!goal`) to see how far along you are.
- **Time bank:** tips add time, and a chain runs over and over until it's used up. Set the seconds per token, the smallest tip, the most time the bank can hold, and how often the chain runs.

### Live reaction

![Live reaction](/docs-images/rust/live-reaction.png)

Your webcam slams onto the stream when a chain you picked goes off, with shakes, shouts and a slow motion replay at the end. Pick where it lands and how wild it gets under **Look and sound**.

- **Switch It On** lets your chains show the camera. It's off again every time you open the app.
- **Try It** shows you on the overlay for 8 seconds. **Show My Camera** is a preview only you can see.
- **Chains that set it off** is empty at first, so nothing shows your camera until you pick some.
- **Keep the camera ready** starts faster, but your camera light stays on.
- **Cut the Camera** sits at the top of every screen while it's switched on. Clear Queue, the panic hotkey and the `!cutcam` command take the camera down too.

Viewers see your real face and room, so check what's behind you first. There's no sound from your microphone, nothing is recorded, and the picture only goes to the overlay on your own PC.

### Chat commands

![Chat commands](/docs-images/rust/chat-commands.png)

Let your chat work the overlays. Pick **Chat commands** on the left, and switch on the ones you want. Change the word, who can use it, how long people wait, and how often it works per stream.

| For viewers | For you and your mods |
|---|---|
| `!spin` spins the wheel | `!starting`, `!brb`, `!ending` and `!back` put your screens up and take them down |
| `!prizes` lists what's on the wheel | `!addtime 5` adds five minutes to the countdown |
| `!jar`, `!top` and `!hype` say how it's going | `!tug` starts a tug of war, and `!tug stop` ends it |
| `!menu` says what viewers can do | `!so Vixen` shouts someone out, and `!show` puts your words on Alerts |
| `!toys` and `!song` say what's on, and `!where` says your VRChat world and how many are there | `!clearspins`, `!hide Vixen`, `!mute` and `!cutcam` clean things up |

They work with Joystick TV and TikTok chat, and with Twitch chat that Streamer.bot sends. Answers go to your Joystick TV chat. For TikTok and Twitch they show on the Alerts overlay.

### Sounds

![Sounds](/docs-images/rust/sounds.png)

There are 20 sounds, like a tip, a raid or the wheel. Each has its own switch and volume, and **Mute All** silences them in one click. To use your own, pick an MP3 of up to 8 MB. The app keeps a copy, so you can move the original. Overlays are silent until you turn their sound on.

<a id="joystick-tv"></a>

## Joystick Tools

Goals, the time bank and timers for your Joystick TV stream. Connect your channel first, under [Streamer Connections](#streamer-connections), and its tips, follows, subscriptions and chat commands can run your chains. The top of the page shows whether you're connected, with **Connect Joystick TV** when you're not.

![Joystick TV](/docs-images/rust/joystick-tv.png)

- **Chat:** send a message to your channel to check it works. **Use it in a chain**, beside it, says how to start a chain from your channel.
- **Goals** and **Tip for time** are the same ones as on the [Goals and Time bank](#goals-and-time-bank) overlays. Change them in either place.
- **Timers:** post a chat message, run chains with the **Timer** event, or both, every few minutes. A timer waits for enough chat messages since its last run, so it stays quiet when nobody's there. Type `{goals}` or `{time}` in the message to show your goals or the time bank.
- **Events** from your channel show live in the [Command Log Center](#command-log-center).

## Extras

Odds and ends for your stream. New ones land here as we make them.

### Printer

![Printer](/docs-images/rust/printer.png)

Print a note when a chain runs, like a receipt for every tip. Tick **Let chains print**, pick a printer and whether it's a normal or a receipt printer, then press **Test Print**. Any printer Windows has will do. **Most prints per stream** and **Seconds between prints** keep a busy stream from emptying the roll. What gets printed is set in each chain, in its [Print](#print) section.

## Features

![Features](/docs-images/rust/features.png)

Switch on what you use, and switch off what you don't. The app hides what's off, skips it and keeps your settings, so you can switch it back on any time. With **VRChat and OSC** off, the app opens no OSC ports at all.

Switches marked **Network** talk to something outside the app, like VRChat, a website or another program on your PC. On a new install they all start off, so the app connects to nothing you didn't pick. **VR body tracking** starts off too. If you had the app before, your switches stay as they were, and the new **VRChat account** and **VR body tracking** switches start off.

The buttons at the top switch several at once: **Everything**, **No VRChat**, **No stream tools** and **Shockers only**. A chain that uses something you switched off still runs the rest of its parts.


**New: VRChat log** reads VRChat's own log on this PC, for the [Instance](#instance) page and for the [VRChat event](#vrchat-event) chains. It starts off. See [VRChat log](#vrchat-log).
## Command Log Center

![Command Log Center](/docs-images/rust/command-log-center.png)

**New.** Every log the app keeps, live, in one place, each part in its own log: App, OSC and live touch, Chains, PiShock and OpenShock, Intiface, Lovense, GiggleTech, DG-LAB and serial devices, OwO, VRChat account, and in Stream Connector also Joystick TV events, TikTok, Streamer.bot and the local API, and Overlays and printer. You only see the logs for the parts you have switched on.

- The PiShock, OwO, Joystick TV and stream logs show two feeds: what came in or went out first, then the **App log** for that part.
- **Clear** empties the screen only. The saved log keeps every line, and **Save Log File** on Support writes it to a file.

## Support

Help, news and updates.

![Support](/docs-images/rust/support.png)

**Support Docs**, **Changelog** and **Join Discord** open in your browser. **Setup Assistant** opens the assistant again. **Check for Updates** looks for a newer version; with the **Update check** switch on under [Features](#features), the app also checks once a day when it starts. It never downloads or installs anything itself: an update opens its download page. **Save Log File** writes the last two days of the log to a text file, without your logins, keys or email, so you can send it to us when something goes wrong.

**Open-source software**, at the bottom, lists every library the app is built with, and its license.

### Backup

![Backup](/docs-images/rust/backup.png)

On **Support**. **Save a Backup** puts your chains on every avatar, your settings, overlays, sounds and pictures in one file. Use it to move to another PC, or before you change a lot.

- Your logins stay out unless you tick **Put my logins in it too**. Leave that off if you share the file with anyone. Your license key is never in it.
- **Restore** is next to each backup, and **Open a Backup File** picks one from somewhere else. You see what's in it first. It happens the next time you open the app, and what you had before moves to the app's backup folder.
- Backups are normal `.tar` files in `backup/settings`, in the app's folder. Windows can open them, so you can look inside.

### PiShock troubleshooting

Quick fixes for the PiShock problems people hit most:

- **Login not accepted:** make a new API key on the PiShock website, then paste it under Configuration.
- **The app says it sent, but the shocker does nothing:** check the shocker is on, charged, paired to your hub and in range. A test from PiShock's own site tells you whether it's the shocker.
- **Connect over USB fails:** close PiShock's web console or any other program using the hub. Only one can use it at a time.

**PiShock FAQ** opens [PiShock's own FAQ](https://docs.pishock.com/faqs.html) in your browser. It covers setup, pairing, hub connection problems, a shocker that won't turn on or doesn't react, and logging in.

### When VRChat doesn't do what you expect

![When VRChat doesn't do what you expect](/docs-images/rust/vrchat-help.png)

**New.** Quick fixes for the VRChat settings that trip people up most:

- **Touches from other people do nothing:** you both have to allow each other in VRChat's Avatar Interactions setting, and it starts at Friends. Check Self Interact for touching yourself, and that interactions aren't paused in your Quick Menu.
- **It works for me, but my friend sees nothing:** their Safety shield may hide Custom Animations for your rank, or they hid your avatar. Ask them to pick Show Avatar on you.
- **My chatbox messages don't show for others:** each person picks whose chatboxes they see. Someone set to Friends won't see yours unless you're friends.
- **VRChat ignores the app:** turn OSC on in VRChat (Action Menu, Options, OSC, Enabled). If you changed ports here, turn OSC off and on again in VRChat.
- **Everything went quiet after Safe Mode:** Safe Mode pauses interactions and turns everyone's shield to the strictest level. Pick your usual shield level again in VRChat's Safety settings.
- **Avatar Switch does nothing:** VRChat only switches to avatars you uploaded, bought, favorited or wore recently.
- **The camera or the dolly ignores a chain:** open your camera in VRChat first. Dolly paths need VRC+.

### Toys not connecting: Lovense, Intiface and Bluetooth

Quick fixes for a toy that stays on **Connecting**, or never shows up:

- **Its box isn't on Configuration:** switch on **Intiface**, **Lovense over Bluetooth** or **Serial devices** under [Features](#features). On a new install, Intiface starts off.
- **A toy stays on Connecting:** another app probably has it, because a toy talks to one app at a time. Disconnect it in the Lovense app on your phone or PC, and in Intiface Central. Check that it's switched on and close to your PC.
- **Scan doesn't find it:** switch the toy on, bring it close to your PC and press **Scan** again.
- **Intiface Central toys:** open Intiface Central, press **Start Server** and connect your toy there, then press **Rescan** on Configuration. Intiface Central takes one app at a time, so close the free Python app if it's open.
- **Lovense USB dongle:** plug it in and switch on only the toy you want, because the dongle pairs with the first toy it finds. If the app can't open the dongle, close any other program that uses it, like Lovense Connect.
- **Every toy says "Could not read the toy's services: Unreachable":** if all your toys stay on **Connecting** with that message, even after you switch them off and on, your PC's Bluetooth has probably stopped working. One of our streamers hit this: both toys still showed under **Found nearby**, but neither would connect. Turn Bluetooth off and on in Windows Settings. If your PC uses a USB Bluetooth adapter, unplug it and plug it back in. If that doesn't fix it, restart your PC. The app keeps trying on its own, so your toys connect again within about a minute.

### What does what

A tile for every screen, with a line on what it's for. Press one to go there. Below the tiles are two references you open when you need them.

### Live touch shapes

How a device turns a live VRChat touch into output over time. You pick a shape per device in each chain.

![Live touch shapes](/docs-images/rust/live-touch-shapes.png)

| Shape | What it does |
|---|---|
| Steady | Follows the touch directly |
| Hold | Follows the touch and keeps the last strength when they stop |
| Edge | Follows the touch and drops to nothing the moment they stop |
| Climb | Builds the longer they keep moving. Stopping starts it over |
| Pace | Short hits that come faster the faster the motion is |
| Peak | One hit per stroke at the deepest point, harder for a fast stroke |
| Tease | Strongest when they hold still and deep, and fades once they move |

### VRChat OSC

A reference of everything VRChat sends and accepts over OSC, sorted into tabs: Avatar, Built-in parameters, Camera, Dolly, Input, Chatbox and Tracking.

![VRChat OSC](/docs-images/rust/vrchat-osc.png)

Each entry shows its address, its type, and which way it goes: **From VRChat**, or **Both ways** when you can send it too. Use the search box to find one fast.

## Tutorials

### Make your first chain

1. Open **Chain Controls** and press **Create Chain**.
2. On **Settings**, give it a name and set **Trigger** to **Click to run**.
3. Open a device section, for example **PiShock**, and tick **Enable**.
4. Tick a device, set **Mode** to Vibrate, **Intensity** to 20 and **Duration** to 1.
5. Press **Save Chain**, then press the chain's card to run it.

Want something quicker? Press **Starter Chains** and add a ready-made set instead.

### React to touches on your avatar

1. Make a chain and set **Trigger** to **SPS touch**.
2. Enable a device section, tick your devices, and set **Live cap** to how strong a touch may get.
3. Pick a **Shape** under Live touch. Steady follows the touch directly; [Live touch shapes](#live-touch-shapes) on Support explains the rest.
4. Save. The devices now follow touches on your avatar while they happen.

### React to a boop or a pulled leash

1. Make a chain, set **Trigger** to **OSC parameter or toy sensor** and press **Add parameter**.
2. Click the **Parameter** box and pick what you want, for example a nose contact or a leash that's grabbed.
3. Leave the type on **Continuous** to run for as long as it lasts, or pick **Threshold** to run the chain once.
4. Enable a device section, tick your devices and save.

**Starter Chains** has ready-made ones for boops, headpats, leashes and more, if your avatar has them.

### Run chains from Joystick TV

1. On **Configuration**, open the **Connections** tab, press **Connect** under Joystick TV and sign in.
2. Make a chain, set **Trigger** to **Stream event**, and leave **From** on Joystick TV.
3. Pick the **Event**. For tips, set **At least** and **At most**, or a **Tip menu item**. For a chat command, type it (like `!buzz`), pick who can use it, and set the waits so chat can't spam it.
4. Save, then send a test message from the **Joystick TV** tab on Stream Toys to check the connection.

**Timer:** add a timer on the Joystick TV tab, then make a chain with the **Timer** event.

### Set a goal for your viewers

1. On **Stream Toys**, pick the **Goals** overlay and press **Add Goal**.
2. Give it a name, pick what it counts (tips, follows or subscriptions) and set the **Target**.
3. Under **Runs when reached**, pick a chain, then press **Save Goals**.
4. Put the overlay's link in OBS, like [any other overlay](#put-an-overlay-in-obs).

### Let tips buy time

1. On **Stream Toys**, pick the **Time bank** overlay and tick **Tips add time**.
2. Set the **Seconds per token**, and the **Most time** it can hold.
3. Under **Runs while time is left**, pick a chain, set how often it runs, then press **Save**.
4. To stop your toys at the end, make a chain with the **Stream event** trigger and the event **Time bank: time's up**.

### Run a chain with a key or a Stream Deck

1. Open the chain with **Edit**. On **Settings**, press the box next to **Keyboard key**.
2. Press the key, for example Ctrl + Alt + F5, then press **Save Chain**.
3. For a Stream Deck, add a button that sends the same key. F13 to F24 work best there, because nothing else uses them.

The key only runs the chain while it's switched on and fits the avatar you're wearing.

### Drive your PiShock over USB

1. Plug your PiShock hub into your PC with a USB data cable. Close PiShock's own web console if it's open, because only one program can use the hub at a time.
2. On **Shock Controls**, press **Connect over USB**.
3. When the card says **Connected**, its shockers show a USB tag. Your chains and the Test buttons now reach them over the cable.

Unplug the hub and the app goes back to PiShock's servers by itself.

### Connect OpenShock

1. On **Shock Controls**, press **Make a token on openshock.app**. Your browser opens the page where you make one. Give it permission to use shockers.
2. Paste the token and press **Connect**.
3. Your own and shared shockers show up under **Devices** with an OpenShock tag. Press **Test** on one to feel a short vibration.
4. In a chain, enable **PiShock** and tick the shocker. It works the same way there.

### Put an overlay in OBS

1. On **Stream Toys**, tick **Turn on overlays** and pick an overlay.
2. Press **Copy Link**.
3. In OBS, add a **Browser** source, paste the link, and set the width and height shown under the link.
4. Press a test button in the app to see it in OBS.
5. Change its words, colors and pictures whenever you like. OBS follows along, so you never copy that link again.

### Show your webcam when a chain goes off

1. On **Stream Toys**, tick **Turn on overlays**, pick **Live reaction** and put its link in OBS, like [any other overlay](#put-an-overlay-in-obs). Use 1920 x 1080.
2. Press **Show My Camera**. Allow the camera when the app asks, and check what's behind you.
3. Open **Chains that set it off** and tick your chains. **Pick Every Shock Chain** does the fun ones in one click.
4. Press **Switch It On**, then **Try It**.

If OBS already uses your webcam, the app may say the camera is busy. Start OBS Virtual Camera and pick that one in the app instead.

### Run chains from TikTok

1. Open the TikFinity app on your PC and connect it to your LIVE.
2. On **Configuration**, open **Connections** and check that TikTok says **Connected**.
3. Make a chain and set **Trigger** to **TikTok gift**. Type the gift's name, or leave it empty for any gift.
4. Save, then press **Send a Test Gift** on Connections to try it.

### Start a chain by squeezing a toy

1. Connect your toy through Intiface Central. For a Lovense Max or Nora, add it under **Lovense** on **Configuration** instead.
2. Under **Toy sensors**, tick **Read toy sensors**. Squeeze or move the toy and watch its bar, then press **Copy Address**.
3. Make a chain, set **Trigger** to **OSC parameter or toy sensor**, press **Add parameter** and paste the address.
4. Set the type to **Threshold**, and **Fire at** to how hard it takes, for example 0.6.
5. Enable a device section, tick your devices and save. The chain runs once for each squeeze, so let go before the next one.

Want your devices to follow the squeeze instead? Set the type to **Continuous**. **Live cap** in each device section is the most it can reach.

### Add a serial device

1. On **Configuration**, tick **Use serial devices**.
2. Pick the kind and press **Add**. The settings open right away.
3. Pick the **Port** (press **Show Ports** if you're not sure which one), fill in the rest and press **Save**.
4. When the row says **Connected**, press **Test**.
5. In a chain, enable the **Serial** section and tick the device.

### Turn on a toggle near the end of a buzz

1. Make a chain, enable a device section, and set it to run for 20 seconds.
2. On **Steps**, tick the avatar toggle, set its **Value** to 1, **Timer** to 6 and **Wait** to 14.
3. Save and run it. The buzz runs for 20 seconds, and the toggle turns on for its last 6.

The finisher starter chains are set up this way already, if your avatar has a finish toggle.

### Move to another PC

1. On **Configuration**, open **Backup** and press **Save a Backup**. Tick **Put my logins in it too** if you want to bring them.
2. Press **Copy Path** to find the file, and copy it to the other PC.
3. There, press **Open a Backup File**, pick it, and press **Restore This**.
4. Close the app and open it again. With a paid plan, enter your license key on the new PC.

### Show your VRChat world on stream

**New.**

1. Sign in with your [VRChat account](#vrchat-account).
2. On **Chatbox**, add `{world}` to a message, like `Hanging out in {world}`.
3. In Stream Connector, put the **Now visiting** overlay in OBS, like [any other overlay](#put-an-overlay-in-obs).
4. Join a world. The chatbox and the overlay both follow you.

Want the chatbox to say it once, each time you join? Add the **Say where you are** [starter chain](#starter-chains).

### Let viewers ask for a camera shot

**New.** Stream Connector only.

1. In VRChat, open your camera. The dolly needs VRC+.
2. Make a chain, set **Trigger** to **Stream event**, pick **Chat command** and type `!shot`. Set the waits so chat can't spam it.
3. Open **Extras**, tick **Enable**, press **Add Row**, set **What** to **Dolly shot** and **Which** to a new random shot each time.
4. Save. When a viewer types `!shot`, your camera flies around you.

The **Viewer camera shot** starter chain does all of this in one click.

### Use your heart rate

**New.**

1. On **Configuration**, find **Heart rate** and set up your [band or Pulsoid](#heart-rate).
2. Add `{heart}` to a chatbox message, or send it to an avatar display with **Send to your avatar** on [Automations](#automations).
3. To react to it, make a chain with the **OSC parameter or toy sensor** trigger, press **Add parameter** and use `/toys/heart/bpm`. Set the type to **Threshold** and **Fire at** to 0.65, which is 130 beats a minute.
4. For safety, set a **Stop line**. Every device stops when your heart rate gets that high.

### Stop everything

- **Clear Queue** (Chain Controls) stops the running chain and every device, drops the waiting chains, turns fluid toggles off, and takes your camera off the stream.
- **Emergency Stop** (Shock Controls) stops every PiShock, OpenShock and serial device right now.
- The **panic hotkey** (Automations) does all of that in one key press, even when the app is in the background.
- **New:** the **gesture safeword** (Automations) does the same when you hold a hand gesture in VR, and the heart rate **Stop line** does it when your heart rate gets too high.
