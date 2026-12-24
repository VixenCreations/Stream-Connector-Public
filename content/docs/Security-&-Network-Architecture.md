This page lists every port and connection Stream Connector uses. If the app opens a port or makes an
outbound connection, it's listed here. Features you don't use stay off.

Each connection has its own switch: under **Configuration > Network** in the Python app, and under
**Features** in the Rust app, where they carry a **Network** tag. On a new install every one of them
starts off, in both apps and both editions, so the app connects to nothing you didn't pick. If you had
the app before, your connections stay as they were.

The tables cover the free Python app, in both editions. What the [Rust app](/docs/rust-rewrite) does
differently is [further down](#the-rust-app).

---

## Where the settings live

Network settings are local and yours to edit. There is no cloud dashboard and no remote
configuration.

```
saved/config/routing/
  └── endpoints.json        (ports, hosts, and related network settings)
```

If you change ports, change them here; otherwise the defaults apply. The Rust app has them on a screen too, under
**Configuration > Addresses and ports**.

---

## Ports on your PC

Everything the app listens on is bound to `127.0.0.1`, so nothing outside your PC can reach it.

| Port | What it's for |
| --- | --- |
| UDP `33776` (Haptics Nexus: `33876`) | Receives avatar values from VRChat. If the port is taken, the app picks the next free one |
| TCP `8085` (Haptics Nexus: `8185`) | OSCQuery, which lets VRChat see the app. Also moves to the next free port |
| TCP `8832` | The app's own control surface, used by TikFinity and local tools |
| TCP `8840` | The [External API](/docs/stream-connector-dev-guide-external-api) for your scripts and tools |

Both APIs turn away requests that come from a web page on another site.

---

## Connections on your PC

| Goes to | Address | What it's for |
| --- | --- | --- |
| VRChat | UDP `127.0.0.1:9000` | Sends avatar values and inputs |
| Intiface Central | `ws://127.0.0.1:12345` | Toys |
| TikFinity | `ws://127.0.0.1:21213` | TikTok events, Stream Connector only |
| Streamer.bot | `ws://127.0.0.1:8080` | Twitch, YouTube and Kick events, Stream Connector only |
| Discord | Discord's local pipe | Rich Presence, which you can turn off |

VRChat and the app find each other with mDNS, the standard way programs announce themselves on a local
network. The announcement holds the app's name and its two VRChat ports, nothing else.
The app only follows a VRChat on the same PC and ignores one on another device.

---

## Devices on your network or over Bluetooth

| Device | How | Notes |
| --- | --- | --- |
| OwO vest | UDP port `54020`, to the OwO app | Only when one of your chains uses the vest. Finds the OwO app with a broadcast on your network. The OwO app drives the vest |
| GiggleTech | UDP to each unit's IP, port `8888` | The app only sends. Addresses are in `saved/config/devices/giggletech_devices.json` |
| DG-LAB Coyote | Bluetooth | Each channel has a strength limit, and the app never goes above it |

---

## Connections to the internet

| Goes to | When | What it's for |
| --- | --- | --- |
| PiShock: `broker`, `api`, `auth` and `ps` on `pishock.com` | Once you enter a PiShock login | Commands over secure WebSocket, account and device lookups over HTTPS |
| DG-LAB relay: `ws.dungeon-lab.cn` | Only in relay mode | Pairs with the DG-LAB phone app by QR code. Bluetooth is the default |
| This website | Once a day with the **Update check** switch on, and whenever you ask it to check | Downloads a small `version.json` file to see whether a new version is out |

The update check sends nothing about you or your setup, and the app never downloads or installs
anything else.

---

## The Rust app

The Rust app is still in testing. It uses the same ports and connections as above for VRChat, Intiface
Central, TikFinity, Streamer.bot, both local APIs, the OwO vest, GiggleTech, DG-LAB, PiShock, Discord and
the update check. These are different:

| What | Address | When |
| --- | --- | --- |
| Stream overlays | TCP `127.0.0.1:8790`, or the next free port | Only when you turn overlays on |
| Live reaction (your webcam) | The overlay address above | Only while you switch it on. The picture stays on your PC |
| Joystick TV | `joystick.tv` and `api.joystick.tv` | Once you connect your channel. Signing in opens your browser, and the answer comes back to a port on your own PC |
| OpenShock | `api.openshock.app`, or your own server | Once you connect with a token |
| Lovense | Bluetooth, or the Lovense USB dongle | When you turn it on |
| Serial devices and PiShock over USB | A USB cable | When you turn them on |
| VRChat account | `api.vrchat.cloud` over HTTPS, and `pipeline.vrchat.cloud` over secure WebSocket | Only once you switch on **VRChat account** and sign in. The secure WebSocket only receives, and the app uses it for your own world changes and boops. The app asks how many people are online every 10 minutes, and only while a chatbox message uses `{vrchat_online}` |
| World pictures | `api.vrchat.cloud`, `files.vrchat.cloud` or `assets.vrchat.com` | While you're signed in, once for each world you join, for the world card and the Now visiting overlay |
| Pulsoid | `dev.pulsoid.net` over secure WebSocket | Only once you save a Pulsoid token. It only receives your heart rate |
| Heart-rate band | Bluetooth | Only the band you picked after you pressed **Scan** |

Switch the local API off under **Features**, and ports `8832` and `8840` stay closed. VRChat, TikFinity and
Streamer.bot have their own switches there too.

**VR body tracking**, which starts off, lets VRChat send the app your headset's position, over the same OSC
connection on your PC. The app's virtual trackers go back to VRChat the same way.

A few things stay on your PC and use no connection at all: backups, the sounds and pictures you add, and the
keyboard keys for your chains. For the keys, the app asks Windows for the ones you picked, so it never sees
what you type. A toy's sensor only leaves the app if you pick an avatar parameter for it, and then it goes to
VRChat on your PC.

### License check

The free Python app makes no license calls, in either edition. The Rust app makes none while it's in
testing. Once it's released, it checks your license or trial key with Gumroad when you activate it, then about once a
day. It sends the license key and the product's ID, nothing else. Without a key it runs on the Free Tier
and makes no license calls.

---

## Safety

- One chain runs at a time, in priority order
- Device output is rate-limited
- Hard stops: Clear Queue and the PiShock Emergency Stop
- Reconnects wait longer after each failure instead of retrying in a tight loop
- A setting the app can't read never drives a device

---

## Summary

- Nothing is exposed to the internet
- Every connection is listed on this page
- No hidden listeners or background connections
