import { useState } from 'react';
import { Chevron, Globe, Burger } from './Icons.jsx';

const NAV = ['Solutions', 'How It Works', 'Prop Tech', 'Pricing', 'Resources', 'Company'];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="logo" aria-label="propaccount home">
          <img src="/propaccount-logo.svg" alt="propaccount" width="184" height="30" />
        </a>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <button key={item} className="nav__item" type="button">
              {item} <Chevron />
            </button>
          ))}
        </nav>

        <div className="header__actions">
          <button className="icon-btn" type="button" aria-label="Change language">
            <Globe />
          </button>
          <a href="#" className="btn btn--gold btn--sm">
            Build Your Prop Firm
          </a>
          <button
            className="burger"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Burger open={open} />
          </button>
        </div>
      </div>
    </header>
  );
}
