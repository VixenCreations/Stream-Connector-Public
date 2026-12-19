import Link from 'next/link';
import { ROADMAP_INTRO, STATUSES, TESTING, NEXT, FOCUS, SHIPPED } from '@/lib/roadmap.mjs';

function StatusBadge({ status }) {
  const meta = STATUSES[status] || STATUSES.planned;
  return <span className={`status-badge status-${status}`}>{meta.label}</span>;
}

function Items({ items }) {
  return (
    <ul className="rm-list">
      {items.map((item) => (
        <li className="rm-row" key={item.title}>
          <div className="rm-head">
            <h3>{item.title}</h3>
            <StatusBadge status={item.status} />
          </div>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Roadmap() {
  return (
    <div className="roadmap">
      <p className="lead">{ROADMAP_INTRO}</p>

      <div className="roadmap-legend" aria-label="Status key">
        {Object.entries(STATUSES).map(([key, meta]) => (
          <span className="legend-item" key={key}>
            <StatusBadge status={key} />
            <span className="legend-note">{meta.note}</span>
          </span>
        ))}
      </div>

      <h2>In testing now</h2>
      <p>
        All of this is in the new Rust app, which testers are trying now. The{' '}
        <Link href="/docs/rust-rewrite">Rust Rewrite</Link> page has the status of every part.
      </p>
      <Items items={TESTING} />

      <h2>Coming next</h2>
      <Items items={NEXT} />

      <h2>Always working on</h2>
      <ul className="rm-lines">
        {FOCUS.map((f) => (
          <li key={f.title}>
            <strong>{f.title}:</strong> {f.text}
          </li>
        ))}
      </ul>

      <h2>Just shipped</h2>
      <p>The latest updates to the free Python app.</p>
      <ul className="rm-shipped">
        {SHIPPED.map((s) => (
          <li key={s.version}>
            <span className="ms-version">{s.version}</span>
            <span>{s.text}</span>
          </li>
        ))}
      </ul>

      <p className="roadmap-foot">
        The <Link href="/docs/changelog">changelog</Link> has every release in full.
      </p>
    </div>
  );
}
