// Structured roadmap data. Rendered by components/Roadmap.js at /docs/roadmap.
// Keep this in sync with content/docs/changelog.md when a milestone ships.

export const ROADMAP_INTRO =
  'This is where Stream Connector is headed: what just landed, what is being worked on, and what ' +
  'comes next. Dates are targets, and details can change as the work goes on.';

// Status vocabulary. `key` maps to the CSS modifier (.status-<key>).
export const STATUSES = {
  planned: { label: 'Planned', note: 'Committed and specced, not started or in early work.' },
  progress: { label: 'In Progress', note: 'Actively being built right now.' },
  shipped: { label: 'Shipped', note: 'Landed in a release.' },
};

// Dated / named upcoming work. `date` is a human label ("TBD", "Q3 2026", ...).
export const ROADMAP = [
	{
		title: 'Rust Rewrite',
		status: 'progress',
		date: 'TBD',
		summary:
			'Stream Connector and VixForge Haptics Nexus are being rebuilt in Rust, with a new window. ' +
			'Each part is checked step by step against the current app, so it behaves the same. The Rust Rewrite page has the details.',
		points: [
			'Done: saved data, VRChat OSC, avatar loading, chains, live touch and live touch shapes',
			'Done: Intiface Central, PiShock and GiggleTech in chains and live touch, and Discord presence',
			'Built: DG-LAB Coyote V3, the OwO vest, Lovense, chatbox messages, starter chains and the setup assistant',
			'Built: PiShock over USB, and serial devices: your own builds, TCode strokers, OpenShock hubs and the Lovense USB dongle',
			'Screens: every screen is in. The Rust App Guide has a picture of each one',
			'Built: light and dark themes that can follow Windows, your own colors, and a fresh look',
			'Built: steps that wait a set time, starter chains made for your avatar, and an Automations screen',
			'Built: 18 overlays for OBS, OpenShock, printing, and the License screen',
			'Next: TikFinity, Streamer.bot and the local API'
		],
	},
	{
		title: 'Easter eggs',
		status: 'planned',
		date: 'TBD',
		summary:
			'Trying to break the app on purpose? It might have something to say about that. ' +
			'Easter eggs are coming to both the current app and the new Rust app.',
		points: [
			'They change what the app says, never what it does. Anything that would break something is still caught, same as now',
			'An easter egg never sets off a device, and the stop buttons always stop right away'
		],
	},
	{
		title: 'Joystick TV',
		status: 'progress',
		date: 'TBD',
		summary:
			'Joystick TV is coming to Stream Connector in the new Rust app. ' +
			'Tips, follows, subscriptions and chat commands from your Joystick TV stream can run your chains.',
		points: [
			'Built: signing in with your Joystick TV account, staying connected, and the four chain triggers',
			'Tips can be limited to an amount range or a tip menu item. Chat commands work like !buzz',
			'Built: goals, tip for time, timers, and waits and limits for chat commands',
			'Built: chat, tips and goals on your stream with the overlays',
			'Next: testing with streamers on live Joystick TV streams'
		],
	},
	{
		title: 'Chatbox messages',
		status: 'progress',
		date: 'TBD',
		summary:
			'Your VRChat chatbox can show a list of messages that take turns, and chains can post their own. ' +
			'Coming to the new Rust app.',
		points: [
			'Built: write a few lines, pick how long each one stays up, and they cycle in order or at random',
			'Built: the time and your avatar in a message, and a chain step that posts one, like "Thanks for the follow!"',
			'Built: your devices and their battery, the song playing on your PC, stream uptime, and CPU and RAM use',
			'Built: what viewers can do right now, and the name and tip that set a chain off',
			'Next: testing in VRChat'
		],
	},
	{
		title: 'Starter chains for streamers',
		status: 'progress',
		date: 'TBD',
		summary:
			'Ready-made chains you can add in one click and then make your own, instead of building every chain from scratch.',
		points: [
			'Built: Joystick TV tips at four sizes, follows, subscriptions, a !buzz chat command, and live touch',
			'They use the devices you have connected. PiShock starter chains only vibrate, and DG-LAB starts unticked',
			'Built: sets for your avatar: finishers near the end of a buzz, build-ups, !edge with drip, touch reactions, PCS lust, RimoShop positions and stream routines',
			'Next: sets for TikTok gifts once TikFinity is in the new app'
		],
	},
	{
		title: 'Setup assistant',
		status: 'progress',
		date: 'TBD',
		summary:
			'A first-run guide that finds what you have and gets your first chain working in a few clicks.',
		points: [
			'Built: it opens the first time you start the new app, and again from Support',
			'Finds VRChat, Intiface Central and the devices you have already set up',
			'Reads the avatar you are wearing and spots its SPS / OGB touch zones',
			'Offers the starter chains, then ends with a short, gentle test so you know it all works'
		],
	},
	{
		title: 'Lovense over Bluetooth',
		status: 'progress',
		date: 'TBD',
		summary:
			'Connect Lovense toys straight from the app over your PC\'s Bluetooth, with nothing else to install. ' +
			'Intiface Central keeps working just like it does now.',
		points: [
			'Built: connecting toys over your PC\'s Bluetooth, and using them in chains and live touch',
			'Built: the Lovense USB dongle, both models, for PCs without Bluetooth. Tested with a real Hush',
			'Vibration, rotation, thrusting, depth and air control, for the toys that have them',
			'We are also looking at toys with sensors, like Mission 2, sending what they feel back to your avatar'
		],
	},
	{
		title: 'Stream overlays',
		status: 'progress',
		date: 'TBD',
		summary:
			'Overlays for OBS that react to your stream, your chains and your toys. ' +
			'They live on the Stream Toys screen in the new Rust app, and run on your own PC.',
		points: [
			'Built: a tip jar, a spin wheel with your own prizes, tug of war, a hype meter, token rain and top tippers',
			'Built: a chat box, alerts, recent events, goals, and interaction text that shows what viewers can do right now',
			'Built: toy status, touch pulse, toy reactions, now playing, and starting soon, be right back and end screens',
			'Built: your own MP3 for any sound, each with its own volume',
			'Next: testing in OBS on live streams'
		],
	},
	{
		title: 'OpenShock',
		status: 'progress',
		date: 'TBD',
		summary:
			'OpenShock shockers work in the new Rust app next to PiShock ones, in chains, live touch and the emergency stop.',
		points: [
			'Built: connect with a token from your OpenShock account, with no PiShock account needed',
			'Built: your own shockers and ones shared with you, and your own OpenShock server if you run one',
			'Built: an OpenShock hub on a USB cable, as a serial device',
			'Next: testing with real shockers'
		],
	},
	{
		title: 'USB devices',
		status: 'progress',
		date: 'TBD',
		summary:
			'Plug devices into your PC with a USB cable and drive them straight from the new app, with no Intiface Central and no cloud service in between.',
		points: [
			'Built: your PiShock hub over USB. Its shockers keep working when PiShock\'s servers are down, and the emergency stop reaches them',
			'Built: your own Arduino or ESP32 build, with the line it should get for each power level',
			'Built: TCode strokers like OSR2 and SR6, OpenShock hubs, and the Lovense USB dongle',
			'Next: testing TCode and OpenShock with real devices'
		],
	},
	{
		title: 'Automations',
		status: 'progress',
		date: 'TBD',
		summary:
			'Everyday helpers in the new Rust app that run on their own, so you can stay in the moment.',
		points: [
			'Built: an AFK helper that stops your toys and posts an AFK line, then picks up again when you are back',
			'Built: face automation for avatars with face tracking but no tracker: blinks, eye movement and a mouth that follows your voice',
			'Built: chatbox reminders, outfit presets you can turn into chains, and a panic hotkey that stops everything',
			'Next: testing in VRChat'
		],
	},
	{
		title: 'Printers',
		status: 'progress',
		date: 'TBD',
		summary:
			'Yes, really: a chain can print. Hook up a label or receipt printer and print a viewer\'s name when they tip or subscribe.',
		points: [
			'Built: any printer Windows can already print to, over USB or Bluetooth, normal or receipt',
			'Built: you write the note, with places for the viewer\'s name, the tip and their message',
			'Built: a print limit for each stream, so a tip storm can\'t empty the roll',
			'Next: testing with real printers',
			'Small Bluetooth thermal printers that Windows has no driver for may follow later'
		],
	},
	{
		title: 'VixForge Haptics Nexus Release',
		status: 'planned',
		date: 'TBD',
		summary:
			'VixForge Haptics Nexus is the haptics-only edition, for VRChat and your devices. ' +
			'It leaves out the streaming side, so it stays small and focused.',
		points: [
			'Works with Intiface Central, Lovense, PiShock, OpenShock, the OwO vest, GiggleTech and DG-LAB Coyote V3',
			'Live touch from SPS / OGB, and a Custom OSC trigger that drives your devices from any avatar parameter',
			'Tune each motor on a toy separately, with its own Interval and Step',
			'Manage Filters lets you see and change which noisy avatar parameters the app ignores, with no restart',
			'Your settings, devices, controls, chains and logs live in one local file, saved/app.db, so backing up or starting fresh is easy'
		],
	},
	{
		title: 'VixForge Stream Connector Release',
		status: 'planned',
		date: 'TBD',
		summary:
			'VixForge Stream Connector is the full edition: everything in Haptics Nexus, plus your stream. ' +
			'Events from your stream can run chains and drive your devices.',
		points: [
			'TikTok gifts, subscriptions and diamond counts, through TikFinity',
			'Streamer.bot can run any chain, so its Twitch, YouTube, Kick and timer triggers can too'
		],
	},
];

