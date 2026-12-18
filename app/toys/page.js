export const metadata = {
  title: 'Verified toys and devices',
  description: 'The toys and devices we have tested with Stream Connector, and what the app does with each one.',
};

const LOVENSE = [
  {
    name: 'Lovense Max 2',
    href: 'https://www.lovense.com/r/shq6h8',
    img: 'https://cdn.lovense.com/UploadFiles/web/affiliate/20220406/b2ac729acf7f40bba06abf575bd43417.gif',
    width: 800,
    height: 280,
    text: 'Vibration and the air pump (constrict), both in chains and patterns.',
  },
  {
    name: 'Lovense Hush 2',
    href: 'https://www.lovense.com/r/8phoq9',
    img: 'https://cdn.lovense.com/UploadFiles/web/affiliateMaterials/20250710/52c6ea7cc8c34034871cc3d75f0c42f0.jpg',
    width: 800,
    height: 280,
    text: 'Vibration from chains, patterns and live touch.',
  },
  {
    name: 'Lovense Solace',
    href: 'https://www.lovense.com/r/8clplz',
    img: 'https://cdn.lovense.com/UploadFiles/web/affiliateMaterials/20231112/c610131842e1405cb3034240b7d90079.jpg',
    width: 728,
    height: 90,
    text: 'Thrusting speed from chains and patterns. With live touch, the speed follows how fast the contact moves.',
  },
];

const OTHER = [
  {
    name: 'PiShock',
    href: 'https://store.pishock.com/',
    cta: 'Visit the PiShock store',
    text: 'Shock, vibrate and beep, with built-in modes and your own patterns, on your own or shared devices.',
  },
  {
    name: 'OwO haptic vest',
    href: 'https://owogame.com/shop/',
    cta: 'Visit the OwO shop',
    text: 'Plays your sensation files or muscle patterns you build, plus live touch.',
  },
];

export default function ToysPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Verified toys and devices</h1>
          <p className="sub">
            We have tested every one of these with Stream Connector. Here is what the app does with each.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Lovense</h2>
            <p>Lovense toys connect through Intiface Central. The new Rust app, now in testing, can also connect them on its own, over Bluetooth or the Lovense USB dongle.</p>
          </div>
          <div className="device-list">
            {LOVENSE.map((t) => (
              <div className="card device" key={t.name}>
                <a href={t.href} className="device-banner" target="_blank" rel="sponsored noopener">
                  <img src={t.img} width={t.width} height={t.height} alt={t.name} />
                </a>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <a href={t.href} className="btn" target="_blank" rel="sponsored noopener">Get it from Lovense</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>More devices</h2>
          </div>
          <div className="device-list">
            {OTHER.map((d) => (
              <div className="card device" key={d.name}>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
                <a href={d.href} className="btn" target="_blank" rel="noopener noreferrer">{d.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="disclosure">
        The Lovense links are affiliate links. If you buy through one, we may earn a commission at no extra cost to you.
      </p>
    </>
  );
}
