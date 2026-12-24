**Last Updated:** 12-24-2026 &nbsp;•&nbsp; **Provider:** VixForge Interactive

This Privacy Policy explains how the **Stream Connector** and **VixForge Haptics Nexus** software
(the "Software"), provided by **VixForge Interactive** ("we", "us", or "our"), handles information.
The short version: **the Software runs entirely on your own machine, collects no personal data, and
has no analytics, no accounts, and no telemetry.**

For usage rules see the [Terms of Service](/docs/terms-of-service); for licensing see the
[Licensing](/docs/licensing) page.

---

## 1. Summary

- **Local-first.** The Software is a desktop application. Your configuration, chains, device
  settings, and logs stay on your device.
- **No data collection.** We do not collect, sell, rent, or share your personal data. There are no
  analytics, no usage tracking, no advertising identifiers, and no accounts with us.
- **You control every connection.** The Software only talks to the services and devices you configure,
  plus the limited exceptions listed below.

## 2. Information we do NOT collect

We do not operate a backend that receives your data. Specifically, we do **not** collect your name,
email, IP address, location, contacts,
avatar data, chat content, device usage, or any analytics or behavioural profile.

## 3. Information processed locally on your device

The Software stores the following **only on your machine**, never transmitted to us:

- Your chains, patterns, triggers, OSC controls, and application settings.
- Saved device references (for example PiShock, Intiface, GiggleTech, and DG-LAB devices) and, for a
  paid license or a trial, your license key and purchase email - kept in a **local database on your machine**
  (`saved/app.db`). It is a plain, unencrypted SQLite file, and no hardware identifier is collected.
- Local logs (capped in size) to help you review what the app did. These stay on your device. The
  Rust app can save them to a text file, without your logins, keys or email, and you decide whether to
  send it to anyone. That file can have the names of viewers in it, for example who tipped.
- In the Rust app, the names of your stream's tippers for the overlays, the list of names you chose to hide,
  and copies of the sounds and pictures you add.

**Backups (Rust app only).** A backup is a file on your PC with your chains, settings, sounds and pictures. Your
logins are only in it if you tick that box, and your license key never is. The Software doesn't send it
anywhere. The file isn't encrypted, so keep one with your logins to yourself.

**Keyboard keys (Rust app only).** You can give a chain a key. The Software asks Windows for the keys you picked
and nothing else, so it doesn't see or record what you type.

**Toy sensors (Rust app only, optional).** Some toys can feel a squeeze, a press or a movement. The Software reads
them only after you switch that on, and uses the readings on your PC. It sends them nowhere, except to your own
VRChat if you pick an avatar parameter for one. The log on your PC can hold a few of them.

**Your webcam (Rust app only, optional).** Live reaction can show your webcam on an overlay when a chain you
picked goes off. It's off every time the app starts. The picture goes to the overlay on your own PC. The
Software doesn't record it, doesn't use your microphone, and doesn't send it to us or anyone else. Your
streaming program decides what your viewers see.

**Your VRChat sign-in (Rust app only, optional).** You can sign in to VRChat in the Software. You approve it on
VRChat's own page, so the Software never sees your password. VRChat then gives the Software a sign-in session,
which it keeps on your PC, sealed so that only your Windows account can open it. It never goes into a backup,
and **Sign Out** deletes it. With it, the Software gets the world you're in and its picture, your online
friends when you ask for them, and how many people are in VRChat, and it sends the boops and invites you set
up. All of this goes between your PC and VRChat only.

**Heart rate (Rust app only, optional).** If you connect a Bluetooth heart-rate band or Pulsoid, the Software
reads your heart rate and uses it on your PC: in your chatbox, on your avatar, in your chains and for the stop
line. It reaches VRChat only where you put it there. A Pulsoid token you paste is kept on your PC, goes only to
Pulsoid, and is in a backup only if you tick the box for your logins. The log on your PC can hold some readings.

**VR body tracking (Rust app only, optional).** If you switch it on, VRChat sends the Software your headset's
position on your PC, for poses, eye contact and sleep mode. The Software uses it on your PC and sends only its
virtual trackers back to your VRChat.

You can delete this data at any time by removing the app's saved files or uninstalling the Software.

## 4. Limited outbound connections

The Software makes network connections only for features you use, plus a daily update check that you can
switch off. Each connection has its own switch, and on a new install every one of them starts off:

- **Update check.** Once a day if its switch is on, and whenever you ask it to check, the Software downloads a small
  `version.json` file from the Stream Connector website to see whether a new version is out. The
  request carries no personal data, license details, or information about your setup, and the
  Software never downloads or installs anything else on its own. The website is hosted on GitHub
  Pages, so GitHub handles that request under the
  [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **License verification (paid Rust app only).** When you activate a paid license or a trial for the Rust app
  (either edition), the Software contacts the **Gumroad** license API to validate your key at
  activation and about once a day afterward. It sends **only your license key and the product's ID**
  for that check. Your purchase email is compared on your own computer and is never sent. This is the Software's single licensing call; it is not telemetry or analytics.
  Gumroad's handling of that request is governed by
  [Gumroad's Privacy Policy](https://gumroad.com/privacy). The free Python app, the Rust app's Free
  Tier and its tester builds make no licensing calls.
- **Services and devices you configure.** When you enable them, the Software connects locally or over
  the network to VRChat (OSC / OSCQuery), VRChat's web services (once you sign in, Rust app only), Intiface
  Central, PiShock, OpenShock, Joystick TV, the OwO app, GiggleTech units, the
  DG-LAB Coyote (over Bluetooth, or through the DG-LAB relay if you choose relay mode), Streamer.bot,
  TikFinity (for TikTok Live), and Pulsoid or your heart-rate band (Rust app only). These connections are made **at your direction**, and each
  service's own privacy policy governs the data exchanged with it. We do not receive that data.

## 5. Discord Rich Presence

If you have the Discord desktop app running, the Software can optionally show a **Rich Presence** -
the "Playing / Using…" status on your Discord profile (for example the app name, a status line, and an
elapsed timer).

- This works through Discord's **local inter-process connection** on your own computer. The Software
  sends the presence details to your local Discord client; **Discord** then decides who can see them,
  based on your Discord privacy settings.
- **VixForge Interactive does not receive, store, or transmit this presence data.** Any data shown
  through Rich Presence is handled by Discord under
  [Discord's Privacy Policy](https://discord.com/privacy).
- Rich Presence is optional. It only appears when Discord is running, and you can turn it off in
  Discord ("Activity Privacy") or switch it off in the Software. On a new install it starts off.

## 6. No sale or sharing of personal data

We do not sell, rent, trade, or share your personal information with third parties for their own
purposes. There is no advertising network and no data broker involved.

## 7. Data retention

Because your data lives on your device, **you control retention**. Uninstalling the Software or
deleting its saved files removes the stored configuration, device references, license, and logs. We
retain nothing on your behalf.

## 8. Children

The Software is intended for adults **18 and older** and is not directed to children. We do not
knowingly collect information from anyone under 18.

## 9. Changes to this Policy

We may update this Privacy Policy from time to time. The "Last Updated" date above reflects the
current version. Material changes will be reflected on this page.

## 10. Contact

For privacy questions, reach out through the store page where you obtained the Software or through
VixForge Interactive's listed social handles.

---

*© 2026 VixForge Interactive. Stream Connector and VixForge Haptics Nexus are products of VixForge
Interactive.*