// Ongoing focus areas with no single ship date.
export const FOCUS = [
  {
    title: 'Stability',
    text: 'Keeping the app steady through long, busy sessions, with chains that fire once and stop buttons that stop right away.',
  },
  {
    title: 'Broader device support',
    text: 'More devices, and more of what each device can do, working right out of the box.',
  },
  {
    title: 'Deeper VRChat integration',
    text: 'More from OSCQuery and SPS / OGB: richer live touch, smoother avatar changes, and values that stay in step with your avatar.',
  },
  {
    title: 'Better security',
    text: 'Watching for security fixes in the libraries the app uses, and updating them as fixes come out.',
  },
];

// Shipped milestones, newest first. Mirrors content/docs/changelog.md.
export const MILESTONES = [
  {
    version: 'v7.6.0',
    title: 'Free Haptics Nexus, a fresh look, and patterns that play as written',
    points: [
      'VixForge Haptics Nexus is now free and fully unlocked, and it no longer checks a license online',
      'On startup the app asks VRChat which avatar you are wearing, so you no longer have to change avatars first',
      'Crisp new icons, collapsible chain groups, taller chain cards, and a Clear Queue button on the toolbar',
      'Intiface patterns, PiShock Pulse, Burst and Oscillation, and OwO patterns now play exactly as you set them',
      'A Stepper option for Intiface Custom mode, and PiShock Pulse can now shock, vibrate or beep',
      'The PiShock Emergency Stop now stops every PiShock device instead of closing the app, plus a long list of chain, PiShock and OwO fixes',
    ],
  },
  {
    version: 'v7.5.0',
    title: 'GiggleTech, DG-LAB, and a plain-file rebuild',
    points: [
      'GiggleTech units are driven directly over your network, with no vendor router needed, and work in chains and live touch like any other device',
      'DG-LAB Coyote V3 over Bluetooth, on both channels, with strength and frequency per chain and a strength limit the app never goes above',
      'Saved data is no longer encrypted and now lives in a single saved/app.db; the old encryption keyed off the same machine that held the file, and it made the app look like ransomware to antivirus engines',
      'Every release is signed, honestly described: a self-signed certificate buys a stable publisher identity, not SmartScreen trust',
      'Licensing eased off - 90 days offline instead of 14, a daily rather than constant re-check, and a server outage no longer locks you out',
      'PiShock no longer cuts out during a live touch, and the 14-day beta expiry is gone entirely',
      'TikTok events now arrive exclusively through TikFinity; Python 3.13 and a fully re-audited dependency set',
    ],
  },
  {
    version: 'v7.4.0',
    title: 'Live touch shapes and PiShock safety',
    points: [
      'Seven live touch shapes (Steady, Hold, Edge, Climb, Pace, Peak, Tease) decide how a device expresses a touch over time, separately from how hard it is, across every device family',
      'PiShock can shock from a live VRChat touch, off by default and held to a fixed safety envelope, with placement guidance shown right in the chain editor',
      'SPS / OGB zones no longer come up empty on avatars whose contact receivers VRChat leaves switched off until asked',
      'Long PiShock runs split into parts correctly and respect each shocker\'s own reported limits',
    ],
  },
  {
    version: 'v7.3.0',
    title: 'Instant hard stop, quieter log, update checks',
    points: [
      'Clear Queue now forces an immediate full stop on every connected device (Intiface, PiShock, and OwO), including long-running and parallel patterns - every running action halts within a fraction of a second',
      'The on-screen activity log no longer floods with connection status messages; device connect/disconnect and heartbeat events update the indicators quietly and are still recorded',
      'The app checks for updates on launch and shows a non-blocking notice with a one-click download link, plus a new Changelog button and docs that open in your browser',
    ],
  },
	{
    version: 'v7.2.0',
    title: 'Manage Filters UI, unified filters database, clean backups',
    points: [
      'New Manage Filters window on the OSC Controls tab lets you browse, search, add, and remove parameter filters directly, with changes taking effect immediately without a restart',
      'OSC filters now live in a single unified SQLite database (filters.db) instead of two separate JSON files, reducing disk reads and writes; existing files migrate automatically on launch',
      'Backup (.bak) copies of your chains and control layouts are now cleanly routed into dedicated backup/ subfolders rather than cluttering your active working directories',
    ],
  },
  {
    version: 'v7.1.0',
    title: 'Discord Rich Presence',
    points: [
      'Optional Discord Rich Presence shows what you are running - product logo, an elapsed timer, a live status line (Idle / Waiting for VRChat / Connected to VRChat), and Website + Join Discord buttons - through your local Discord app only',
      'Edition-aware: Stream Connector and VixForge Haptics Nexus each appear with their own name and logo',
      'Turn it on or off under Configuration -> Edit Config; it sends no data to VixForge and adds no network calls',
    ],
  },
	{
    version: 'v7.0.0',
    title: 'Custom OSC trigger, motor-selection modes, hard stop',
    points: [
      'New Custom OSC trigger - point a chain at ANY incoming OSC parameter (not just SPS / OGB) and drive every enabled output from it, with Continuous (scaled) and Threshold (one-shot) rows plus per-row deadzone and scale',
      'Per-device motor selection for multi-actuator toys: Selected, All Motors, or Random Motors (a random subset re-rolled each trigger / touch-start), plus a Custom mode that gives each motor its own waveform and intensity at once',
      'Clear Queue now stops the chain that is currently running - cancels its remaining steps, halts continuous live-drive, and stops all device output - not just the pending queue',
    ],
  },
  {
    version: 'v6.12.0',
    title: 'Persistent logs & a quieter footprint',
    points: [
      'Logs now persist across sessions in a size-capped local database instead of being wiped each launch',
      'Saved PiShock devices are kept only in the encrypted local database (no plain-text copy)',
      'Reduced behaviours that antivirus and sandbox tools flag - fewer file overwrites, no unsolicited local-network broadcasts',
    ],
  },
  {
    version: 'v6.11.0',
    title: 'Licensing & encrypted settings',
    points: [
      'VixForge Haptics Nexus gained one-time license activation with a 14-day offline grace window',
      'Stored settings moved to an encrypted, machine-bound local database (secure.db)',
      'Added the License & Usage Terms page and refreshed Security & Licensing',
    ],
  },
  {
    version: 'v6.10.0',
    title: 'Per-actuator tuning & multi-motor drive',
    points: [
      'Per-actuator Interval and Step boxes tune each motor on a device independently',
      'Multi-motor toys now expose and drive every motor, with collapsible per-device cards',
      'Custom SPS/OGB contact names, plus per-edition theming and OSCQuery connection fixes',
    ],
  },
  {
    version: 'v6.9.0',
    title: 'Live VRChat touch (SPS / OGB)',
    points: [
      'VRChat SPS / OGB contact parameters became a first-class input, driving hardware in real time',
      'Full Buttplug command surface (vibrate, oscillate, constrict, inflate, linear depth, rotation) on protocol v4 with v3 fallback',
      'Continuous and threshold touch modes fanning out to Intiface, OSC, PiShock, and the OwO vest',
    ],
  },
  {
    version: 'v6.2.0',
    title: 'External API & Streamer.bot engine',
    points: [
      'Dedicated loopback-only External Integration API (port 8840) with exec / info / list endpoints',
      'Rewritten Streamer.bot 1.0.x WebSocket listener with a typed event system and backoff reconnects',
      'Unified execution pipeline for HTTP and Streamer.bot events, hardened against duplicate and malformed-payload execution',
    ],
  },
];
