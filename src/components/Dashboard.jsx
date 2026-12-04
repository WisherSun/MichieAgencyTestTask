const STATS = [
  { label: 'Monthly revenue', value: '$75,000' },
  { label: 'Active traders', value: '1,240', desktopOnly: true },
  { label: 'Payouts processed', value: '98%', gold: true },
];

const PURCHASES = [
  { name: '$100K Two-Step', price: '$549' },
  { name: '$50K Instant', price: '$299' },
  { name: '$200K Pro', price: '$899' },
];

const LINE = 'M0 86 C40 80 80 74 120 70 C160 66 190 66 220 66 C250 66 280 64 300 56 C330 44 350 34 380 28 C420 22 460 18 500 8 L520 2';

function RevenueChart() {
  return (
    <svg className="chart__svg" viewBox="0 0 520 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2c96d" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f2c96d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="areaX" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="areaMask">
          <rect width="520" height="100" fill="url(#areaX)" />
        </mask>
      </defs>
      <path d={`${LINE} L520 100 L0 100 Z`} fill="url(#area)" mask="url(#areaMask)" />
      <path d={LINE} fill="none" stroke="#f2c96d" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function Dashboard() {
  return (
    <div className="dash">
      <div className="float float--live">
        <span className="dot" /> Your firm is live · Day 7
      </div>

      <div className="dash__card">
        <div className="dash__head">
          <span className="dash__brand">
            <span className="dot" /> YOUR BRAND
          </span>
          <span className="dash__admin">ADMIN</span>
        </div>

        <div className="panel chart">
          <div className="chart__head">
            <span className="panel__title">Net Revenue Growth</span>
            <span className="chart__delta">+34.8%</span>
          </div>
          <RevenueChart />
        </div>

        <div className="stats">
          {STATS.map((s) => (
            <div key={s.label} className={`panel stat ${s.desktopOnly ? 'hide-mobile' : ''}`}>
              <span className="stat__label">{s.label}</span>
              <span className={`stat__value ${s.gold ? 'stat__value--gold' : ''}`}>{s.value}</span>
            </div>
          ))}
        </div>

        <div className="panel purchases hide-mobile">
          <span className="panel__title">Recent Challenge Purchases</span>
          <ul>
            {PURCHASES.map((p) => (
              <li key={p.name}>
                <span>{p.name}</span>
                <span className="text-gold">{p.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="float float--share hide-mobile">
        <svg className="ring" width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="none" stroke="#f2c96d" strokeWidth="4" strokeDasharray="7 4.2" />
        </svg>
        <div>
          <div className="float__label">Revenue share</div>
          <div className="float__value">50%</div>
        </div>
      </div>

      <div className="float float--markets hide-mobile">Forex · Futures · Crypto</div>
    </div>
  );
}
