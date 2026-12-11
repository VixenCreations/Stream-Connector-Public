Stream Connector and VixForge Haptics Nexus are being rebuilt in Rust, with a new window. The aim is the same features and the same saved data on a faster, steadier base. This page shows where it's at.

> There's nothing to download yet. The current app keeps getting updates until the new one can do everything it does.

## How it's checked

Each part is run against the current app with the same inputs, step by step, and has to come out the same. That turned up real bugs in the current app too, like random chains that never ran and OwO patterns playing on the wrong muscles. Those fixes are in [v7.6.0](/docs/changelog#v7-6-0).

The new app reads the same `saved/app.db`, so your chains, controls and settings come with you. When it finds your current app's data, it offers to bring it over, and it keeps what it had before in a backup folder.

## Where it's at

| Part | Status | Notes |
|---|---|---|
| Saved data | Done | Settings, filters, controls and chains, from the same `saved/app.db` |
| VRChat OSC | Done | Receiving, sending, filters, and finding VRChat |
| Avatar loading | Done | At startup, when you change avatars, and the avatar you're already wearing |
| Chains | Done | Steps, the queue, and random chains |
| Live touch (SPS / OGB) and Custom OSC | Done | Devices join in as each one is hooked into the app |
| Live touch shapes | Done | |
| Intiface Central | Done | In chains and live touch. Checked against a live Intiface Central |
| PiShock | Done | In chains and live touch. Checked against a stand-in PiShock server |
| OwO vest | Built | Try it on the OwO Controls test screen |
| GiggleTech | Done | In chains and live touch |
| DG-LAB Coyote V3 | Built | Bluetooth and the DG-LAB relay, in chains and live touch. Checked against stand-ins, not a real Coyote yet |
| Discord presence | Done | |
| Joystick TV | Built | New in the Rust app. Checked against a stand-in Joystick TV server. Streamers test it next |
| Update check | Built | On the Support screen. It shows new builds once the new app is released |
| TikFinity, Streamer.bot, local API, license | Not started | |

### Screens

| Screen | Status | Notes |
|---|---|---|
| OSC Controls | Done | Your avatar's parameters, sending, the filter manager and Save Layout |
| Chain Controls | Done | Running chains, the on/off switch, delete, groups, import, export, Clear Queue, and the chain editor with every device's settings and pattern tables |
| OwO Controls | Test screen | For trying the vest and your sensation files |
| Joystick TV | Built | Connect your channel, watch events come in, and send a test chat message |
| Configuration | Done | Your logins, GiggleTech units, DG-LAB pairing and the Discord presence switch |
| PiShock Controls | Done | Emergency Stop, claiming shared devices, refreshing devices, and a Test button for each device |
| Support | Built | Links to the guides, this page and our Discord, and Check for Updates |

## Progress log

### 2026-12-11

- The Support screen is in. The guides, this page and our Discord are one click away, and Check for Updates is ready for when the new app is out.
- The same log fixes as [v7.6.2](/docs/changelog#v7-6-2), for toys that drop off Intiface, Intiface closing, and DG-LAB.
- Resetting an avatar no longer fills the log with warnings about VRChat's own parameters, which it can't change anyway.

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
