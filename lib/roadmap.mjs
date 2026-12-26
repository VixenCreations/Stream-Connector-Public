// Roadmap data. Rendered by components/Roadmap.js at /docs/roadmap.
// One short line per item. The details belong on the Rust Rewrite page and in the changelog.
// Add the newest version to SHIPPED when content/docs/changelog.md gets one.

export const ROADMAP_INTRO =
  "The Rust app's first release is planned for January 2, 2027. It isn't out yet, and testers have version 1.2.0 now. Each part is ready when testing says so.";

// Status vocabulary. The key maps to the CSS modifier (.status-<key>).
export const STATUSES = {
  live: { label: "Live testing", note: "Testers use it on real streams and devices." },
  waiting: { label: "Needs testing", note: "In the test app, waiting for its first real try." },
  progress: { label: "Up next", note: "Built, and coming in the next test app." },
  planned: { label: "Planned", note: "Not started yet." },
};

// Everything in the Rust test app right now.
export const TESTING = [
  {
    title: "Joystick TV",
    status: "live",
    text: "Tips, follows, subscriptions and chat commands run your chains.",
  },
  {
    title: "Lovense over Bluetooth",
    status: "live",
    text: "Connect your toys straight from the app, with nothing else to install.",
  },
  {
    title: "PiShock",
    status: "live",
    text: "Your shockers in chains, over the internet or USB, with an Emergency Stop for all of them.",
  },
  {
    title: "Live touch",
    status: "live",
    text: "Your devices follow touch on your avatar.",
  },
  {
    title: "Panic hotkey",
    status: "live",
    text: "One key stops every device and clears the queue, from any program.",
  },
  {
    title: "Stream overlays",
    status: "live",
    text: "Overlays for OBS, like a tip jar, a spin wheel and a chat box.",
  },
  {
    title: "Chatbox messages",
    status: "live",
    text: "Messages that take turns in your VRChat chatbox.",
  },
  {
    title: "Setup and starter chains",
    status: "live",
    text: "Finds your devices, then adds ready-made chains in one click.",
  },
  {
    title: "Goals, tip for time and timers",
    status: "waiting",
    text: "Goals your viewers fill up, tips that buy time, and chains that run every few minutes.",
  },
  {
    title: "Automations",
    status: "waiting",
    text: "An AFK helper, face automation, reminders and outfits.",
  },
  {
    title: "VRChat controls",
    status: "waiting",
    text: "Chains that move you, switch or resize your avatar, and work the camera.",
  },
  {
    title: "OpenShock",
    status: "waiting",
    text: "Your OpenShock shockers, right next to your PiShock ones.",
  },
  {
    title: "OwO vest and DG-LAB Coyote",
    status: "waiting",
    text: "Both work in chains and live touch, like in the Python app.",
  },
  {
    title: "USB devices",
    status: "waiting",
    text: "OpenShock hubs, TCode strokers and your own builds, over a cable.",
  },
  {
    title: "Printing",
    status: "waiting",
    text: "A printed note for every tip, on a normal or receipt printer.",
  },
  {
    title: "Live reaction",
    status: "waiting",
    text: "Your webcam slams onto the stream when a chain goes off, so viewers see it in VR and in real life.",
  },
  {
    title: "Chat commands for overlays",
    status: "waiting",
    text: "Viewers spin the wheel or ask for the top tippers, and your mods put up your screens.",
  },
  {
    title: "TikTok, Streamer.bot and the local API",
    status: "waiting",
    text: "Gifts, subs and other stream events run your chains, like in the Python app.",
  },
  {
    title: "Pick your features",
    status: "waiting",
    text: "Switch off what you don't use, like VRChat, toys or stream tools, and the app hides it.",
  },
  {
    title: "Overlays your way",
    status: "waiting",
    text: "Your own words, fonts, colors and pictures on every overlay, and you pick which toys and goals show.",
  },
  {
    title: "Follows, raids and chat from anywhere",
    status: "waiting",
    text: "Events from TikTok and Streamer.bot run your chains too, like the ones from Joystick TV.",
  },
  {
    title: "Keyboard keys for chains",
    status: "waiting",
    text: "Run a chain with one key from any program, or with a Stream Deck button.",
  },
  {
    title: "Backup and restore",
    status: "waiting",
    text: "All your chains and settings in one file, ready for another PC.",
  },
  {
    title: "Shock limit",
    status: "waiting",
    text: "One limit that no PiShock or OpenShock shock ever goes over.",
  },
  {
    title: "Boops, leashes and speed",
    status: "waiting",
    text: "Any contact or PhysBone of your avatar drives your devices, and so does how fast something moves.",
  },
  {
    title: "Toy sensors",
    status: "waiting",
    text: "Squeeze, press or move a toy to start a chain or move something on your avatar.",
  },
  {
    title: "Easter eggs",
    status: "waiting",
    text: "For anyone who tries to break the app on purpose. They change what it says, never what it does.",
  },
  {
    title: "Hidden names",
    status: "waiting",
    text: "Keeps rude names and trolls off your overlays, and out of your chains if you like.",
  },
  {
    title: "Addresses and ports",
    status: "waiting",
    text: "Point the app at another PC or port without opening a file.",
  },
  {
    title: "Moving over from the Python app",
    status: "waiting",
    text: "The new app finds your chains, devices and settings, and brings them over.",
  },
  {
    title: "VRChat in a shared home",
    status: "waiting",
    text: "The app sticks to the VRChat on your own PC when someone else at home plays too.",
  },
  {
    title: "Connections off until you pick them",
    status: "waiting",
    text: "On a new install, everything that connects to something starts off, in this app and in the Python app.",
  },
  {
    title: "VRChat account",
    status: "waiting",
    text: "Sign in with your VRChat login and two-factor code to show your world in the chatbox and on stream, and to boop your friends.",
  },
  {
    title: "VRChat extras in chains",
    status: "waiting",
    text: "Dolly shots, eye moves, reaction faces, poses, media keys and world invites when a chain runs, and viewers can ask for a camera shot.",
  },
  {
    title: "Hand gestures",
    status: "waiting",
    text: "Hold a hand gesture to start a chain, or to stop everything hands-free in VR.",
  },
  {
    title: "VR body tracking and sleep mode",
    status: "waiting",
    text: "Poses with virtual trackers, couple poses too, and a sleep mode that notices when you doze off.",
  },
  {
    title: "Heart rate",
    status: "waiting",
    text: "Your heart rate from a Bluetooth band or Pulsoid, in the chatbox and on your avatar, with a stop line for your devices.",
  },
  {
    title: "Command Log Center",
    status: "waiting",
    text: "Every log in one place, a log for each part of the app, each with its own debug switch.",
  },
  {
    title: "VRChat pages",
    status: "waiting",
    text: "Search every world by name and tag, including how its author says AI was used, and see who's in your world, your friends, your groups, your stuff and your blocks.",
  },
  {
    title: "VRChat log",
    status: "waiting",
    text: "See everyone in your instance, and start chains when people join or leave, drop a sticker or take a photo.",
  },
  {
    title: "Right-click menus",
    status: "waiting",
    text: "Right-click anything to copy, paste, or use its buttons.",
  },
  {
    title: "A tidier menu",
    status: "waiting",
    text: "Devices, App Connections, Streamer Connections and Networking in place of Configuration, and Overlays, Joystick Tools and Extras in place of Stream Toys.",
  },
  {
    title: "Chatbox formatting",
    status: "waiting",
    text: "The app lays out your chatbox messages for you, so VRChat never cuts them off.",
  },
];

