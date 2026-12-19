// Roadmap data. Rendered by components/Roadmap.js at /docs/roadmap.
// One short line per item. The details belong on the Rust Rewrite page and in the changelog.
// Add the newest version to SHIPPED when content/docs/changelog.md gets one.

export const ROADMAP_INTRO =
  "There are no dates yet. Each part is ready when testing says so.";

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
    text: "Your shockers in chains, with an Emergency Stop for all of them.",
  },
  {
    title: "Live touch",
    status: "live",
    text: "Your devices follow touch on your avatar.",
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
    title: "Joystick TV goals and timers",
    status: "waiting",
    text: "Tip goals, tip for time, and chains that run every few minutes.",
  },
  {
    title: "Automations",
    status: "waiting",
    text: "An AFK helper, face automation, reminders, outfits and a panic hotkey.",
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
    text: "PiShock and OpenShock hubs, TCode strokers and your own builds, over a cable.",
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
];

// What comes after the current test app, in order.
export const NEXT = [
  {
    title: "Overlays your way",
    status: "progress",
    text: "Your own words, fonts, colors and pictures on every overlay, and you pick which toys and goals show.",
  },
  {
    title: "Follows, raids and chat from anywhere",
    status: "progress",
    text: "Events from TikTok and Streamer.bot run your chains too, like the ones from Joystick TV.",
  },
  {
    title: "Keyboard keys for chains",
    status: "progress",
    text: "Run a chain with one key from any program, or with a Stream Deck button.",
  },
  {
    title: "Backup and restore",
    status: "progress",
    text: "All your chains and settings in one file, ready for another PC.",
  },
  {
    title: "Shock limit",
    status: "progress",
    text: "One limit that no PiShock or OpenShock shock ever goes over.",
  },
  {
    title: "Rust app release",
    status: "planned",
    text: "On sale in both editions, with a Free tier to try first. The Python app stays free.",
  },
  {
    title: "More devices",
    status: "planned",
    text: "We're looking at toys with sensors, like Mission 2, and small Bluetooth printers.",
  },
  {
    title: "Easter eggs",
    status: "planned",
    text: "For anyone who tries to break the app on purpose. They change what it says, never what it does.",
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
  { version: "v7.6.7", text: "The app only follows the VRChat on your own PC, and everything inside it is up to date." },
  { version: "v7.6.6", text: "PiShock keeps working while its website is down, and old avatar controls clean themselves up." },
  { version: "v7.6.5", text: "TikTok gift chains run the way they should, combos and big gifts included." },
  { version: "v7.6.4", text: "The OwO app and the Visualizer both feel your sensations, and the app loads the avatar you're wearing." },
  { version: "v7.6.3", text: "PiShock logins and devices work again after PiShock changed its servers." },
  { version: "v7.6.2", text: "A quieter log when a toy drops out, and GiggleTech and DG-LAB no longer get skipped in a chain." },
  { version: "v7.6.1", text: "Live touch works on avatars uploaded with a newer VRCFury." },
  { version: "v7.6.0", text: "Haptics Nexus is free, with a fresh look and patterns that play as written." },
];
