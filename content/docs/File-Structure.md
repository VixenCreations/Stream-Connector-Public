This page describes how Stream Connector is laid out on disk. Everything it saves lives under a
single `saved/` folder next to the app, so it is easy to back up and easy to reset.

---

## Root

```
Stream Connector/
├── Stream Connector.exe
├── uninstall.exe
├── Open-Source Licenses.txt
├── Streamer Kit/             (Stream Connector only)
└── saved/
```

The installer puts it in `%LOCALAPPDATA%\Programs` unless you pick another folder. `Streamer Kit` has the
ready-made Streamer.bot actions and some art for your stream.

Delete `saved/` and the app starts fresh. That is the whole reset procedure.

---

## saved/

```
saved/
├── app.db
├── config/
└── controls/
```

**`app.db` is the important one.** It is a single SQLite database holding your settings, your OSC
filters, your avatar control layouts, your chains, and the app's logs.

**To back up your setup,** close the app and copy the whole `saved` folder. Your chains and settings are in
`app.db`, and the folders next to it have your GiggleTech units, ports and sensation files.

It is a plain, unencrypted database. Anything you put in it (a PiShock API key, a license key) is
readable by anything that can read the file, so treat it the way you would treat any other file in
your user profile.

> **Upgrading from 7.3.0 or earlier?** The app used to keep several separate databases and a folder
> of JSON files. On first launch it folds them all into `app.db` automatically. Your originals are
> kept in `saved/controls/backup/`, so nothing is thrown away.

---

## saved/config/

```
saved/config/
├── devices/
│   └── giggletech_devices.json   (your GiggleTech units: name, IP, port)
├── owo/
├── routing/
│   └── endpoints.json            (OSC, Intiface, TikFinity, webhook, Streamer.bot, GiggleTech, DG-LAB)
└── userdata/
```

Edit `endpoints.json` if you need to move a port or point the app at a different address. Everything
else in here the app manages for you.

GiggleTech units stay in a plain JSON file on purpose. They are LAN addresses, not secrets, and
keeping them editable makes it easy to fix a unit that changed IP.

---

## saved/controls/

```
saved/controls/
├── backup/
├── export/
└── owo/
```

- **`backup/`** holds automatic backups, including the pre-upgrade copies of your old chain files.
- **`export/`** is where Export writes to, and where you put a file to import.
- **`owo/`** holds your `.owo` sensation files.

Your live chains and control layouts are no longer loose JSON files. They live in `app.db` with
version history, which is why the old `chains/` folder is gone.

---

## Notes

- Everything persistent lives under `saved/`.
- Logs are in `app.db`, one table per part of the app, and they survive across runs.
- If something fails, the logs record the cause.

---

## The Rust app

The [Rust app](/docs/rust-rewrite) uses the same layout and adds these:

| Folder | What's in it |
| --- | --- |
| `saved/sounds/` | The MP3s you picked for your overlays |
| `saved/pictures/` | The pictures and clips you added for your overlays |
| `saved/support/` | The log files you save from **Support** |
| `backup/settings/` | The backups you make under **Configuration > Backup** |
| `backup/` | What you had before a restore, or before you brought over your Python app's data |

You don't need to edit `endpoints.json` there. **Configuration > Addresses and ports** changes it for you.