// What comes after the current test app, in order.
export const NEXT = [
  {
    title: "Friends, worlds, instances and uploads",
    status: "progress",
    text: "Your whole friends list, My Stuff sorted by your own VRChat favorite groups, likes and dislikes for worlds, VRChat's own world lists, instance search, and uploads of prints, stickers, emoji and pictures.",
  },
  {
    title: "Rust app release",
    status: "planned",
    text: "The first release, planned for January 2, 2027: on sale in both editions, with a Free tier and a 7-day trial of everything. The Python app stays free.",
  },
  {
    title: "More devices",
    status: "planned",
    text: "We're looking at Mission 2's touch sensor and small Bluetooth printers.",
  },
];

// Ongoing work with no finish line.
export const FOCUS = [
  { title: "Stability", text: "Long, busy sessions that stay steady, and stop buttons that stop right away." },
  { title: "Devices", text: "More devices, and more of what each one can do." },
  { title: "VRChat", text: "Richer live touch and smoother avatar changes." },
  { title: "Security", text: "Library updates as soon as fixes come out." },
];

// The newest releases of the Python app, newest first. The changelog has the rest.
export const SHIPPED = [
  { version: "v7.7.0", text: "A new install connects to nothing until you switch it on, the app only reaches for your toys and TikFinity when a chain uses them, and a new Accessibility window can read the app aloud and switch to OpenDyslexic." },
  { version: "v7.6.8", text: "Touches always let go, and boops, headpats and other contacts drive your devices the way they should." },
  { version: "v7.6.7", text: "The app only follows the VRChat on your own PC, and everything inside it is up to date." },
  { version: "v7.6.6", text: "PiShock keeps working while its website is down, and old avatar controls clean themselves up." },
  { version: "v7.6.5", text: "TikTok gift chains run the way they should, combos and big gifts included." },
  { version: "v7.6.4", text: "The OwO app and the Visualizer both feel your sensations, and the app loads the avatar you're wearing." },
  { version: "v7.6.3", text: "PiShock logins and devices work again after PiShock changed its servers." },
  { version: "v7.6.2", text: "A quieter log when a toy drops out, and GiggleTech and DG-LAB no longer get skipped in a chain." },
  { version: "v7.6.1", text: "Live touch works on avatars uploaded with a newer VRCFury." },
  { version: "v7.6.0", text: "Haptics Nexus is free, with a fresh look and patterns that play as written." },
];
