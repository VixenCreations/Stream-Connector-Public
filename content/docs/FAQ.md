## Is Stream Connector available to download right now?

Yes. The Python app is free in both editions, on Gumroad:
[Stream Connector](https://vixenlicous.gumroad.com/l/stream-connector-free) and
[VixForge Haptics Nexus](https://vixenlicous.gumroad.com/l/haptics-nexus-free). Enter $0, or pay what
you like to support the project. The paid [Rust app](/docs/rust-rewrite) is still in testing and
isn't for sale yet.

---

## How much does it cost?

The Python app is free and fully unlocked, in both editions (Stream Connector and Haptics Nexus).
There is nothing to activate and no paid tier. The upcoming [Rust app](/docs/rust-rewrite) is the paid
one; its prices are on the [Pricing](/docs/pricing) page.

---

## My download came with a key. Do I need it?

Not in the app. The Python app has nothing to activate. The key is for our
[Discord](https://discord.com/invite/3vbJCKcPtJ): run `/verify` there, paste your key, and you get the role
for your app.

---

## Does it work with OpenShock?

In the [Rust app](/docs/rust-rewrite), yes, next to PiShock. The Python app works with PiShock only.

---

## Will my chains move to the Rust app?

Yes. The first time you open it, it finds your Python app's data and offers to bring it over: your chains,
controls, devices and settings. Your Python app keeps its own copy, so you can go back to it.

---

## Can I change how the overlays look?

Yes, in the [Rust app](/docs/rust-app-guide#make-them-yours). You can change the words, fonts and colors, add your own
pictures and sounds, and pick which toys and goals show. The Python app has no overlays.

---

## Can I run a chain with a key or a Stream Deck?

In the [Rust app](/docs/rust-app-guide#run-a-chain-with-a-key-or-a-stream-deck), yes: every chain can have its own
keyboard key, and a Stream Deck button can send it. With the Python app, use the
[local API](/docs/stream-connector-dev-guide-external-api) or a [Streamer.bot](/docs/stream-connector-dev-guide-streamer-bot)
action.

---

## Can I squeeze a toy to start a chain?

In the [Rust app](/docs/rust-app-guide#toy-sensors), yes, if your toy has a pressure or button sensor, or is a Lovense Max
or Nora. It can drive your other devices and move something on your avatar too. The Python app doesn't read sensors.

---

## My toy won't connect. What do I check?

The Python app reaches your toys through Intiface Central:

- Open Intiface Central, press **Start Server** and connect your toy there first.
- Check that the **Intiface** switch is on under **Configuration > Network**. On a new install it starts off.
- The app connects to Intiface Central when a chain or the chain editor needs it. **Rescan** in a chain's Intiface
  section picks up toys you switched on later.
- Intiface Central takes one app at a time, so don't run the Python app and the Rust app together.
- A toy talks to one app at a time too, so disconnect it in the Lovense app on your phone or PC.

For the Rust app, see [Toys not connecting](/docs/rust-app-guide#toys-not-connecting-lovense-intiface-and-bluetooth).
It covers Lovense over Bluetooth, the Lovense USB dongle, and what to do when your PC's Bluetooth stops working.

---

## Can it show my VRChat world or read my heart rate?

In the [Rust app](/docs/rust-app-guide#vrchat-account), yes. Sign in with your VRChat account on VRChat's own page,
and your world can show in the chatbox and on stream. A Bluetooth heart-rate band or Pulsoid adds your
[heart rate](/docs/rust-app-guide#heart-rate). VRChat doesn't make or support Stream Connector.

---

## Does Stream Connector run in the cloud?

No. Everything runs on your PC, and nothing listens on the public internet. The app only goes
online for the services you set up (like PiShock), plus a small check once a day for a new version.
On a new install every connection starts off, even that check, until you switch it on.

---

## Do I need to use every feature?

No. Each part works on its own. You can use any of these alone:

- VRChat only
- TikTok (through TikFinity) only
- Streamer.bot only
- OwO only
- PiShock only
- Intiface only
- GiggleTech only
- DG-LAB only
- Any combination, up to everything at once

---

## Can I use only VRChat?

Yes. OSC works on its own, with no TikTok or bot integration required.

---

## Can I use only TikTok?

Yes, with no VRChat required. TikTok events reach the app through **TikFinity**. Open it
on the same PC and connect it to your LIVE, and Stream Connector finds it by itself. There is no separate
TikTok login in the app.

---

## Can VRChat touch drive my devices?

Yes. SPS / OGB contact parameters drive your devices in real time (Intiface, OSC parameters,
PiShock, GiggleTech, DG-LAB, and the OwO vest at once), scaled to the live touch level, and output
stops when the touch ends.

---

## Which avatars work with live touch?

Any avatar with SPS touch zones, old or new. That includes avatars set up with Wholesome's SPS Configurator, because it
makes normal SPS zones. Poiyomi's TPS and PCS work too. Raliv's DPS doesn't send touches by itself, but VRCFury turns it into
SPS when you upload the avatar.

If nothing reacts, check in Unity that **Tools > VRCFury > Settings > Enable SPS Haptics** is ticked, then upload the avatar again.

---

## Is it safe to run?

Yes, and it's predictable:

- Everything runs on your PC
- No ports opened to the internet
- No remote control
- No telemetry
- No background services
- No silent updates: the app tells you about a new version, and you decide

Things happen because you set them up to.

---

## Can it damage or change my PC?

No. There are no kernel hooks, no driver installs, and no changes to Windows. The worst realistic
outcome is a setting that doesn't trigger the way you expected.

Device output is rate-limited, and PiShock shocks on live touch are held to a fixed safety limit.

---

## Where does my data go?

It stays on your PC, in the app's own folder:

```
Stream Connector/
└── saved/
    ├── app.db
    ├── config/
    └── controls/
```

`app.db` holds your settings, controls, chains, and logs. Delete the `saved/` folder and the app
starts fresh. The [File Structure](/docs/file-structure) page has the details.
