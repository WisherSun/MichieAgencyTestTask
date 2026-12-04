import { Trophy, Check, Arrow } from './Icons.jsx';
import Dashboard from './Dashboard.jsx';

const FEATURES = ['Launch in 7 days', 'No monthly fees', 'Capital backing included'];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <svg className="hero__line" viewBox="0 0 1440 846" preserveAspectRatio="none" aria-hidden="true">
        <path d="M40 686 L1440 216" />
      </svg>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="badge">
            <Trophy />
            <span>Best White Label Prop Firm 2026 · FinanceFeeds</span>
          </div>

          <h1 className="hero__title">
            <span>Your Brand.</span>
            <span className="text-gold">Our Capital.</span>
          </h1>

          <p className="hero__text">
            <span className="hide-mobile">Launch your own prop trading firm in 7 days. </span>
            We handle the technology, capital, risk and payouts — you focus on growing your brand.
          </p>

          <ul className="chips">
            {FEATURES.map((f) => (
              <li key={f} className="chip">
                <Check />
                {f}
              </li>
            ))}
          </ul>

          <div className="hero__cta">
            <a href="#" className="btn btn--gold btn--lg">
              Book a Demo <Arrow />
            </a>
            <a href="#" className="link-pricing">
              See pricing →
            </a>
          </div>

          <p className="hero__note">
            One-time setup from $3,000 <span className="hide-mobile">·</span>
            <br className="show-mobile" /> Powered by FPFX Tech
          </p>
        </div>

        <Dashboard />
      </div>
    </section>
  );
}
