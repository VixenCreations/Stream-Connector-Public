> **Download:** Get the free Python app on Gumroad:
> [Stream Connector](https://vixenlicous.gumroad.com/l/stream-connector-free) or
> [VixForge Haptics Nexus](https://vixenlicous.gumroad.com/l/haptics-nexus-free). Both are free and
> fully unlocked.

---

## Requirements

- Windows 10 or 11 (64-bit)
- VRChat (optional, only if you use OSC)
- TikFinity (optional, and how TikTok events reach the app)
- PiShock, OwO, Intiface, GiggleTech, or DG-LAB devices (all optional)

---

## First launch

1. Run the setup file you downloaded from Gumroad.
2. If Windows SmartScreen warns you, click **More info**, then **Run anyway**. The app isn't signed with a trusted certificate yet.
3. Click through the installer. Leave **Desktop shortcut** ticked if you want one.
4. Open the app from the Start menu, or tick the **Start** box on the installer's last page.
5. Approve the one-time Windows Firewall prompt if it appears, so the application can use its local OSC and WebSocket connections.

The installer and the app run as a standard user and never ask for administrator rights. The app
installs to `%LOCALAPPDATA%\Programs\Stream Connector` (or `VixForge Haptics Nexus`) unless you pick
another folder, and keeps your settings in the `saved` folder there. No account, login, or
activation step is required.

Your Gumroad download also shows a key. The app doesn't need it. It's for the role on our
[Discord](https://discord.com/invite/3vbJCKcPtJ): run `/verify` there and paste it.

---

## Updating and uninstalling

- **Update:** close the app and run the new setup file. Your settings, chains and devices stay as they are.
- **Uninstall:** use **Settings > Apps** in Windows. Your settings are kept unless you tick
  **Settings and data** in the uninstaller.

---

## Initial configuration

1. Click **Configuration** in the sidebar.
2. Press **Network** and switch on the connections you use, like VRChat and OSC or PiShock. On a new install
   they all start off, so the app connects to nothing you didn't pick. VRChat and OSC, TikTok, Streamer.bot
   and the local API start working the next time you open the app.
3. Set only the integrations you intend to use.

Optional settings include:

- PiShock username and API key
- Discord Rich Presence, on or off
- GiggleTech units (name, IP, and port)
- DG-LAB pairing

VRChat needs nothing else here. Switch on **VRChat and OSC** under **Network**, turn on OSC in VRChat (Action Menu > Options > OSC > Enabled), and the app finds it.

Any integration you do not use can be left blank without affecting the others.

The app doesn't need your TikTok username, because your gifts come in through TikFinity. If your version still has a
box for it, leave it empty.

---

## TikTok through TikFinity (optional)

1. Open the TikFinity app on the same PC and connect it to your LIVE.
2. Open Stream Connector. It finds TikFinity by itself, so there's nothing to type in.
3. Make a chain, set its trigger to a gift, a new subscriber or a diamond total, and save it.

If your gifts run nothing, check that TikFinity is open and connected. The app keeps looking for it, so the order you open them in doesn't matter.

---

## Streamer.bot integration (optional)

For automation across Twitch, YouTube, and Kick, connect Streamer.bot:

1. Install [Streamer.bot](https://streamer.bot/).
2. Extract and launch it.
3. Open **Servers / Clients > WebSocket Server**.
4. Start the server on `127.0.0.1:8080` (the default).
5. Stream Connector connects automatically and subscribes to events.

When connected, the WebSocket Server panel shows an active client and confirmed subscription.
For the full integration walkthrough, see the [Streamer.bot guide](/docs/stream-connector-dev-guide-streamer-bot).

---

## Importing the ready-made actions

The `Streamer Kit\Streamerbot Example` folder in Stream Connector's install folder has ready-made Streamer.bot actions for
Twitch, YouTube and Kick events:

1. Open `Stream Connector Actions (Streamer.bot import).txt` and copy all of it.
2. In Streamer.bot, choose **Import** and paste it.
3. Confirm the import warning. Streamer.bot warns on any imported code by design; this is expected.
4. In Stream Connector, make a chain for each event you want, named like the action: `Twitch Sub`,
   `Twitch Cheer`, `Kick Follow` and so on.

The [Streamer.bot guide](/docs/stream-connector-dev-guide-streamer-bot#ready-made-actions) lists
every action and the chain it runs.

---

## Notes

- Everything runs locally
- No cloud services are required
- No accounts are needed
- No usage tracking is performed

If something does not trigger as expected, check the logs first; the cause is almost always a
configuration setting that needs adjusting.
