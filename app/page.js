import Link from 'next/link';
import { BASE_PATH, SITE } from '@/lib/site.mjs';

const FEATURES = [
  {
    title: 'TikTok Live',
    icon: 'tiktok',
    text: 'Run chains on gifts, new subscribers and the stream\'s diamond total, delivered through TikFinity, with filters for gift value, gifter level, and subscribers or moderators.',
  },
  {
    title: 'Chains',
    icon: 'chains',
    text: 'Build multi-step automations with delays, random order, and priority queueing in the chain editor. You decide exactly what runs and when.',
  },
  {
    title: 'VRChat OSC',
    icon: 'osc',
    text: 'Finds VRChat and your avatar\'s parameters on its own through OSCQuery, and reloads your controls when you change avatars.',
  },
  {
    title: 'SPS / OGB Live-Touch',
    icon: 'touch',
    text: 'VRChat contact parameters (SPS / OGB) drive every enabled output in real time, scaled to the live touch level.',
  },
  {
    title: 'Intiface / Bluetooth Devices',
    icon: 'intiface',
    text: 'Vibrate, oscillate, constrict, inflate, linear depth, and rotation, with per-motor control and patterns. Buttplug v4 with automatic v3 fallback.',
  },
  {
    title: 'PiShock',
    icon: 'pishock',
    text: 'Shock, vibrate, and beep, built-in modes, and your own patterns, across owned or shared devices, all rate-limited.',
  },
  {
    title: 'OwO Haptics',
    icon: 'owo',
    text: 'Play your sensation files or build your own muscle patterns, plus continuous live-touch playback.',
  },
  {
    title: 'GiggleTech',
    icon: 'giggle',
    text: 'Drives GiggleTech units directly over your network, with no vendor router in the middle. Add each unit by IP and use it anywhere a device can go.',
  },
  {
    title: 'DG-LAB Coyote',
    icon: 'dglab',
    text: 'DG-LAB Coyote V3 over Bluetooth, on both channels, with strength and frequency per chain and a strength limit the app never goes above.',
  },
  {
    title: 'Streamer.bot + External API',
    icon: 'api',
    text: 'A native, local-only Streamer.bot integration for Twitch, YouTube, and Kick, plus a documented HTTP API for external tools.',
  },
];

const ICONS = {
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.5 2.5 4.5 5 5"/>',
  chains: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  osc: '<circle cx="12" cy="12" r="2"/><path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  touch: '<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>',
  intiface: '<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
  pishock: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  owo: '<path d="M8 3 4 6v14h16V6l-4-3-4 4z"/>',
  giggle: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/><path d="M2 9a14 14 0 0 1 20 0"/>',
  dglab: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  api: '<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5"/>',
};

const SHOTS = [
  { src: `${BASE_PATH}/docs-images/rust/chain-controls.png`, alt: 'Chain Controls in the new Rust app' },
  { src: `${BASE_PATH}/docs-images/rust/stream-toys.png`, alt: 'Stream Toys with the tip jar overlay in the new Rust app' },
  { src: `${BASE_PATH}/docs-images/rust/shock-controls.png`, alt: 'Shock Controls in the new Rust app' },
  { src: `${BASE_PATH}/docs-images/rust/chatbox.png`, alt: 'The Chatbox screen in the new Rust app' },
];

function Icon({ name }) {
  return <svg className="feat-ico" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />;
}

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <img className="hero-banner" src={`${BASE_PATH}/hero-banner.jpg`} alt="Stream Connector" width="1600" height="625" />
          <span className="eyebrow">Free for Windows</span>
          <h1>{SITE.tagline}</h1>
          <p className="sub">
            An interactivity app for streamers and avatar creators. It ties live events, VRChat
            avatars, and connected hardware together through chains you build, and it runs entirely
            on your PC.
          </p>
          <div className="hero-actions">
            <a href={SITE.links.streamConnector} className="btn primary" target="_blank" rel="noopener noreferrer">Download Free</a>
            <Link href="/docs" className="btn">Read the Docs</Link>
            <Link href="/docs/features" className="btn">Explore Features</Link>
            <a href={SITE.links.repo} className="btn" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
        </div>
      </section>

      <section className="section showcase">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">In testing</span>
            <h2>A first look at the new app</h2>
            <p>The Rust app is in testing, with a fresh window, the same chains, and new things like stream overlays you can make your own. Here is how it looks so far.</p>
          </div>
          <Link href="/docs/rust-app-guide" className="shot-frame" aria-label="Open the Rust App Guide">
            <span className="shot-bar"><i /><i /><i /></span>
            <img src={SHOTS[0].src} alt={SHOTS[0].alt} loading="lazy" />
          </Link>
          <div className="shot-row">
            {SHOTS.slice(1).map((s) => (
              <Link href="/docs/rust-app-guide" className="shot-thumb" key={s.src}>
                <img src={s.src} alt={s.alt} loading="lazy" />
              </Link>
            ))}
          </div>
          <p className="shot-more"><Link href="/docs/rust-app-guide">Tour every screen in the Rust App Guide</Link></p>
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <h2>Everything, unified</h2>
            <p>One app that connects live events, avatars, and hardware through the chains you build.</p>
          </div>
          <div className="grid">
            {FEATURES.map((f) => (
              <div className="card feature" key={f.title}>
                <Icon name={f.icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Built for real control</h2>
            <p>No forced workflows. No locked ecosystems. No cloud dependency. Everything runs locally.</p>
          </div>
          <div className="grid">
            <Link href="/docs/home" className="card">
              <h3>What it is</h3>
              <p>One app built around explicit, repeatable behavior.</p>
            </Link>
            <Link href="/docs/features" className="card">
              <h3>Full feature list</h3>
              <p>Every supported device and integration, documented in one place.</p>
            </Link>
            <Link href="/docs/additional-uses" className="card">
              <h3>Beyond streaming</h3>
              <p>Other ways people use it, beyond streaming.</p>
            </Link>
          </div>

          <div className="cta-band">
            <h2>Get it free</h2>
            <p>
              The Python app is free and fully unlocked, in both editions. Download it on Gumroad and
              pay what you like, or nothing. A paid Rust app is in testing, and the roadmap shows what
              is coming next.
            </p>
            <div className="hero-actions">
              <a href={SITE.links.streamConnector} className="btn primary" target="_blank" rel="noopener noreferrer">Stream Connector</a>
              <a href={SITE.links.hapticsNexus} className="btn" target="_blank" rel="noopener noreferrer">VixForge Haptics Nexus</a>
              <Link href="/docs/roadmap" className="btn">See the Roadmap</Link>
              <a href={SITE.links.vrchat} className="btn" target="_blank" rel="noopener noreferrer">VRChat Group</a>
              <a href={SITE.links.repo} className="btn" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
